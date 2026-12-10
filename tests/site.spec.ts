import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("prime-axis:intro-seen", "1"),
  );
});

const routes = ["/", "/consulting", "/academy", "/about", "/contact"];

test("all routes render, remain noindex and have no broken local links", async ({
  page,
  request,
}) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((nodes) => [
        ...new Set(
          nodes.map((node) =>
            (node as HTMLAnchorElement).getAttribute("href")!,
          ),
        ),
      ]);
    for (const link of links)
      expect((await request.get(link)).status(), link).toBe(200);
    for (const img of await page.locator("img:visible").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate(
            (node) =>
              (node as HTMLImageElement).complete &&
              (node as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    expect(
      await page
        .locator("img:visible")
        .evaluateAll((images) =>
          images
            .filter(
              (image) =>
                !(image as HTMLImageElement).complete ||
                (image as HTMLImageElement).naturalWidth === 0,
            )
            .map((image) => (image as HTMLImageElement).src),
        ),
    ).toEqual([]);
  }
});

test("service selection carries into the enquiry and validates fields", async ({
  page,
}) => {
  await page.goto("/consulting");
  const dpr = page.locator("#dpr");
  await dpr.locator("summary").click();
  await dpr.getByRole("link", { name: "Discuss this Service" }).click();
  await expect(page.locator('select[name="service"]')).toHaveValue("dpr");
  await page
    .getByRole("button", { name: "Preview enquiry", exact: true })
    .click();
  await expect(page.getByText("Please enter your full name.")).toBeVisible();
  await expect(
    page.getByText("Please enter a valid email address."),
  ).toBeVisible();
  await expect(page.locator('input[name="name"]')).toBeFocused();
  await page.locator('input[name="name"]').fill("   ");
  await page
    .getByRole("button", { name: "Preview enquiry", exact: true })
    .click();
  await expect(page.getByText("Please enter your full name.")).toBeVisible();
});

test("valid enquiry remains local and does not persist personal data", async ({
  page,
}) => {
  await page.goto("/contact?type=consulting&service=loans");
  await page.locator('input[name="name"]').fill("Preview Visitor");
  await page.locator('input[name="phone"]').fill("+91 99999 12345");
  await page.locator('input[name="email"]').fill("preview@example.test");
  await page.locator('input[name="location"]').fill("Kochi");
  await page
    .locator('textarea[name="message"]')
    .fill("An example expansion enquiry for the client demo.");
  const submissions: string[] = [];
  page.on("request", (request) => {
    if (
      request.method() !== "GET" ||
      /preview@example|Preview%20Visitor|99999/.test(request.url())
    )
      submissions.push(request.url());
  });
  await page
    .getByRole("button", { name: "Preview enquiry", exact: true })
    .click();
  await expect(
    page.getByText("Demo only — your enquiry has not been sent."),
  ).toBeVisible();
  expect(submissions).toEqual([]);
  expect(
    await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
    })),
  ).toEqual({ local: 0, session: 1 });
  await page.reload();
  await expect(page.locator('input[name="name"]')).toHaveValue("");
  await expect(page.locator('input[name="email"]')).toHaveValue("");
});

test("Academy and webinar previews keep prices and enquiry categories separate", async ({
  page,
}) => {
  await page.goto("/academy");
  const programmeButton = page
    .getByRole("button", { name: "Explore Enrolment" })
    .first();
  await programmeButton.click();
  let dialog = page
    .getByRole("dialog", { name: "30-session business programme" })
    .first();
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".registration-price")).toContainText("₹25,000");
  await page.keyboard.press("Escape");
  await expect(programmeButton).toBeFocused();
  await page.getByRole("button", { name: "Explore the ₹99 Webinar" }).click();
  dialog = page.getByRole("dialog", { name: "Introductory webinar" });
  await expect(dialog.locator(".registration-price")).toContainText("₹99");
  await expect(dialog).toContainText("No seat has been booked");
  await dialog.getByRole("link", { name: "Preview an Enquiry" }).click();
  await expect(page.getByRole("radio", { name: "₹99 webinar" })).toBeChecked();
  await expect(page.locator('select[name="service"]')).toHaveCount(0);
  await page
    .getByRole("radio", { name: "Business consulting", exact: true })
    .check();
  await expect(page.locator('select[name="service"]')).toBeVisible();
});

test("curriculum carousel and keyboard accordions work", async ({ page }) => {
  await page.goto("/academy");
  await expect(
    page.getByRole("heading", { name: "Find your direction." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next programme highlight" }).click();
  await expect(
    page.getByRole("heading", { name: "Know your numbers." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Previous programme highlight" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Find your direction." }),
  ).toBeVisible();
  const summary = page.locator("#curriculum summary").nth(1);
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Build a compliant foundation." }),
  ).toBeVisible();
});

test("mobile navigation, escape and responsive layouts", async ({ page }) => {
  for (const width of [360, 390, 768, 1366, 1920]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    for (const route of routes) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `${route} at ${width}`,
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Consulting", exact: true })
    .click();
  await expect(page).toHaveURL(/consulting/);
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeHidden();
});

test("reduced motion shows a complete static fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".scene-poster")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(
    page.getByRole("heading", {
      name: "Every enterprise starts with a possibility.",
    }),
  ).toBeVisible();
  expect(
    await page
      .locator(".scene-poster img")
      .evaluate(
        (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
      ),
  ).toBe(true);
});

test("3D renders, survives navigation, and falls back on context loss", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.locator(".scene-poster")).toHaveClass(/is-hidden/);
  await page.locator("#chapter-3").scrollIntoViewIfNeeded();
  await expect(page.locator(".scene-bottomline")).toContainText(
    "SCALE & SYSTEMATISE",
  );
  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect(
    page.getByRole("button", { name: "Resume motion" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Resume motion" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About", exact: true })
    .click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Home", exact: true })
    .click();
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.locator(".scene-poster")).toHaveClass(/is-hidden/);
  await page.locator("canvas").evaluate((canvas) => {
    const gl = (canvas as HTMLCanvasElement).getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  });
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".scene-poster")).not.toHaveClass(/is-hidden/);
});

test("unavailable WebGL still leaves the site usable", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof getContext>
    ) {
      if (String(args[0]).includes("webgl")) return null;
      return getContext.apply(this, args);
    } as typeof getContext;
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page
    .getByRole("link", { name: "Explore Consulting", exact: true })
    .first()
    .click();
  await expect(page.locator("h1")).toContainText("A clearer strategy.");
});

test("accessibility audit finds no serious or critical violations", async ({
  page,
}) => {
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations
        .filter((item) => ["serious", "critical"].includes(item.impact || ""))
        .map((item) => ({
          id: item.id,
          nodes: item.nodes.map((node) => ({
            target: node.target,
            summary: node.failureSummary,
          })),
        })),
      route,
    ).toEqual([]);
  }
});

test("mobile has a compact tap-driven journey and visible touch controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".scene-poster")).toHaveClass(/is-hidden/);
  await expect(page.locator("#chapter-1")).toBeHidden();
  expect(
    await page
      .locator(".scene-sticky")
      .evaluate((node) => getComputedStyle(node).position),
  ).toBe("relative");
  await page.getByRole("tab", { name: /Plan/ }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Give your ambition a solid foundation.",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Capital/ })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Connect a strong plan",
  );
  await page.getByRole("button", { name: "Rotate model right" }).click();
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.locator(".mobile-quick-action")).toBeVisible();
});

test("home sculpture has idle animation with an accessible pause control", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".scene-poster")).toHaveClass(/is-hidden/);
  await page.waitForTimeout(800);
  const canvas = page.locator("canvas");
  const initial = await canvas.screenshot();
  await page.waitForTimeout(900);
  expect(initial.equals(await canvas.screenshot())).toBe(false);
  await page.getByRole("button", { name: "Pause motion", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Resume motion", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Resume motion", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Pause motion", exact: true }),
  ).toBeVisible();
});

test("real identity and supplied client logos appear in the redesigned site", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".site-header .brand-mark img")).toHaveAttribute(
    "src",
    "/brand/prime-axis-logo.png",
  );
  const wall = page.locator(".client-logo-grid");
  await wall.scrollIntoViewIfNeeded();
  await expect(wall.locator("button.client-logo-tile")).toHaveCount(8);
  await wall
    .getByRole("button", { name: "Kathir Puttu Podi", exact: true })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Kathir Puttu Podi",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".client-logo-preview img")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(
    wall.getByRole("button", { name: "Kathir Puttu Podi", exact: true }),
  ).toBeFocused();
});
