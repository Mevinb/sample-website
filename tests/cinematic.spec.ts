import { test, expect } from "@playwright/test";

const servicesLink = (page: import("@playwright/test").Page) =>
  page.locator('.landing-hero a[href="/consulting"]').first();
const consultationLink = (page: import("@playwright/test").Page) =>
  page.locator('.landing-hero a[href="/contact"]').first();

test("first-time visitors can understand the offer and choose a next step immediately", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 1366, height: 768 },
    { width: 390, height: 844 },
    { width: 360, height: 640 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const hero = page.locator(".landing-hero");
    await expect(hero.locator("h1")).toBeVisible();
    await expect(hero).toContainText(/finance|loans|consultancy|business/i);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    for (const action of [servicesLink(page), consultationLink(page)]) {
      await expect(action).toBeVisible();
      const box = await action.boundingBox();
      expect(box, "The action has a rendered touch target").not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width);
    }
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
      "hidden",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
  }
});

test("hero service and consultation links work without a cinematic entrance gate", async ({
  page,
}) => {
  await page.goto("/");
  await servicesLink(page).click();
  await expect(page).toHaveURL(/\/consulting$/);
  await expect(page.locator("h1")).toBeVisible();
  await page.goto("/");
  const consultation = consultationLink(page);
  await consultation.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator(".enquiry-form")).toBeVisible();
});

test("integrated 3D moves while idle, keeps content steady, and pauses completely", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1366, height: 768 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const visual = page.locator(".hero-visual");
    const canvas = visual.locator("canvas");
    await expect(canvas).toBeVisible();
    await visual.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    const headingBefore = await page.locator(".landing-hero h1").boundingBox();
    const first = await canvas.screenshot();
    await page.waitForTimeout(800);
    expect(first.equals(await canvas.screenshot())).toBe(false);
    expect(await page.locator(".landing-hero h1").boundingBox()).toEqual(
      headingBefore,
    );
    await page
      .getByRole("button", { name: "Pause animation", exact: true })
      .click();
    await page.waitForTimeout(400);
    const paused = await canvas.screenshot();
    await page.waitForTimeout(500);
    expect(paused.equals(await canvas.screenshot())).toBe(true);
    await page
      .getByRole("button", { name: "Resume animation", exact: true })
      .click();
    await page.waitForTimeout(600);
    expect(paused.equals(await canvas.screenshot())).toBe(false);
  }
});

test("reduced motion presents the complete landing page with a loaded static visual", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".landing-hero h1")).toBeVisible();
  await expect(page.locator(".hero-visual canvas")).toHaveCount(0);
  await expect(page.locator(".hero-scene-poster")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".hero-scene-poster img")
        .evaluate(
          (node: HTMLImageElement) => node.complete && node.naturalWidth > 0,
        ),
    )
    .toBe(true);
  await servicesLink(page).click();
  await expect(page).toHaveURL(/\/consulting$/);
});

test("missing WebGL and context loss preserve visible content and working navigation", async ({
  page,
}) => {
  await page.goto("/");
  const canvas = page.locator(".hero-visual canvas");
  await expect(canvas).toBeVisible();
  await page
    .getByRole("button", { name: "Pause animation", exact: true })
    .waitFor();
  await canvas.evaluate((node) =>
    (node as HTMLCanvasElement)
      .getContext("webgl2")
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext(),
  );
  await expect(page.locator(".hero-visual canvas")).toHaveCount(0);
  await expect(page.locator(".hero-scene-poster")).toBeVisible();
  await expect(page.locator(".landing-hero h1")).toBeVisible();
  await consultationLink(page).click();
  await expect(page).toHaveURL(/\/contact$/);

  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof original>
    ) {
      if (String(args[0]).includes("webgl")) return null;
      return original.apply(this, args);
    } as typeof original;
  });
  await page.goto("/");
  await expect(page.locator(".hero-visual canvas")).toHaveCount(0);
  await expect(page.locator(".landing-hero h1")).toBeVisible();
  await servicesLink(page).click();
  await expect(page).toHaveURL(/\/consulting$/);
});

test.describe("mobile touch input", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  test("a natural swipe scrolls the page and the navigation stays usable", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator(".landing-hero h1")).toBeVisible();
    const client = await page.context().newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 190, y: 680 }],
    });
    for (let y = 630; y >= 230; y -= 40) {
      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: 190, y }],
      });
    }
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    // A tap during native inertial scrolling stops momentum; wait for it to settle.
    await page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          let previous = scrollY;
          let stable = 0;
          const timer = setInterval(() => {
            if (scrollY === previous) stable++;
            else {
              previous = scrollY;
              stable = 0;
            }
            if (stable === 3) {
              clearInterval(timer);
              resolve();
            }
          }, 100);
        }),
    );
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .tap();
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Consulting", exact: true })
      .tap();
    await expect(page).toHaveURL(/\/consulting$/);
  });
});
