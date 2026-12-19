# INSHRAH — portfolio

Single-page portfolio for Syeda Inshrah Khatoon: an ivory / burgundy architectural design with real-time 3D (Three.js via React Three Fiber) and scroll-driven scenes (GSAP ScrollTrigger). The full brief is `../INSHRAH_PORTFOLIO_MASTER.md`.

Local only: nothing here is deployed, pushed or connected to any service.

## Run it

```bash
npm install
npm run dev          # http://localhost:3300 (dev)
npm run build && npm run start   # production build on http://localhost:3300
```

Checks:

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e     # Playwright; starts `next start` on :3300 if nothing is running there
```

To run the tests against an already running dev server: `PW_BASE_URL=http://localhost:3300 npm run test:e2e`.
If Playwright's bundled browser is not installed, point it at a local Chromium with `PW_CHROMIUM=/path/to/chrome`.

> WSL note: when the project lives on a Windows drive (`/mnt/d/...`) the dev server may miss file changes. Restart `npm run dev` if an edit doesn't show up.

## Where things live

| Path | What it is |
|---|---|
| `lib/content.ts` | **All text, links, projects, skills, experience and education.** Edit here; components read from it. |
| `app/page.tsx` | Page order: hero → work → expertise/experience → contact. |
| `app/layout.tsx` | Fonts, metadata, pre-paint intro script, skip link. |
| `app/globals.css` | Design tokens (top of file) and all styles. |
| `components/Hero.tsx` | Wordmark, portrait, intro copy, CTAs. |
| `components/WorkGallery.tsx` | 3D exhibition stage, pinned scroll sequence (desktop), snap carousel (mobile). |
| `components/ProjectDetail.tsx` | Accessible case-study dialog. |
| `components/Expertise.tsx` / `Experience.tsx` | Dark scene: skill network + timeline. |
| `components/Contact.tsx` / `ContactActions.tsx` | LET'S BUILD, magnetic mail CTA, copy email. |
| `components/motion/HeroScene.tsx` | WebGL arch portal + slabs, hero neural panel. |
| `components/motion/NeuralNetwork.tsx` | WebGL skill sculpture. |
| `components/motion/ScrollScenes.tsx` | Intro, parallax, scroll exits, arches, reveals. |
| `components/motion/CanvasShell.tsx` | Lazy-mounts WebGL, pauses off-screen, falls back on errors. |
| `components/motion/Fallbacks.tsx` | Static SVG versions of each 3D scene. |
| `components/motion/MotionProvider.tsx` | Reduced-motion + persisted Motion toggle. |
| `tests/portfolio.spec.ts` | Playwright end-to-end tests. |

## Replacing placeholder assets

**Portrait.** Save an approved transparent cutout as `public/images/portrait.webp` (3:4, around 900×1200), then in `lib/content.ts`:

```ts
export const portrait = { src: "/images/portrait.webp", width: 900, height: 1200 };
```

The labelled placeholder disappears automatically.

**Project screenshots.** Put 16:10 WebP files in `public/images/projects/` (1280×800 works well) and set each project's `image` in `lib/content.ts` (`src`, `width`, `height`, and a descriptive `alt`). Aurel Estates has `image: null` and shows a "Screenshot pending" panel until you add one.

**Resume.** Add the approved public PDF (no phone number or private details) as `public/resume/Syeda_Inshrah_Resume.pdf` and set:

```ts
resume: "/resume/Syeda_Inshrah_Resume.pdf",
```

The hero button then becomes "View Resume" and the contact row links to the PDF.

## Updating links

All public links are in `links` and `projects` inside `lib/content.ts`:

- Email, GitHub, LinkedIn, agency URL: `links`.
- Aurel Estates: once deployed, set `url` and `urlLabel`, and remove `status` and `note` if they no longer apply.
- A project repository: set `repo` only to that project's own repository (not the GitHub profile).

## Motion and accessibility

- Visitors with `prefers-reduced-motion` get static scenes, no pinning and no parallax. The header **Motion** toggle overrides this and is remembered in `localStorage`.
- Every 3D scene has an SVG fallback (no WebGL, lost context or an error) and is `aria-hidden`. All interactions are real HTML buttons.
- The intro hides content for at most 2.5s before paint; if scripts fail, a failsafe reveals everything.

## Before going public

- Confirm the public email, portrait and resume.
- Set `metadataBase` / a canonical URL and remove `robots: { index: false }` in `app/layout.tsx` only once a real domain exists.
- Re-check the live project links.
