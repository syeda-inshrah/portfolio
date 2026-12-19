"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { readStoredPref, storePref, type MotionPref } from "@/lib/motion";

type MotionState = {
  /** True when motion should be reduced (system setting or user toggle). */
  reduced: boolean;
  /** False until the client has read the stored preference. */
  ready: boolean;
  pref: MotionPref;
  toggle: () => void;
};

const MotionContext = createContext<MotionState>({
  reduced: false,
  ready: false,
  pref: "system",
  toggle: () => {},
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [pref, setPref] = useState<MotionPref>("system");
  const [systemReduced, setSystemReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Hydrate client-only preferences after mount (avoids SSR mismatch).
    /* eslint-disable react-hooks/set-state-in-effect */
    setSystemReduced(mq.matches);
    setPref(readStoredPref());
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const onChange = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const reduced = pref === "off" || (pref === "system" && systemReduced);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    if (reduced) document.documentElement.classList.remove("intro");
  }, [reduced]);

  const toggle = useCallback(() => {
    setPref(() => {
      const next: MotionPref = reduced ? "on" : "off";
      storePref(next);
      return next;
    });
  }, [reduced]);

  const value = useMemo(
    () => ({ reduced, ready, pref, toggle }),
    [reduced, ready, pref, toggle],
  );
  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
}

export const useMotion = () => useContext(MotionContext);
