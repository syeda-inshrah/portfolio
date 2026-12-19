"use client";

import { useEffect } from "react";
import { getGsap, isFinePointer, queueScrollRefresh } from "@/lib/motion";
import { useMotion } from "./MotionProvider";

/**
 * Orchestrates page-level motion with one GSAP context:
 *  - opening sequence (nav, wordmark clip-rise, portrait, red layers, copy)
 *  - hero pointer parallax (x/y) and scroll exit (yPercent/scale/opacity)
 *  - curved architectural scene edges that open as each scene arrives
 *  - dark-scene reveals, timeline progress line, contact line reveal
 * Each transform channel has a single owner so tweens never fight.
 * Everything is reverted when motion is reduced or the component unmounts.
 */
export function ScrollScenes() {
  const { reduced, ready } = useMotion();

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    if (reduced) {
      root.classList.remove("intro");
      return;
    }
    const { gsap, ScrollTrigger } = getGsap();
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      /* ---------- Opening sequence (first load only) ---------- */
      if (root.classList.contains("intro")) {
        root.classList.remove("intro");
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".site-header__inner > *", { y: -14, opacity: 0, duration: 0.6, stagger: 0.07 }, 0)
          .from("[data-intro='title']", { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.08 }, 0.1)
          .from("[data-intro='geometry']", { opacity: 0, duration: 0.9 }, 0.15)
          .from("[data-intro='portrait']", { opacity: 0, yPercent: 6, duration: 1.0 }, 0.3)
          .from("[data-intro='text']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.45);
      }

      /* ---------- Hero pointer parallax ---------- */
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero && isFinePointer()) {
        const layers = [
          { el: "[data-hero='title']", amt: 5 },
          { el: "[data-hero='portrait']", amt: 10 },
          { el: "[data-hero='geometry']", amt: 20 },
        ].map(({ el, amt }) => ({
          amt,
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        }));
        const move = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          layers.forEach((l) => {
            l.x(nx * l.amt);
            l.y(ny * l.amt * 0.6);
          });
        };
        const leave = () => layers.forEach((l) => (l.x(0), l.y(0)));
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          hero.removeEventListener("pointermove", move);
          hero.removeEventListener("pointerleave", leave);
        });
      }

      /* ---------- Hero scroll exit ---------- */
      if (hero) {
        const exit = gsap.timeline({
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
          defaults: { ease: "none" },
        });
        exit
          .to("[data-hero='title']", { yPercent: -22, scale: 0.94, opacity: 0.25 }, 0)
          .to("[data-hero='portrait']", { yPercent: -6, scale: 0.96 }, 0)
          .to("[data-hero='geometry']", { yPercent: -14, scale: 1.06 }, 0)
          .to(".hero__intro, .hero__aside", { opacity: 0.15, yPercent: -10 }, 0);
      }

      /* ---------- Curved scene edges open as each scene arrives ---------- */
      gsap.utils.toArray<HTMLElement>("[data-arch]").forEach((el) => {
        gsap.fromTo(
          el,
          { "--arch-p": 1 },
          {
            "--arch-p": 0,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: 0.5 },
          },
        );
      });
      const dark = document.querySelector<HTMLElement>(".scene-dark");
      if (dark) {
        gsap.fromTo(
          dark,
          { scale: 0.94, transformOrigin: "50% 0%" },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: dark, start: "top bottom", end: "top 20%", scrub: 0.5 },
          },
        );
      }

      /* ---------- Dark scene reveals ---------- */
      gsap.utils.toArray<HTMLElement>(".scene-dark [data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      /* ---------- Timeline ---------- */
      const timeline = document.querySelector<HTMLElement>("[data-timeline]");
      if (timeline) {
        gsap.fromTo(
          "[data-timeline-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: timeline, start: "top 75%", end: "bottom 55%", scrub: 0.4 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-timeline-item]").forEach((item) => {
          gsap.from(item, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 88%", once: true },
          });
        });
      }

      /* ---------- Contact heading line reveal ---------- */
      const lines = document.querySelector("[data-lines]");
      if (lines) {
        gsap.from("[data-lines] .line", {
          yPercent: 110,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: { trigger: lines, start: "top 82%", once: true },
        });
      }
    });

    queueScrollRefresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => queueScrollRefresh());

    return () => {
      window.removeEventListener("load", onLoad);
      cleanups.forEach((c) => c());
      ctx.revert();
      queueScrollRefresh();
    };
  }, [reduced, ready]);

  return null;
}
