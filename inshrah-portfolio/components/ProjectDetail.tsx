"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/content";

/**
 * Accessible case-study dialog built on the native modal <dialog>:
 * Escape closes, the rest of the page is inert, Tab is kept inside, and focus
 * returns to the element that opened it (handled by the caller via onClose).
 */
export function ProjectDetail({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>("[data-autofocus]")?.focus();
      document.documentElement.classList.add("dialog-open");
    } else if (!project && d.open) {
      d.close();
    }
    if (!project) document.documentElement.classList.remove("dialog-open");
  }, [project]);

  useEffect(() => () => document.documentElement.classList.remove("dialog-open"), []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby={project ? `dialog-title-${project.id}` : undefined}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project && (
        <div className="project-dialog__body">
          <header className="project-dialog__head">
            <div>
              <p className="project-dialog__type">{project.type}</p>
              <h3 id={`dialog-title-${project.id}`}>{project.title}</h3>
              {project.status && <p className="status-tag">{project.status}</p>}
            </div>
            <button type="button" className="dialog-close" onClick={onClose} data-autofocus>
              Close
            </button>
          </header>

          <div className="project-dialog__media">
            {project.image ? (
              <Image
                src={project.image.src}
                width={project.image.width}
                height={project.image.height}
                alt={project.image.alt}
                sizes="(min-width: 900px) 760px, 92vw"
              />
            ) : (
              <ScreenPlaceholder project={project} />
            )}
          </div>

          <p className="project-dialog__summary">{project.summary}</p>

          <div className="project-dialog__cols">
            <div>
              <h4>Features</h4>
              <ul className="feature-list">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Stack</h4>
              {project.stack.length ? (
                <ul className="chip-list">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              ) : (
                <p className="muted">Stack details will be added once confirmed.</p>
              )}
            </div>
          </div>

          {project.note && <p className="project-dialog__note">{project.note}</p>}

          <div className="project-dialog__links">
            {project.url && (
              <a className="btn btn--solid" href={project.url} target="_blank" rel="noopener noreferrer">
                {project.urlLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.repo && (
              <a className="btn btn--line" href={project.repo} target="_blank" rel="noopener noreferrer">
                View source<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

export function ScreenPlaceholder({ project }: { project: Project }) {
  return (
    <div className="screen-placeholder">
      <span className="screen-placeholder__title">{project.title}</span>
      <span className="screen-placeholder__note">Screenshot pending</span>
    </div>
  );
}
