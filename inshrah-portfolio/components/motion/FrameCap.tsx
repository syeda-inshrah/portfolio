"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/** Drives a demand-mode canvas at a fixed rate (used to cap phones at ~30fps). */
export function FrameCap({ fps, enabled }: { fps: number; enabled: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => invalidate(), 1000 / fps);
    return () => window.clearInterval(id);
  }, [enabled, fps, invalidate]);
  return null;
}
