# INSHRAH — portfolio

Multipage portfolio for Syeda Inshrah Khatoon: an ivory / burgundy architectural design with real-time 3D (Three.js via React Three Fiber) and scroll-driven scenes (GSAP ScrollTrigger). The full brief is `INSHRAH_PORTFOLIO_MASTER.md`.

The original homepage retains three featured projects. The shared header links to `/about`, `/work`, `/expertise`, `/experience` and `/contact`. The Work route presents all five projects. The six public pages allow indexing and use the production origin in `lib/site.ts` for canonical URLs, Open Graph, robots.txt and sitemap.xml.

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

## Public assets

The homepage uses the original transparent `public/images/portrait.png`. Project screenshots are in `public/images/projects/`. Keep display dimensions, alt text and public destinations in `lib/content.ts`. Velora and Aurel CRM use screenshots from the original demo projects.

The Contact route offers `public/resume/Syeda_Inshrah_CV.pdf`, a one-page snapshot of public portfolio content. Update the PDF separately when qualifications change. The homepage keeps its View Experience link. The optional `links.resume` setting controls the homepage CTA separately.

## Updating links

All public links are in `links` and `projects` inside `lib/content.ts`:

- Email, GitHub, LinkedIn, agency URL: `links`.
- Aurel Estates: once deployed, set `url` and `urlLabel`, and remove `status` and `note` if they no longer apply.
- A project repository: set `repo` only to that project's own repository (not the GitHub profile).

## Motion and accessibility

- Visitors with `prefers-reduced-motion` get static scenes, no pinning and no parallax. The header **Motion** toggle overrides this and is remembered in `localStorage`.
- Every 3D scene has an SVG fallback (no WebGL, lost context or an error) and is `aria-hidden`. All interactions are real HTML buttons.
- The homepage uses the original GSAP entrance on tablets and desktops. Phones skip the entrance, and a 2.5-second failsafe keeps the hero visible if hydration fails.

## Before going public

- Confirm the public email, portrait and resume.
- Check the published canonical URLs, `/robots.txt` and `/sitemap.xml` after deployment.
- Re-check the live project links.
