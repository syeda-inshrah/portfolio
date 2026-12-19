"use client";

import { useRef, useState } from "react";
import { links } from "@/lib/content";
import { isFinePointer } from "@/lib/motion";
import { useMotion } from "./motion/MotionProvider";

/** Get in Touch: opens the mail client; drifts up to 6px toward the pointer. */
export function MagneticCta() {
  const { reduced } = useMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const zone = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || !isFinePointer()) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const len = Math.hypot(dx, dy) || 1;
    const pull = Math.min(6, len * 0.08);
    el.style.setProperty("--mx", `${((dx / len) * pull).toFixed(2)}px`);
    el.style.setProperty("--my", `${((dy / len) * pull).toFixed(2)}px`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--mx", "0px");
    ref.current?.style.setProperty("--my", "0px");
  };

  return (
    <div ref={zone} className="magnet-zone" onPointerMove={move} onPointerLeave={reset}>
      <a ref={ref} className="btn btn--solid btn--large magnetic" href={`mailto:${links.email}`}>
        Get in Touch
      </a>
    </div>
  );
}

type CopyState = "idle" | "copied" | "failed";

export function CopyEmail() {
  const [state, setState] = useState<CopyState>("idle");
  const emailRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const selectManually = () => {
    const el = emailRef.current;
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(links.email);
      setState("copied");
    } catch {
      selectManually();
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 4000);
  };

  return (
    <div className="copy-email">
      <span ref={emailRef} className="copy-email__address">
        {links.email}
      </span>
      <button type="button" className="text-btn" onClick={copy} data-state={state}>
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="copy-email__status">
        {state === "copied" && "Email address copied to your clipboard."}
        {state === "failed" && "Couldn't copy automatically. The address is selected: press Ctrl+C or ⌘C to copy it."}
      </span>
    </div>
  );
}
