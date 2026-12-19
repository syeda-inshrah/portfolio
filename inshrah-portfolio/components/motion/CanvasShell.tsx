"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { hasWebGL } from "@/lib/motion";

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("3D scene disabled, showing static fallback:", err);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export type CanvasRenderProps = {
  /** Whether the scene is on screen and the tab is visible. */
  active: boolean;
  /** Call when the WebGL context is lost so the fallback takes over. */
  onLost: () => void;
};

/**
 * Wraps a WebGL scene: mounts it only when near the viewport, pauses it when
 * off screen or when the tab is hidden, and shows a static fallback when WebGL
 * is unavailable, throws, or loses its context. The fallback is rendered first
 * so the layout never shows an empty box.
 */
export function CanvasShell({
  className,
  fallback,
  render,
  eager = false,
}: {
  className?: string;
  fallback: ReactNode;
  render: (p: CanvasRenderProps) => ReactNode;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [failed, setFailed] = useState(false);
  const [idle, setIdle] = useState(false);

  // Start WebGL only once the page has loaded and the main thread is idle,
  // so first paint and early input are never blocked by 3D setup.
  useEffect(() => {
    let handle = 0;
    const schedule = () => {
      const ric = window.requestIdleCallback;
      handle = ric
        ? ric(() => setIdle(true), { timeout: 1500 })
        : window.setTimeout(() => setIdle(true), 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
      window.clearTimeout(handle);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!hasWebGL()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFailed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: eager ? "200px" : "400px 0px" },
    );
    io.observe(el);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [eager]);

  const showCanvas = mounted && idle && !failed;

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {!showCanvas && fallback}
      {showCanvas && (
        <CanvasErrorBoundary fallback={fallback}>
          {render({ active: inView && pageVisible, onLost: () => setFailed(true) })}
        </CanvasErrorBoundary>
      )}
    </div>
  );
}

/**
 * Frame-loop policy shared by every scene: render continuously on capable
 * screens, cap phones at ~30fps, and render on demand only (static frame)
 * when the scene is off screen or motion is reduced.
 */
export function frameloopFor(active: boolean, reduced: boolean, capped: boolean) {
  if (!active || reduced) return "demand" as const;
  return capped ? ("demand" as const) : ("always" as const);
}
