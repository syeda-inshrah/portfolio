# INSHRAH — PERSONAL PORTFOLIO MASTER SPECIFICATION

**Version:** 1.0 | **Approved design:** Ivory / burgundy architectural 3D portfolio | **Prepared:** December 18, 2026  
**Owner:** Syeda Inshrah Khatoon | **Target:** Claude Code / Kiro | **Scope:** A standalone, premium, animated single-page portfolio  
**Release status:** Local implementation only. Do not deploy, push, purchase services, or alter other projects without explicit approval.

---

## 1. Instructions for the implementation agent

Act as a senior creative frontend engineer, UI/UX designer, 3D motion designer and QA engineer. Read this entire specification and the owner's attached approved design image before changing code. Implement the website, not merely a plan or a static visual mockup.

Create a new project named `inshrah-portfolio`. Inspect the current directory and confirm it is a dedicated portfolio workspace. Never modify the existing Axonvia or Aurel Estates repositories, their dependencies, secrets, databases, servers, or deployed sites. If the portfolio already exists, inspect its code and preserve unrelated work. Do not run destructive Git commands.

**Design lock:** The approved tall ivory/burgundy image is the source of truth for composition and art direction. Do not reinterpret it as a generic developer template. No new visual theme, no dark-only redesign, no excessive gradients, no unrelated metallic ribbons, no service cards on the hero, no stock template. Build an original working implementation of the owner's approved concept.

**Animation reference:** https://www.instagram.com/p/DgDZkpuhIuY/  
This reel could not be inspected during specification preparation. If the owner supplies the video, inspect the relevant motion before adapting the timing and transitions. Do not claim to have reproduced unseen motion. The motion specifications below provide a complete starting direction. Implement original interactions rather than copying another creator's exact site.

**Main deliverable:** A single page that presents Inshrah professionally to hiring managers, business owners and collaboration partners, with real projects and multiple sophisticated, functional 3D interactions. Prioritize visual fidelity, readability, responsiveness and reliable navigation.

## 2. Approved visual direction

The page is a continuous architectural digital experience with four primary scenes:

1. Ivory hero: giant INSHRAH wordmark behind a central portrait, red translucent architectural forms and a small interactive AI network on the right.
2. Ivory work gallery: curved architectural transition, three project screens suspended in a shallow 3D exhibition space.
3. Dark expertise and experience scene: luminous neural-network sculpture at center, concise expertise content on the left and professional journey on the right.
4. Ivory closing: large LET'S BUILD. typography and minimal contact CTA.

Keep all content on one route (`/`), with section anchors. A case-study drawer can show details without opening another portfolio page. Do not require visitors to navigate a 3D game or wait through long animations to find information.

### 2.1 Design tokens (implementation defaults)

These are suggested approximations of the approved image, not a claim that these values were sampled directly.

| Token | Value | Use |
|---|---|---|
| Canvas | #F1EBE0 | Warm ivory main surface |
| Canvas light | #F9F6F0 | Alternate light surface |
| Ink | #241C18 | Headlines and body |
| Burgundy | #791D22 | Primary accent and solid CTA |
| Burgundy deep | #531216 | Shadows and sculpture tint |
| Dark scene | #241F1C | Expertise scene |
| Dark text | #F5EFE5 | Contrast on dark surfaces |
| Muted ink | #645A52 | Secondary text |
| Rule | rgba(36,28,24,0.12) | Thin grid and borders |

- Hero display: heavy modern grotesk (e.g., Space Grotesk or Manrope); use a licensed locally hosted font or framework-managed font. Body: Inter or a compatible neutral sans-serif. No excessive mono text; reserve tracking for tiny navigation labels.
- Desktop maximum layout width: approximately 1440–1520px; side padding 48–80px; tablet 24–40px; mobile 18–24px. Use fluid clamp values rather than fixed viewport assumptions.
- Hero title: fluid 76–208px desktop, fit within available width; 48–84px mobile depending on viewport. It must not clip or cause horizontal overflow. Body 16–18px, small labels 12–14px, contrast compliant.
- Prefer clean geometry, thin grid lines, rich red accents, architectural forms and soft physical shadows. Keep CTA text high contrast.
- Curved scene edges should visually feel architectural, not wavy decorative clipart. Implement with responsive CSS shapes or lightweight geometry, not oversized image backgrounds.
- A user's face must not be covered by text or 3D visual elements. Behind-portrait title may be occluded intentionally, but expose an accessible full name in HTML.

## 3. Verified personal content and experience

Source: owner-supplied CV `Syeda_Inshrah(1).pdf` and selected project instructions. The design mockup contains illustrative employers, dates and fake project screenshots; DO NOT use them as factual content.

### Identity and public links

- Full name: **Syeda Inshrah Khatoon**
- Display brand: **INSHRAH**
- Headline: AI Engineer & Full-Stack Developer
- Founder of Axonvia
- Based in Karachi, Pakistan
- Public professional email proposed for contact: syedainshrahkhatoon@gmail.com
- GitHub: https://github.com/syeda-inshrah
- LinkedIn: https://www.linkedin.com/in/syedainshrahkhatoon/
- Agency: https://www.axonviaai.com/

Do not publish the personal phone number or private information from the CV. Confirm the email and public CV with the owner before public release. Do not invent awards, client counts, revenue, years of experience, endorsements, metrics or availability guarantees.

### Hero copy (approved direction)

**INSHRAH**  
**AI ENGINEER & FULL-STACK DEVELOPER**  
Building intelligent, scalable, real-world solutions.

Primary CTA: **Explore Work** → #work  
Secondary CTA, if it fits cleanly: **View Resume** → accessible resume PDF or experience section while PDF is pending.

### About copy

I'm Syeda Inshrah Khatoon, an AI engineer and full-stack developer based in Karachi, Pakistan. I build agentic AI applications, multi-agent workflows and end-to-end digital products with a focus on practical business automation. As the founder of Axonvia, I bring together AI engineering, web development and systems thinking to turn ideas into useful software.

Keep this short; integrate it into the expertise section or one compact transitional block. Do not add a long resume-style About page.

### Professional experience (newest first)

**AI Engineer — Airev, Karachi | Aug 2026 – Oct 2026**
- Built RevenueOS, a real estate sales workflow for lead qualification, property recommendations, appointment booking and human handoff.
- Integrated WhatsApp inquiries with Google Calendar booking and developed a CRM-data-powered chatbot.
- Migrated CRM data from Supabase to Neon PostgreSQL and built role-based interfaces for administrators and users.

**AI & Full-Stack Developer — Freelance | Jan 2023 – Present**
- Developed web applications and AI integrations with Next.js, FastAPI, Claude API and OpenAI SDK.
- Implemented authentication, database integrations and cloud deployments for e-commerce and business workflows.

**Full-Stack Developer Intern — Leader's BPO | 2025 (3 months)**
- Built Next.js, React and TypeScript features and connected them to backend services.

Show role, organization and dates by default; concise details may expand accessibly. RevenueOS belongs in experience, not as a fourth featured project. DocuFlow AI can remain on the resume; do not add additional featured cards.

### Technical expertise

Group these into six interactive nodes connected to a central 3D network. Keep the visible labels compact, with expandable plain-text details:

1. **Agentic AI:** OpenAI Agents SDK, Claude API, MCP, tool calling, multi-agent orchestration.
2. **Full-Stack:** TypeScript, Next.js, React, Python, FastAPI, REST APIs.
3. **Data & Auth:** SQL, PostgreSQL, Neon, Supabase, Drizzle ORM, authentication, RBAC.
4. **Cloud & Deployment:** Docker, Docker Compose, Vercel.
5. **Cloud-Native Systems:** Kubernetes (Minikube, Helm), Dapr, Kafka, Redpanda.
6. **AI-assisted Development:** Claude Code, Kiro, spec-driven development (training).

Do not claim unlisted machine learning or deep learning qualifications simply because these words appear in the reference artwork.

### Education and training

- Governor Initiative for Artificial Intelligence and Computing (GIAIC) — Agentic AI Development — Completed. Certificate received. Full-Stack Web Development — Completed.
- Bahria College Karachi — Higher Secondary Certificate, 2022–2024.
- Shahadat-ul-Aaliyah in Islamic Studies, 2023.
- Anthropic Academy — Claude API development, Claude Code and AI fluency training.

Include a compact expandable education/training subsection beneath experience or alongside the About text. No extra navigation route is needed.

## 4. Exactly three featured projects

Section title: **REAL PRODUCTS. INTELLIGENT SYSTEMS.**

Each project must have its authentic screenshot, title, type, short description, selected real features, stack where verified, and working link or truthful pending state. Do not fabricate screenshots, testimonials or live URLs. Do not imply that independently built demos are paid client work.

| Project | Type and description | Link |
|---|---|---|
| Axonvia | AI automation agency website; business automation, AI chatbot, lead capture, PostgreSQL-backed CMS, authentication and content management. | https://www.axonviaai.com/ |
| Aurel Estates | Fictional luxury Texas real estate portfolio demo; property discovery and filters, AI concierge, viewing requests, lead capture, admin dashboard and automation workflow. | Deployment pending; no guessed link. |
| SpecKit Hackathon | Full-stack task management application; create, update and organize tasks with authentication; Next.js, FastAPI and PostgreSQL. | https://speckit-hackathon-srha.vercel.app/ |

- Axonvia stack from CV: Next.js, PostgreSQL and Drizzle; mention integrated AI chatbot without promising a specific currently configured provider.
- Aurel Estates is a fictional demo. Label it **Portfolio demo — deployment pending**. If its local preview works and the owner supplies screenshots, display them. Do not expose localhost to public visitors. Do not imply production emails, AI or n8n flows are live; clearly identify demo/test features where relevant.
- SpecKit is a task manager, not a UI toolkit. Do not repeat unverified counters or marketing statistics shown on its existing landing page.
- Use a single card detail dialog/inline panel for each project with real features; optional external live link and repository link only if owner provides it. Do not add a generic GitHub button that incorrectly points to the profile as project source.
- If a live site is unavailable, preserve the known URL in configuration and show an honest message in preview; retest before release. Never silently invent a replacement.
- New project links open safely (noopener/noreferrer) or navigate normally.

## 5. Scene-by-scene animation blueprint

Motion is functional and integral across the one-page experience, not merely hover animations. Implement as real DOM/CSS/WebGL animation. Do not use generated videos or static screenshots to fake interactive 3D.

### Scene A — Opening and hero (#home)

**Layout:** top wordmark logo and Work / Expertise / Experience / Contact anchors; hero title stretches behind central photo; role and short intro on left; abstract neural panel and Explore Work CTA on right. Translucent burgundy geometric slabs behind the portrait, inspired by the approved image.

**Motion:**
- Entrance: reveal nav and small text with small stagger (50–90ms); name rises from a clip mask; portrait fades/translates in gently, red layers assemble behind it. Combined intro approximately 0.9–1.4s; no mandatory loader or delayed interactivity.
- Use true depth on the red glass-like geometric forms (simple low-poly meshes, restrained transparent or tinted PBR material). Add subtle independent rotations and relative translation. Keep geometry behind the face and text.
- Neural panel: 5–8 connected nodes, slow rotation/breathing, soft burgundy highlights, user pointer affects tilt. Use a real 3D scene with a static SVG/CSS fallback.
- Pointer parallax: title moves 3–6px, portrait 6–12px, geometry 12–22px at most; ease back on pointer exit. Don't deform face or induce motion sickness.
- Portrait is the owner's real 2D cutout composited in the 3D scene. Do not create a fake 3D avatar or synthesize the owner's identity.
- Scroll exit: lightly scale and translate the hero layers; reveal the next scene through a curved foreground mask. If a short pin is used, approximately 40–70vh additional scroll, with normal scrolling maintained. No forced scroll hijacking.
- Under reduced motion or low-power fallback: static title, portrait and geometry; all controls visible and usable.

### Scene B — Architectural work gallery (#work)

**Layout:** three realistic landscape display planes arranged in a coherent exhibition space, center project emphasized, side screens slightly angled. Real screenshots preserve their aspect ratio. Use a subtle curved stage with warm ivory surfaces and burgundy depth.

**Motion:**
- On entry, stagger screen panels in from below, easing scale from ~0.9 to 1.0.
- Use GSAP ScrollTrigger with transforms or React Three Fiber mesh planes for actual perspective. For a DOM-based 3D transform gallery, use consistent perspective and transform-origin. Do not rasterize accessible project text.
- Desktop: scrolling through a modest pinned sequence brings project 1, 2 then 3 into focus. Active panel rotates toward camera, grows slightly, and others recede. A focus-state change updates the visible project description and CTA.
- Include previous/next buttons, visible indicators and keyboard support (left/right when gallery controls are focused). Buttons update actual state; focus remains logical.
- Pointer hover: gentle tilt (max ~5 degrees) and subtle lift; reset on leave.
- Clicking a project opens a focused detail dialog or exposes inline details. If using dialog, Escape, focus trap, close button and focus restoration are required.
- End of sequence releases smoothly; no jump, trapped scrolling, large blank gap or horizontal viewport overflow.
- Mobile: touch-friendly snap carousel or vertical cards with simple reveal; no mandatory pinning, drag beyond ordinary swiping or unreadable tiny rotated screens.
- If images are missing, show clearly labeled neutral placeholders in development; do not pretend generated imagery is a real project screenshot. Replace before final visual approval.

### Scene C — Expertise / experience (#expertise, #experience)

**Layout:** dark espresso surface, "AI SYSTEMS. FULL-STACK PRODUCTS." and short about text on left, spherical 3D network sculpture in center, experience timeline on right. Education/training is a compact inline expandable area.

**Motion:**
- Transition background from ivory to dark using a clipped curved surface or opacity/transform reveal.
- A genuine 3D network of small nodes connected by lines assembles on entrance; simple geometry, 6 highlighted categories, sparse secondary nodes. Slowly rotate the network, keeping interaction readable.
- On pointer/tap/keyboard activation, highlight the selected skill group and reveal its associated tools in a nearby HTML detail panel. Labels must remain readable and not rotate out of view.
- Do not rely on clicking a tiny WebGL point; mirror interactive names as semantic HTML buttons. Default first category selected.
- Timeline lines reveal as visitors scroll; each role fades in with modest upward movement. Expanded details remain readable without animation.
- Use an accessible static skills grid and natural timeline flow on mobile/reduced motion.
- Pause the render loop when the canvas is outside the viewport or the document is hidden.

### Scene D — Contact (#contact)

**Layout:** warm ivory, large "LET’S BUILD." with burgundy emphasis and right-aligned Get in Touch CTA. Small readable email, professional links and resume link beneath; no filler badges or invented claims.

**Motion:** line reveal on heading, understated magnetic CTA (max 6px displacement), focus/hover color motion. Clicking Get in Touch opens the mail client using the verified email. Copy-email button uses clipboard with an accessible success/failure state and fallback to manual selection. Social links work. No fake form submission or backend needed.

## 6. Technical architecture and file organization

Use a free-tier-first, lightweight stack. A standalone personal portfolio does not need auth, a database, API keys, paid AI or a new admin panel.

- Next.js App Router + TypeScript; use compatible installed versions and a single package manager/lockfile.
- Tailwind CSS or CSS modules + global design tokens; prefer component-scoped styles for complex motion.
- GSAP + ScrollTrigger for the orchestrated scroll scenes.
- Three.js with React Three Fiber (and a small subset of Drei, if needed) for genuine 3D hero and network; use CSS 3D for project frames if lighter. One motion owner per element; do not add redundant animation libraries just to meet a list.
- Use server components for content/layout; client components for animation, interactive controls and WebGL. Lazy load canvas components without SSR when necessary.
- Avoid premium plugins, externally hosted embeds, unnecessary 3D model downloads and large animation libraries. Use procedural meshes.
- Make content data-driven and portable. All public links are centralized in one source; no hardcoded private values.

Suggested structure (adapt to existing conventions without unnecessary rewrites):

```text
inshrah-portfolio/
  INSHRAH_PORTFOLIO_MASTER.md
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    Header.tsx
    Hero.tsx
    WorkGallery.tsx
    ProjectDetail.tsx
    Expertise.tsx
    Experience.tsx
    Contact.tsx
    motion/
      HeroScene.tsx
      NeuralNetwork.tsx
      ScrollScenes.tsx
      MotionProvider.tsx
  lib/
    content.ts
    motion.ts
  public/
    images/
      portrait.webp
      projects/
        axonvia.webp
        aurel-estates.webp
        speckit.webp
      social-preview.webp
    resume/
      Syeda_Inshrah_Resume.pdf
  references/
    approved-design.webp
    animation-reference.mp4 (optional)
  tests/
  docs/
    QA-REPORT.md
  README.md
```

Allow a clean development preview when the portrait, resume or screenshots are missing; use honest placeholders, no broken asset URLs or fake identities. Reference image/video stay outside public unless explicit approval. No secrets in public assets, Git, build logs or screenshots.

## 7. Asset preparation checklist for owner

Before final visual sign-off:
- [ ] Save the approved design screenshot to `references/approved-design.webp`.
- [ ] Provide an authentic portrait, preferably half-body or waist-up, high quality, with clean background; prepare a transparent WebP/PNG cutout and retain the original privately. Preserve the owner's facial features.
- [ ] Capture genuine 16:10/16:9 screenshots of Axonvia, Aurel Estates and SpecKit (desktop; optional mobile view). Remove browser bookmarks, personal data, secrets, test passwords and admin customer records.
- [ ] Provide the current CV. Create a separate approved public version without personal phone number, private contact details or unintended metadata; do not automatically publish the original CV.
- [ ] Optional: supply the Instagram animation screen recording in references; document the actual transitions observed, then adapt original motions to match their general character.
- [ ] Confirm public professional email, social links and Aurel deployment URL when ready.

Only the portfolio owner can approve public use of the portrait and resume. Missing assets are not a reason to block building the page structure or testing its motion.

## 8. Responsive, performance and accessibility requirements

- Test 360, 390, 768, 1024, 1440 and 1920px widths; no element overflows or overlaps navigation, primary text, face or controls. Use natural section heights; avoid 100vh on every mobile section.
- Mobile hero order: name, portrait/stage, role/description, Explore Work. Reduce geometry density and pointer-only effects. Ensure mobile buttons are comfortably tappable.
- Respect prefers-reduced-motion, user scrolling and keyboard navigation. Offer optional discreet motion toggle if warranted and persist the preference. Reduced motion disables continuous rotation, parallax and pinned sequences; preserve the visuals and content.
- No content hiding behind animation initialization. Meaningful text as real HTML, descriptive alt text, decorative canvas aria-hidden (with HTML controls for interactive functionality), landmarks, focus indicators, skip link and accessible dialog behavior.
- Text contrast target WCAG AA. Ensure all content works when JavaScript/WebGL is unavailable or context is lost; no blank canvas errors or disabled navigation.
- Target desktop smooth 60fps on suitable devices; mobile gracefully adjusts to 30fps or static. Cap device pixel ratio (~1–1.5 on mobile, up to 2 desktop), optimize geometry and textures, avoid costly full-page blur/backdrop-filter and continuous heavy shadows. Pause inactive scenes; dispose resources and clean up GSAP contexts, listeners and animation frames on unmount. No scroll-linked React state updates on every frame; use refs and transforms.
- Optimize portrait and screenshot sizes using responsive images, WebP/AVIF as appropriate. Preserve aspect ratios; set intrinsic width/height. Aim for first-load transfer below ~1.5 MB where feasible and avoid loading every project image or 3D scene at once.
- Performance targets (not pre-verified): Lighthouse mobile Performance >=80 if feasible, Accessibility >=95; LCP <=2.5s and CLS <=0.1 under repeatable conditions. Record measured results and device/network settings. Do not falsify scores; identify remaining bottlenecks.
- Ensure all key anchors, buttons and links work regardless of scroll position and with browser back/forward where applicable.

## 9. SEO, privacy and security

- Metadata title: "Syeda Inshrah Khatoon | AI Engineer & Full-Stack Developer"
- Description: "Portfolio of Syeda Inshrah Khatoon, an AI engineer and full-stack developer building intelligent applications, automation and practical digital products."
- Open Graph/social preview uses the approved portrait or a simple branded card, without private details. Generate favicon based on minimal wordmark. Ensure exactly one main H1 with accessible full name.
- Use semantic headings and meaningful anchor IDs. Add canonical URL only when the owner confirms a real production domain; do not claim a fake URL. Add sitemap/robots only with correct production configuration; keep any public preview non-indexed if applicable.
- No analytics, trackers, forms, cookies or account creation by default. Contact is mailto/copy, no fake API. If adding analytics or external form later, get owner approval first and document the data flow.
- Verify dependencies and avoid untrusted scripts. Do not expose personal phone, raw CV or private assets. Check for credentials and sensitive data before any release.
- Use only images, icons and fonts that the owner owns or has appropriate rights to use.

## 10. Build sequence and acceptance gates

### Phase 1 — Setup and content
- [ ] Inspect project and confirm isolated folder; scaffold if needed.
- [ ] Establish layout tokens, typed content, anchor navigation, complete static sections and accessibility.
- [ ] Verify real project names, CV details, and links.
- [ ] Document missing assets and use honest development placeholders.

### Phase 2 — Design fidelity
- [ ] Implement approved ivory/burgundy hero layout and portrait layering.
- [ ] Build curved architectural work gallery and dark expertise/experience section.
- [ ] Match hierarchy, typography, proportions and visible spacing of the approved image across screen sizes.
- [ ] Show screenshots to owner for visual approval before major reinterpretation.

### Phase 3 — Actual motion
- [ ] Implement real WebGL/procedural hero shapes and neural network interactions.
- [ ] Implement entrance reveals, parallax, scene transitions and work gallery scroll-driven perspective.
- [ ] Add keyboard/swipe controls, skill interaction, timeline reveal and contact button motion.
- [ ] Add static fallbacks and reduced-motion behavior; verify no unwanted animation overlap.
- [ ] Confirm actual runtime motion; don't substitute a video or a static picture.

### Phase 4 — QA
- [ ] Run lint, type check, automated tests and production build (add scripts if missing).
- [ ] Use Playwright or equivalent for browser tests: initial load, navigation, active projects, dialogs, skill selection, timeline, contact copy/email, resume availability, mobile swipe and reduced-motion.
- [ ] Test at widths listed in Section 8, including mobile touch, keyboard-only, browser refresh and repeated scroll up/down.
- [ ] Check console errors, network errors, hydration warnings, WebGL fallback, repeated scene cleanup, and no overlap or horizontal overflow.
- [ ] Capture actual desktop and mobile screenshots; record a short preview of scrolling to demonstrate animations. Test both dev and production-mode local builds.
- [ ] Report Lighthouse runs using repeatable settings, not fabricated metrics.
- [ ] Write docs/QA-REPORT.md with commands, pass/fail, issues and missing assets; README with startup, editing content, replacing images and updating links.

### Phase 5 — Local review and later deployment readiness
- [ ] Run locally using an available port (proposed 3300; check for conflict; leave Axonvia and Aurel Estates servers alone).
- [ ] Provide exact localhost URL, changed files, visual preview, test results, and any limitations.
- [ ] Confirm the real portrait & public CV, verify all live project links and update Aurel URL once deployed.
- [ ] Optional future deployment can use a free-tier-compatible Next.js host subject to its terms; confirm host, account, project and domain with owner first.
- [ ] Do not push Git, create public repositories, modify DNS, configure hosting, deploy or incur costs during this task.

## 11. Definition of done

The local site is finished when it is a cohesive, premium one-page experience matching the approved design direction; shows precisely three truthful featured projects; includes the CV-based story, skills, timeline and training; has a center portrait and multiple working 3D/scroll interactions; keeps its content readable and accessible; works on desktop and mobile; and passes the available checks.

Missing owner assets or inaccessible external references must be explicitly listed. A visually impressive static canvas alone does not satisfy this specification. A generic card-based portfolio or a mockup containing fictional employer names does not satisfy it either. If the 3D effects conflict with accessibility or mobile performance, keep the visual direction and provide simpler usable motion; report the tradeoff for owner approval.

## 12. Copy-paste instruction for Claude Code / Kiro

> Read INSHRAH_PORTFOLIO_MASTER.md fully and inspect references/approved-design.webp plus my attached CV and available assets. Treat the approved design as locked. Implement the complete portfolio in a new standalone inshrah-portfolio project, including multiple actual 3D and scroll-driven animations, the three real projects, my verified CV content, and responsive fallbacks. Do not make up client work, employment, claims, links or screenshots. List missing assets and use only clearly labeled local placeholders while building. Build it end to end, run lint/typecheck/tests/production build, visually inspect desktop and mobile, and provide a local preview, QA report and files changed. Do not change Axonvia or Aurel Estates. Do not deploy or push.

