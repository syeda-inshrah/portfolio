"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects as featured, allProjects } from "@/lib/content";
import { getGsap, isFinePointer, queueScrollRefresh } from "@/lib/motion";
import { useMotion } from "./motion/MotionProvider";
import { ProjectDetail, ScreenPlaceholder } from "./ProjectDetail";

/** Position of item i relative to the active one, wrapped around the gallery. */
const relPos = (i: number, active: number, N: number) => {
  const d = (((i - active) % N) + N) % N;
  return d > N / 2 ? d - N : d;
};

export function WorkGallery({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const projects = standalone ? allProjects : featured;
  const N = projects.length;
  const { reduced, ready } = useMotion();
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(true);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const activeRef = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  /** While a button-driven scroll is in flight, scroll updates must not override the chosen project. */
  const navLock = useRef<{ target: number; timer: number } | null>(null);

  const pinned = wide && !reduced && ready;

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWide(mq.matches);
    const on = (e: MediaQueryListEvent) => setWide(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Pinned scroll sequence (desktop, motion on): scroll moves focus 1 → 2 → 3.
  useEffect(() => {
    if (!pinned || !pinRef.current) return;
    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 1.5)}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const i = Math.min(N - 1, Math.floor(self.progress * N));
          const lock = navLock.current;
          if (lock) {
            if (i !== lock.target) return;
            window.clearTimeout(lock.timer);
            navLock.current = null;
          }
          if (i !== activeRef.current) {
            activeRef.current = i;
            setActive(i);
          }
        },
      });
    }, sectionRef);
    queueScrollRefresh();
    return () => {
      triggerRef.current = null;
      ctx.revert();
      queueScrollRefresh();
    };
  }, [pinned, N]);

  // Entrance: screens rise in with a slight scale, once.
  useEffect(() => {
    if (reduced || !ready || !sectionRef.current) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-screen-reveal]", {
        y: 90,
        scale: 0.9,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
      });
      gsap.from("[data-work-heading] > span", {
        yPercent: 110,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced, ready]);

  // Carousel mode: the snapped card in view becomes active.
  useEffect(() => {
    if (wide || !trackRef.current) return;
    const track = trackRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.index);
            activeRef.current = i;
            setActive(i);
          }
        });
      },
      { root: track, threshold: 0.6 },
    );
    track.querySelectorAll("[data-index]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [wide]);

  const goTo = useCallback(
    (raw: number) => {
      const i = ((raw % N) + N) % N;
      activeRef.current = i;
      setActive(i);
      const st = triggerRef.current;
      if (pinned && st) {
        const top = st.start + ((i + 0.5) / N) * (st.end - st.start);
        if (navLock.current) window.clearTimeout(navLock.current.timer);
        // Safety release in case the smooth scroll is interrupted by the visitor.
        navLock.current = {
          target: i,
          timer: window.setTimeout(() => {
            navLock.current = null;
          }, 1500),
        };
        window.scrollTo({ top, behavior: "smooth" });
      } else if (!wide && trackRef.current) {
        const card = trackRef.current.querySelector<HTMLElement>(`[data-index="${i}"]`);
        if (card) {
          trackRef.current.scrollTo({
            left: card.offsetLeft - (trackRef.current.clientWidth - card.clientWidth) / 2,
            behavior: reduced ? "auto" : "smooth",
          });
        }
      }
    },
    [pinned, wide, reduced, N],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeRef.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeRef.current - 1);
    }
  };

  const open = (i: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setOpenIdx(i);
  };
  const close = () => {
    setOpenIdx(null);
    const el = openerRef.current;
    requestAnimationFrame(() => el?.focus({ preventScroll: true }));
  };

  // Gentle pointer tilt (max ~5deg) written straight to CSS variables.
  const onTilt = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || !isFinePointer()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--lift", "-6px");
  };
  const onTiltEnd = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--lift", "0px");
  };

  const p = projects[active];

  return (
    <section
      id="work"
      ref={sectionRef}
      className="work"
      aria-labelledby="work-title"
      data-mode={wide ? "stage" : "carousel"}
      data-pinned={pinned || undefined}
    >
      <div className="work__pin" ref={pinRef}>
        <div className="work__head">
          <Heading id="work-title" className="work__title" data-work-heading>
            <span>Real products.</span> <span>Intelligent systems.</span>
          </Heading>
          <p className="work__lede">
            {standalone ? "Five projects spanning automation, commerce, real estate and productivity." : "Three things I’ve built and shipped, from my own agency site to a hackathon app."}
            {pinned && <span className="work__hint"> Scroll to move through them.</span>}
          </p>
        </div>

        <div className="work__stage" role="group" aria-roledescription="carousel" aria-label="Featured projects">
          <div className="work__floor" aria-hidden="true" />
          <ul className="work__track" ref={trackRef}>
            {projects.map((proj, i) => {
              const pos = relPos(i, active, N);
              const isActive = i === active;
              return (
                <li
                  key={proj.id}
                  className="screen-slot"
                  data-index={i}
                  data-pos={pos}
                  inert={wide && Math.abs(pos) > 1}
                  data-active={isActive || undefined}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${N}: ${proj.title}`}
                >
                  <div className="screen-reveal" data-screen-reveal>
                    <button
                      type="button"
                      className="screen"
                      onPointerMove={isActive ? onTilt : undefined}
                      onPointerLeave={onTiltEnd}
                      tabIndex={wide && !isActive ? -1 : 0}
                      aria-label={
                        isActive || !wide ? `Open ${proj.title} case study` : `Bring ${proj.title} into focus`
                      }
                      onClick={(e) => (isActive || !wide ? open(i, e.currentTarget) : goTo(i))}
                    >
                      <span className="screen__bar" aria-hidden="true">
                        <span className="screen__host">{proj.host}</span>
                      </span>
                      <span
                        className="screen__view"
                        style={proj.image?.matte ? { background: proj.image.matte } : undefined}
                      >
                        {proj.image ? (
                          <Image
                            src={proj.image.src}
                            loading={standalone && isActive ? "eager" : "lazy"}
                            fetchPriority={standalone && isActive ? "high" : "auto"}
                            width={proj.image.width}
                            height={proj.image.height}
                            data-fit={proj.image.fit ?? "cover"}
                            alt=""
                            sizes="(min-width: 1024px) 44vw, 84vw"
                          />
                        ) : (
                          <ScreenPlaceholder project={proj} />
                        )}
                      </span>
                    </button>
                    {!wide && (
                      <div className="screen-caption">
                        <h3>{proj.title}</h3>
                        <p className="screen-caption__type">{proj.type}</p>
                        {proj.status && <p className="status-tag">{proj.status}</p>}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="work__info">
          {wide && (
            <div className="work__detail" aria-live="polite" key={p.id}>
              <p className="work__count">
                Project {active + 1} of {N}
              </p>
              <h3 className="work__name">{p.title}</h3>
              <p className="work__type">
                {p.type}
                {p.status && <span className="status-tag">{p.status}</span>}
              </p>
              <p className="work__summary">{p.summary}</p>
            </div>
          )}
          <div className="work__actions">
            {(wide || standalone) && (
              <button type="button" className="btn btn--solid" onClick={(e) => open(active, e.currentTarget)}>
                {wide ? "View case study" : "Details"}
              </button>
            )}
            {(wide || standalone) &&
              (p.url ? (
                <a className="btn btn--line" href={p.url} target="_blank" rel="noopener noreferrer">
                  {standalone ? "Live demo" : p.urlLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null)}
            <div className="gallery-controls" role="group" aria-label="Choose project" onKeyDown={onKeyDown}>
              <button type="button" className="round-btn" onClick={() => goTo(active - 1)} aria-label="Previous project">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <div className="dots">
                {projects.map((proj, i) => (
                  <button
                    key={proj.id}
                    type="button"
                    className="dot"
                    aria-label={`Show ${proj.title}`}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => goTo(i)}
                  />
                ))}
              </div>
              <button type="button" className="round-btn" onClick={() => goTo(active + 1)} aria-label="Next project">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectDetail project={openIdx === null ? null : projects[openIdx]} onClose={close} />
    </section>
  );
}
