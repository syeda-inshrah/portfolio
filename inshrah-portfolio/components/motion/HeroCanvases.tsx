"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { CanvasShell } from "./CanvasShell";
import { HeroNeuralFallback, HeroSlabsFallback } from "./Fallbacks";
import { useMotion } from "./MotionProvider";

const HeroSlabsCanvas = dynamic(
  () => import("./HeroScene").then((m) => m.HeroSlabsCanvas),
  { ssr: false, loading: () => <HeroSlabsFallback /> },
);
const HeroNeuralCanvas = dynamic(
  () => import("./HeroScene").then((m) => m.HeroNeuralCanvas),
  { ssr: false, loading: () => <HeroNeuralFallback /> },
);

function useCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompact(mq.matches);
    const on = (e: MediaQueryListEvent) => setCompact(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return compact;
}

export function HeroSlabs({ className }: { className?: string }) {
  const { reduced } = useMotion();
  const compact = useCompact();
  return (
    <CanvasShell
      eager
      className={className}
      fallback={<HeroSlabsFallback />}
      render={(p) => <HeroSlabsCanvas {...p} reduced={reduced} compact={compact} />}
    />
  );
}

export function HeroNeural({ className }: { className?: string }) {
  const { reduced } = useMotion();
  const compact = useCompact();
  return (
    <CanvasShell
      eager
      className={className}
      fallback={<HeroNeuralFallback />}
      render={(p) => <HeroNeuralCanvas {...p} reduced={reduced} compact={compact} />}
    />
  );
}
