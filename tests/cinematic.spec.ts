import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function scrub(page: Page, fraction: number) {
  await page
    .locator(".film-scroll-container")
    .evaluate(
      (node, value) =>
        node.scrollTo({
          top: (node.scrollHeight - node.clientHeight) * value,
          behavior: "instant",
        }),
      fraction,
    );
  await expect
    .poll(() =>
      page
        .locator(".film-progress>div")
        .evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).a),
    )
    .toBeCloseTo(fraction, 1);
}

test("intro is scroll driven, reversible and stationary when scrolling stops", async ({
  page,
}) => {
  await page.goto("/");
  const film = page.getByRole("dialog", {
    name: "Prime Axis introductory film",
  });
  await expect(film).toBeVisible();
  await expect(film.locator(".film-loading")).toHaveCount(0);
  await scrub(page, 0.55);
  await scrub(page, 0.2);
  await page.waitForTimeout(500);
  const before = await film
    .locator(".film-progress>div")
    .evaluate((node) => getComputedStyle(node).transform);
  await page.waitForTimeout(300);
  expect(
    await film
      .locator(".film-progress>div")
      .evaluate((node) => getComputedStyle(node).transform),
  ).toBe(before);
  await expect(page.locator("canvas")).toHaveCount(1);
  await film.getByRole("region").focus();
  await page.keyboard.press("PageDown");
  await expect
    .poll(() =>
      film.locator(".film-scroll-container").evaluate((node) => node.scrollTop),
    )
    .toBeGreaterThan(600);
  await page.keyboard.press("Escape");
  await expect(film).not.toBeVisible();
  await expect(page.locator(".hero-content h1")).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});

test("scrolling to the reveal allows entry, remembers dismissal and supports replay", async ({
  page,
}) => {
  await page.goto("/");
  const film = page.getByRole("dialog", {
    name: "Prime Axis introductory film",
  });
  await expect(film.locator(".film-loading")).toHaveCount(0);
  await scrub(page, 1);
  await expect(
    film.getByRole("button", { name: "Enter the website" }),
  ).toBeVisible();
  await film.getByRole("button", { name: "Enter the website" }).click();
  await expect(film).not.toBeVisible();
  expect(
    await page.evaluate(() => sessionStorage.getItem("prime-axis:intro-seen")),
  ).toBe("1");
  await page.reload();
  await expect(
    page.getByRole("button", { name: /Explore the 3D intro/ }),
  ).toBeVisible();
  await expect(film).not.toBeVisible();
  await page.getByRole("button", { name: /Explore the 3D intro/ }).click();
  await expect(film).toBeVisible();
  await film.getByRole("button", { name: "Skip intro" }).click();
  await expect(
    page.getByRole("button", { name: /Explore the 3D intro/ }),
  ).toBeFocused();
});

test("reduced motion and missing WebGL bypass the intro", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: /Explore the 3D intro/ }),
  ).toHaveCount(0);
  await expect(page.locator(".hero-content h1")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = (() =>
      null) as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.reload();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page
    .getByRole("link", { name: "Explore Consulting", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/consulting/);
});

test("portrait layout remains usable with unavailable storage", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("Storage unavailable");
    };
    Storage.prototype.setItem = () => {
      throw new Error("Storage unavailable");
    };
  });
  await page.goto("/");
  const film = page.getByRole("dialog", {
    name: "Prime Axis introductory film",
  });
  await expect(film).toBeVisible();
  await expect(film.locator(".film-loading")).toHaveCount(0);
  expect(
    await film.evaluate((node) => node.scrollWidth <= innerWidth + 1),
  ).toBe(true);
  await scrub(page, 0.95);
  await expect(
    film.getByRole("button", { name: "Enter the website" }),
  ).toBeVisible();
  await film.getByRole("button", { name: "Enter the website" }).click();
  await expect(film).not.toBeVisible();
  await expect(page.locator(".scene-poster")).toHaveClass(/is-hidden/);
});

test("context loss releases the page and the intro passes accessibility checks", async ({
  page,
}) => {
  await page.goto("/");
  const film = page.getByRole("dialog", {
    name: "Prime Axis introductory film",
  });
  await expect(film.locator(".film-loading")).toHaveCount(0);
  const audit = await new AxeBuilder({ page })
    .include(".cinematic-overlay")
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(
    audit.violations
      .filter((v) => ["serious", "critical"].includes(v.impact || ""))
      .map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
  ).toEqual([]);
  await film
    .locator("canvas")
    .evaluate((node) =>
      (node as HTMLCanvasElement)
        .getContext("webgl2")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext(),
    );
  await expect(film).not.toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});

test.describe("touch input", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  test("a finger swipe advances the cinematic and touch targets remain usable", async ({
    page,
  }) => {
    await page.goto("/");
    const film = page.getByRole("dialog", {
      name: "Prime Axis introductory film",
    });
    await expect(film).toBeVisible();
    await expect(film.locator(".film-loading")).toHaveCount(0);
    const client = await page.context().newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 190, y: 650 }],
    });
    for (let y = 610; y >= 210; y -= 40)
      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: 190, y }],
      });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect
      .poll(() =>
        page
          .locator(".film-scroll-container")
          .evaluate((node) => node.scrollTop),
      )
      .toBeGreaterThan(100);
    await film.getByRole("button", { name: "Skip intro" }).tap();
    await page.getByRole("tab", { name: /Plan/ }).tap();
    await expect(page.getByRole("tabpanel")).toContainText(
      "Give your ambition a solid foundation.",
    );
  });
});
