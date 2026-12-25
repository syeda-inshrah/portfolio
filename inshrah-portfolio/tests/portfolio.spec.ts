import { expect, test, type Page } from "@playwright/test";

const IGNORED_CONSOLE = [
  /THREE\.Clock: This module has been deprecated/, // emitted inside @react-three/fiber
  /was detected as the Largest Contentful Paint/, // dev-only Next.js image hint
];

function collectProblems(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() !== "error" && m.type() !== "warning") return;
    if (IGNORED_CONSOLE.some((r) => r.test(m.text()))) return;
    problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => {
    // Aborted image/prefetch requests during fast navigation are not failures.
    if (r.failure()?.errorText.includes("ERR_ABORTED")) return;
    problems.push(`requestfailed: ${r.url()}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith("http://localhost")) problems.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  return problems;
}

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

test.describe("page basics", () => {
  test("loads with correct metadata, one h1 and no console errors", async ({ page }) => {
    const problems = collectProblems(page);
    await page.goto("/");
    await expect(page).toHaveTitle("Syeda Inshrah Khatoon | AI Engineer & Full-Stack Developer");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Syeda Inshrah Khatoon");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /AI engineer and full-stack developer/);
    for (const id of ["home", "work", "expertise", "experience", "contact"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    // Scroll through the whole page twice to exercise every scene and cleanup.
    for (let pass = 0; pass < 2; pass++) {
      for (const id of ["work", "expertise", "experience", "contact", "home"]) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
      }
    }
    await page.waitForTimeout(800);
    expect(problems).toEqual([]);
  });

  test("hero content is visible after the intro and the face is not covered", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(2600);
    await expect(page.locator(".hero__title-text")).toBeVisible();
    await expect(page.getByText("AI Engineer & Full-Stack Developer").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore Work" })).toBeVisible();
    const opacity = await page.locator(".hero__portrait-inner").evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBeGreaterThan(0.95);
    // The portrait sits above the title and geometry in the stacking order.
    const z = await page.evaluate(() => ({
      title: Number(getComputedStyle(document.querySelector(".hero__title")!).zIndex),
      portrait: Number(getComputedStyle(document.querySelector(".hero__portrait")!).zIndex),
      slabs: Number(getComputedStyle(document.querySelector(".hero__slabs")!).zIndex),
    }));
    expect(z.portrait).toBeGreaterThan(z.title);
    expect(z.title).toBeGreaterThan(z.slabs);
  });

  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.waitForTimeout(500);
      for (const id of ["work", "expertise", "contact"]) {
        await page.evaluate((sel) => document.getElementById(sel)?.scrollIntoView(), id);
        await page.waitForTimeout(300);
      }
      const { sw, cw } = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      }));
      expect(sw, `overflow at ${width}px`).toBeLessThanOrEqual(cw);
    });
  }
});

test.describe("navigation", () => {
  test("navigation reaches standalone pages and back/forward works", async ({ page }) => {
    await page.goto("/");
    if (!isDesktop(page)) await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL(/\/experience$/);
    await expect(page.locator("#experience:visible")).toBeInViewport();
    if (!isDesktop(page)) await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/experience$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("Explore Work and View Experience CTAs work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore Work" }).click();
    await expect(page).toHaveURL(/\/work$/);
    await page.goto("/");
    // The approved home CTA continues to lead to experience.
    await page.getByRole("link", { name: "View Experience" }).click();
    await expect(page).toHaveURL(/\/experience$/);
  });
});

test.describe("work gallery", () => {
  test("shows exactly three truthful projects", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".screen-slot")).toHaveCount(3);
    for (const name of ["Axonvia", "Aurel Estates", "SpecKit Hackathon"]) {
      await expect(page.locator(".screen-slot", { hasText: name }).or(page.locator(`.screen-slot[aria-label*="${name}"]`)).first()).toBeAttached();
    }
    // External links open safely.
    const external = page.locator('a[target="_blank"]');
    const n = await external.count();
    for (let i = 0; i < n; i++) {
      await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
    }
  });

  test("previous/next buttons, indicators and arrow keys update the active project", async ({ page }) => {
    await page.goto("/");
    await page.locator("#work").scrollIntoViewIfNeeded();
    const dots = page.locator(".dot");
    await expect(dots.nth(0)).toHaveAttribute("aria-current", "true");
    await page.getByRole("button", { name: "Next project" }).click();
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
    if (isDesktop(page)) await expect(page.locator(".work__name")).toHaveText("Aurel Estates");
    await page.getByRole("button", { name: "Next project" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(dots.nth(2)).toHaveAttribute("aria-current", "true");
    await page.keyboard.press("ArrowLeft");
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
    await page.getByRole("button", { name: "Show Axonvia" }).click();
    await expect(dots.nth(0)).toHaveAttribute("aria-current", "true");
  });

  test("case-study dialog: opens, traps focus, closes on Escape and restores focus", async ({ page }) => {
    await page.goto("/");
    await page.locator("#work").scrollIntoViewIfNeeded();
    const opener = isDesktop(page)
      ? page.getByRole("button", { name: "View case study" })
      : page.getByRole("button", { name: "Open Axonvia case study" });
    await opener.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Axonvia" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => !!document.activeElement?.closest("dialog"));
    expect(inside).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("Aurel Estates is labelled as a demo with no guessed link", async ({ page }) => {
    await page.goto("/");
    await page.locator("#work").scrollIntoViewIfNeeded();
    if (isDesktop(page)) {
      await page.getByRole("button", { name: "Show Aurel Estates" }).click();
      await page.getByRole("button", { name: "View case study" }).click();
    } else {
      await page.getByRole("button", { name: "Open Aurel Estates case study" }).click();
    }
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText("Portfolio demo — deployment pending")).toBeVisible();
    await expect(dialog.getByText(/fictional brand/)).toBeVisible();
    await expect(dialog.locator("a[href^='http']")).toHaveCount(0);
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
  });

  test("desktop: scrolling through the pinned sequence changes focus", async ({ page }) => {
    test.skip(!isDesktop(page), "pinned sequence is desktop only");
    await page.goto("/");
    await page.waitForTimeout(1500);
    await expect(page.locator(".pin-spacer .work__pin")).toHaveCount(1);
    const start = await page.locator(".work__pin").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    const vh = await page.evaluate(() => window.innerHeight);
    await page.evaluate((y) => window.scrollTo(0, y), start + vh * 0.75);
    await expect(page.locator(".work__name")).toHaveText("Aurel Estates");
    await page.evaluate((y) => window.scrollTo(0, y), start + vh * 1.3);
    await expect(page.locator(".work__name")).toHaveText("SpecKit Hackathon");
    // Leaving the pin releases normal scrolling into the next scene.
    await page.evaluate((y) => window.scrollTo(0, y), start + vh * 2.6);
    await expect(page.locator("#expertise")).toBeInViewport();
  });

  test("mobile: swiping the carousel changes the active project", async ({ page }) => {
    test.skip(isDesktop(page), "carousel is the mobile layout");
    await page.goto("/");
    await page.locator("#work").scrollIntoViewIfNeeded();
    const track = page.locator(".work__track");
    await track.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
    await expect(page.locator(".dot").nth(2)).toHaveAttribute("aria-current", "true");
    await page.getByRole("button", { name: "Show Axonvia" }).click();
    await expect(page.locator(".dot").nth(0)).toHaveAttribute("aria-current", "true");
  });
});

test.describe("expertise and experience", () => {
  test("skill groups are selectable with pointer and keyboard", async ({ page }) => {
    await page.goto("/");
    await page.locator("#expertise").scrollIntoViewIfNeeded();
    const first = page.getByRole("button", { name: "Agentic AI" });
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#skill-detail")).toContainText("Claude API");
    await page.getByRole("button", { name: "Data & Auth" }).click();
    await expect(page.getByRole("button", { name: "Data & Auth" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#skill-detail")).toContainText("Drizzle ORM");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("button", { name: "Cloud & Deployment" })).toBeFocused();
    await expect(page.locator("#skill-detail")).toContainText("Docker Compose");
  });

  test("timeline lists verified roles and expands details", async ({ page }) => {
    await page.goto("/");
    await page.locator("#experience").scrollIntoViewIfNeeded();
    const items = page.locator(".timeline__item");
    await expect(items).toHaveCount(3);
    await expect(items.nth(0)).toContainText("AI Engineer");
    await expect(items.nth(0)).toContainText("Airev");
    await expect(items.nth(1)).toContainText("Freelance");
    await expect(items.nth(2)).toContainText("Leader's BPO");
    await items.nth(0).getByText("What I did").click();
    await expect(items.nth(0).getByText(/RevenueOS/)).toBeVisible();
    await page.getByText("Education and training").click();
    await expect(page.getByText("GIAIC")).toBeVisible();
    await expect(page.getByText("Anthropic Academy")).toBeVisible();
  });
});

test.describe("contact", () => {
  test("Get in Touch uses the verified email and social links are correct", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Get in Touch" })).toHaveAttribute(
      "href",
      "mailto:syedainshrahkhatoon@gmail.com",
    );
    await expect(page.getByRole("link", { name: /^GitHub/ })).toHaveAttribute("href", "https://github.com/syeda-inshrah");
    await expect(page.getByRole("link", { name: /^LinkedIn/ })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/syedainshrahkhatoon/",
    );
    await expect(page.locator(".social").getByRole("link", { name: /^Axonvia/ })).toHaveAttribute(
      "href",
      "https://www.axonviaai.com/",
    );
    // Resume PDF pending: the link leads to the experience section, never to a missing file.
    await expect(page.getByRole("link", { name: "Resume: see experience" })).toHaveAttribute("href", "/experience");
  });

  test("copy email reports success", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Copy email" }).click();
    await expect(page.getByRole("status").filter({ hasText: "copied" })).toBeVisible();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toBe("syedainshrahkhatoon@gmail.com");
  });

  test("copy email falls back to selection when the clipboard is unavailable", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
    });
    await page.goto("/");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Copy email" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Couldn't copy" })).toBeVisible();
    const selected = await page.evaluate(() => window.getSelection()?.toString());
    expect(selected).toBe("syedainshrahkhatoon@gmail.com");
  });
});

test.describe("motion preferences and fallbacks", () => {
  test("prefers-reduced-motion: no pinning, content visible, static scenes", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const problems = collectProblems(page);
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await expect(page.locator("html")).not.toHaveClass(/intro/);
    await expect(page.locator(".hero__title-text")).toBeVisible();
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.getByRole("heading", { name: /Let.s build/i })).toBeVisible();
    expect(problems).toEqual([]);
    await context.close();
  });

  test("motion toggle turns animation off and persists across reloads", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Motion" });
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await expect(page.getByRole("button", { name: "Motion" })).toHaveAttribute("aria-pressed", "false");
    await page.getByRole("button", { name: "Motion" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  });

  test("without WebGL the static fallbacks render and nothing breaks", async ({ page }) => {
    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext as (this: HTMLCanvasElement, ...a: unknown[]) => unknown;
      (HTMLCanvasElement.prototype as unknown as { getContext: unknown }).getContext = function (
        this: HTMLCanvasElement,
        type: string,
        ...rest: unknown[]
      ) {
        if (/webgl/i.test(type)) return null;
        return orig.call(this, type, ...rest);
      };
    });
    const problems = collectProblems(page);
    await page.goto("/");
    await page.waitForTimeout(1500);
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".hero__slabs .scene-fallback")).toBeVisible();
    await page.locator("#expertise").scrollIntoViewIfNeeded();
    await expect(page.locator(".sculpture .scene-fallback")).toBeVisible();
    await page.getByRole("button", { name: "Full-Stack" }).click();
    await expect(page.locator("#skill-detail")).toContainText("FastAPI");
    expect(problems).toEqual([]);
  });

  test("3D scenes mount as real WebGL canvases", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero__slabs canvas")).toHaveCount(1, { timeout: 15_000 });
    await page.locator("#expertise").scrollIntoViewIfNeeded();
    await expect(page.locator(".sculpture canvas")).toHaveCount(1, { timeout: 15_000 });
    const hasGL = await page.locator(".sculpture canvas").evaluate((c: HTMLCanvasElement) => !!(c.getContext("webgl2") || c.getContext("webgl")));
    expect(hasGL).toBe(true);
  });
});
