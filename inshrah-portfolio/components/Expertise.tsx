"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { profile, skills } from "@/lib/content";
import { CanvasShell } from "./motion/CanvasShell";
import { NetworkFallback } from "./motion/Fallbacks";
import { useMotion } from "./motion/MotionProvider";

const NeuralNetworkCanvas = dynamic(
  () => import("./motion/NeuralNetwork").then((m) => m.NeuralNetworkCanvas),
  { ssr: false, loading: () => <NetworkFallback /> },
);

export function Expertise({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const { reduced } = useMotion();
  const [selected, setSelected] = useState(0);
  const [compact, setCompact] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompact(mq.matches);
    const on = (e: MediaQueryListEvent) => setCompact(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + skills.length) % skills.length;
    setSelected(next);
    buttons.current[next]?.focus();
  };

  const group = skills[selected];

  return (
    <section id="expertise" className="expertise" aria-labelledby="expertise-title">
      <div className="expertise__intro" data-reveal>
        <Heading id="expertise-title" className="dark-title">
          <span>AI systems.</span> <span>Full-stack products.</span>
        </Heading>
        <p className="expertise__about">{profile.about}</p>
      </div>

      <div className="expertise__sculpture">
        <div className="sculpture" data-reveal>
          <CanvasShell
            className="canvas-fill"
            fallback={<NetworkFallback selected={selected} />}
            render={(p) => (
              <NeuralNetworkCanvas
                {...p}
                reduced={reduced}
                compact={compact}
                selected={selected}
                onSelect={setSelected}
              />
            )}
          />
        </div>

        <div className="skill-nodes" role="group" aria-label="Skill groups">
          {skills.map((s, i) => (
            <button
              key={s.id}
              ref={(b) => {
                buttons.current[i] = b;
              }}
              type="button"
              className="skill-node"
              data-slot={i}
              aria-pressed={i === selected}
              aria-controls="skill-detail"
              onClick={() => setSelected(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="skill-node__pip" aria-hidden="true" />
              {s.label}
            </button>
          ))}
        </div>

        <div id="skill-detail" className="skill-detail" aria-live="polite">
          <h3 key={group.id}>{group.label}</h3>
          <ul className="chip-list chip-list--dark">
            {group.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
