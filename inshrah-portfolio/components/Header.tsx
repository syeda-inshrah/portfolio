"use client";

import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/lib/content";
import { useMotion } from "./motion/MotionProvider";

export function Header() {
  const { reduced, toggle, ready } = useMotion();
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ids = nav.map((n) => n.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled || undefined} data-intro="nav">
      <div className="site-header__inner">
        <a href="#home" className="wordmark" aria-label={`${profile.fullName}, back to top`}>
          {profile.brand}
          <span aria-hidden="true" className="wordmark__dot" />
        </a>

        <nav aria-label="Primary" className="primary-nav">
          <button
            ref={menuBtn}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-links"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ul id="primary-links" data-open={open || undefined}>
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="motion-toggle"
          aria-pressed={ready ? !reduced : undefined}
          onClick={toggle}
          title="Turn page animation on or off"
        >
          <span className="motion-toggle__track" aria-hidden="true">
            <span className="motion-toggle__thumb" />
          </span>
          Motion
        </button>
      </div>
    </header>
  );
}
