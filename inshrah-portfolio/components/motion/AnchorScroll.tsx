"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./MotionProvider";

/**
 * In-page anchor links: smooth scroll when motion is on, instant otherwise.
 * Keeps the URL hash (so back/forward work) and moves focus to the target
 * section for keyboard and screen-reader users. Done in JS rather than CSS
 * `scroll-behavior: smooth`, which conflicts with ScrollTrigger pinning.
 */
export function AnchorScroll() {
  const { reduced } = useMotion();
  const reducedRef = useRef(reduced);
  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
      target.scrollIntoView({ behavior: reducedRef.current ? "auto" : "smooth", block: "start" });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
