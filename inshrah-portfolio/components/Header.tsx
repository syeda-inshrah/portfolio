"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, profile } from "@/lib/content";
import { useMotion } from "./motion/MotionProvider";

export function Header() {
  const { reduced, toggle, ready } = useMotion();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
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
        <Link href="/" onClick={() => setOpen(false)} className="wordmark" aria-label={`${profile.fullName}, home`}>
          {profile.brand}
          <span aria-hidden="true" className="wordmark__dot" />
        </Link>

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
                <Link
                  href={`/${n.id}`}
                  aria-current={pathname === `/${n.id}` ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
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
