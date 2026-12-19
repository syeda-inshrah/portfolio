# QA report: INSHRAH portfolio

**Date:** 18 Dec 2026  |  **Build:** Next.js 16.5.3 (Turbopack), React 19.3, Three 0.187, @react-three/fiber 9.8, GSAP 3.15
**Environment:** WSL2 Ubuntu 22.04, Node 20.20, headless Chromium (Playwright 1.66, `chrome-headless-shell` r1259). **No GPU**: WebGL ran on SwiftShader (software). Local only; nothing was deployed or pushed.

## Commands and results

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass, 0 problems |
| Types | `npm run typecheck` | Pass |
| Production build | `npm run build` | Pass. `/`, `/icon.svg`, `/opengraph-image` all static. One expected warning: `metadataBase` not set (no production domain confirmed). |
| E2E (production build) | `npm run test:e2e` | **50 passed, 0 failed, 2 skipped** (desktop-only and mobile-only tests skip in the other project). Projects: desktop 1440×900 and Pixel 7 (touch). |
| Dev mode | `npm run dev` | Loads; 3 canvases mount; no console errors after the hydration fix below |

### What the E2E suite covers (`tests/portfolio.spec.ts`)

- Metadata title and description; exactly one `h1` containing the full name; all five anchors exist.
- Two full scroll passes with **no console errors or warnings, page errors, failed requests or 4xx/5xx responses**. The `THREE.Clock` deprecation notice from inside @react-three/fiber is filtered out.
- No horizontal overflow at **360, 390, 768, 1024, 1440 and 1920 px**, on both desktop and touch emulation (12 tests).
- Hero visible after the intro; stacking order is portrait > title > geometry, so the face is never covered.
- Nav anchors, URL hash, browser back/forward, skip link, Explore Work and View Experience CTAs, mobile menu.
- Gallery: exactly 3 projects, `rel="noopener"` on every new-tab link, prev/next buttons, indicator dots, ←/→ keys, desktop pinned scroll moving focus 1→2→3 and releasing into the next scene, mobile swipe carousel.
- Case-study dialog: opens, initial focus on Close, Tab stays inside, Escape closes, focus returns to the opener. Aurel Estates shows the demo label and fictional-brand note, with no external link.
- Skills: default first group selected; pointer and arrow-key selection update the HTML detail panel.
- Timeline: 3 verified roles in order; "What I did" expands; education disclosure.
- Contact: mailto with the verified email, GitHub/LinkedIn/Axonvia URLs, resume link → `#experience` while the PDF is pending. Copy email success path (reads the clipboard back) and the fallback path (clipboard unavailable, so the address is selected and a status message appears).
- `prefers-reduced-motion`: `data-motion="reduced"`, no pin-spacer, content visible, no errors.
- Motion toggle: turns animation off, persists across reload, turns back on.
- WebGL unavailable: no canvases, SVG fallbacks shown, skill selection still works, no errors.
- WebGL available: hero and sculpture mount real WebGL canvases.

## Visual review

Screenshots of the production build are in `docs/screenshots/` (1440, 1920, 768 and 390 px). A 53-second scroll recording is at `docs/preview/scroll-preview.webm`. It was recorded with software WebGL, so it plays slower than on real hardware. It shows the intro (wordmark clip-rise, red forms assembling), pointer parallax, the hero scroll exit, the arch transitions, the pinned gallery, the network sculpture and skill selection.

## Lighthouse 12.8.2

Default simulated throttling, production build, `localhost:3300`, headless Chromium with **SwiftShader software WebGL**.

| Run | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Desktop #1 | 75 | 100 | 100 | 63 | 0.3 s | 0.9 s | 550 ms | 0 |
| Desktop #2 | 61 | 100 | 100 | 63 | 0.4 s | 1.6 s | 2,080 ms | 0 |
| Mobile #1 | 44 | 100 | 100 | 63 | 0.8 s | 5.1 s | 6,990 ms | 0 |
| Mobile #2 | run errored, no result | | | | | | | |
| Mobile, WebGL disabled (control) | **81** | | | | 0.8 s | 3.1 s | 500 ms | 0 |

Page weight: about 556 KiB transferred (target was under 1.5 MB).

**Reading these numbers honestly**

- **SEO 63** is intentional: `robots: noindex` stays until a real domain is confirmed (spec section 9). Every other SEO audit passes.
- **Mobile performance misses the ≥80 target in this environment.** The WebGL-disabled control scores 81 with identical markup, so the gap is WebGL frame rendering. Here each frame was rasterised on the CPU (no GPU), and Lighthouse multiplies that by its 4× CPU slowdown. Real phones with a GPU will be faster, but this was **not measured on a real device**. The desktop variance (61–75) has the same cause.
- Mitigations already in place: WebGL mounts only after `load` + idle (the SVG fallback paints first); phones and tablets render the 3D scenes at about 30 fps with lower DPR and fewer meshes; scenes pause when off-screen or the tab is hidden; phones skip the hide-first intro so the name paints immediately.
- **If a ≥80 mobile score is required**, the next step is to render the 3D scenes as a single static frame on phones (the spec allows "30fps or static"). That removes continuous 3D motion on mobile, so it needs owner approval.
- Remaining smaller items: about 165 KiB of unused JS reported (mostly three.js); LCP on mobile is the wordmark text waiting for the display font.

## Issues found and fixed during QA

1. **Horizontal overflow on mobile and tablet** (1062 px scroll width at 390 px): the carousel track widened the section's implicit grid column. Fixed with `grid-template-columns: minmax(0, 1fr)`.
2. **Gallery state race**: prev/next started a smooth scroll through the pinned range, and scroll updates briefly reset the active project. This could open the wrong case study. Fixed with a navigation lock until the scroll reaches its target.
3. **CSS `scroll-behavior: smooth` conflicted with pinning and made clicks land mid-scroll.** Replaced with JS anchor scrolling (`AnchorScroll`) that respects the motion setting, keeps the URL hash and back/forward, and moves focus.
4. **Hydration mismatch** from floating-point SVG coordinates in the network fallback. Fixed by rounding.
5. **Skill buttons overlapped on mobile** (desktop label positions leaked into the mobile grid). Fixed by scoping them to ≥1024 px. Lighthouse tap-target audit now passes (A11y 100).
6. Expertise labels spilled into the about text on desktop. Labels now anchor inward.
7. The pinned gallery overflowed a 900 px-tall viewport. Screens are now sized from the stage height with container query units.

## Known limitations and notes

- `THREE.Clock` deprecation warning is logged by @react-three/fiber 9.8 internals, not project code.
- In WSL on a `/mnt/d` drive, `next dev` sometimes misses file changes; restart it after edits (noted in README).
- Next.js `next dev` auto-generates `AGENTS.md` in the project root; it is harmless and was left in place.
- The animation reference reel (Instagram) was **not inspected**; no video was supplied. Motion follows the written blueprint in the spec and does not claim to reproduce that reel.
- Not tested: real iOS/Android devices, Safari and Firefox (only Chromium was available), screen readers (semantics were checked structurally, not with NVDA or VoiceOver).

## Missing owner assets (placeholders in use)

| Asset | Status | Where to add |
|---|---|---|
| Approved design image | **Not provided**: the layout was built from the written spec. Please compare against your image. | `references/approved-design.webp` |
| Portrait | **Added (owner-supplied transparent cut-out).** `public/images/portrait.png`, 1278×1230 RGBA, byte-identical copy of the owner's PNG. Served by Next/Image as WebP with alpha preserved (verified). No frame, background, border or shadow; shown at its natural ratio below the name. | `lib/content.ts` → `portrait` |
| Axonvia screenshot | **Captured by the agent** from the public homepage (axonviaai.com) at 1440×900; no private data. Needs owner approval. | `public/images/projects/axonvia.webp` |
| SpecKit screenshot | **Captured by the agent** from the public live app landing page; no private data. Needs owner approval. | `public/images/projects/speckit.webp` |
| Aurel Estates screenshot | **Added (owner-supplied).** `public/images/projects/aurel-estates.webp`, 1875×855 WebP (q82) from the owner's PNG, same dimensions. Its width is about 2.2:1, so it is shown whole (`object-fit: contain`) inside the standard 16:10 screen, with the site's own header green (#17251f) filling the spare band; nothing is cropped or stretched. | `lib/content.ts` → `projects[1].image` |
| Aurel Estates URL | Not deployed; shown only as the small "Portfolio demo — deployment pending" label, with no link | `projects[1].url` |
| Public resume PDF | Not provided; CTAs link to the Experience section instead | `public/resume/`, then `links.resume` |
| Email confirmation | Using the proposed `syedainshrahkhatoon@gmail.com` from the spec | `links.email` |
| Production domain | None; `noindex` is set and no canonical URL | `app/layout.tsx` |
