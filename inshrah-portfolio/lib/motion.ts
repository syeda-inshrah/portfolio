"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Register GSAP plugins once, client-side only. */
export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const MOTION_STORAGE_KEY = "inshrah-motion";
export type MotionPref = "system" | "on" | "off";

export function readStoredPref(): MotionPref {
  try {
    const v = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return v === "on" || v === "off" ? v : "system";
  } catch {
    return "system";
  }
}

export function storePref(pref: MotionPref) {
  try {
    if (pref === "system") window.localStorage.removeItem(MOTION_STORAGE_KEY);
    else window.localStorage.setItem(MOTION_STORAGE_KEY, pref);
  } catch {
    /* storage unavailable: preference lasts for this visit only */
  }
}

let webglCache: boolean | null = null;
/** True when a WebGL context can be created. Cached after the first probe. */
export function hasWebGL(): boolean {
  if (webglCache !== null) return webglCache;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    webglCache = !!gl;
    (gl as WebGLRenderingContext | null)
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
  } catch {
    webglCache = false;
  }
  return webglCache;
}

let refreshQueued = false;
/** Batch ScrollTrigger re-sorting/refreshing after components add triggers. */
export function queueScrollRefresh() {
  if (refreshQueued || typeof window === "undefined") return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    refreshQueued = false;
    const { ScrollTrigger } = getGsap();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });
}

export const isFinePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;
