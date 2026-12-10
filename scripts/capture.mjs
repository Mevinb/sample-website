import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const baseURL = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
await mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    deviceScaleFactor: 1.5,
  });
  await page.addInitScript(() =>
    sessionStorage.setItem("prime-axis:intro-seen", "1"),
  );
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(baseURL);
  await page.locator(".scene-poster.is-hidden").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "artifacts/home-desktop.png" });
  const style = await page.addStyleTag({
    content:
      "body,.scene-sticky{background:transparent!important}.scene-orbit,.scene-label,.scene-topline,.scene-bottomline,.skip-story,.scene-view-controls{visibility:hidden!important}",
  });
  const sculpture = await page
    .locator("canvas")
    .screenshot({ omitBackground: true });
  await sharp(sculpture)
    .webp({ quality: 92 })
    .toFile("public/images/scene-poster.webp");
  await style.evaluate((element) => element.remove());
  // Capture representative later stages as well as the initial viewport.
  for (const chapter of [0, 1, 2, 3]) {
    await page.locator(`#chapter-${chapter}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(900); // Allow the specified 650ms scrub interpolation to settle.
    await page.screenshot({ path: `artifacts/story-${chapter + 1}.png` });
  }
  for (const route of ["consulting", "academy", "about", "contact"]) {
    await page.goto(`${baseURL}/${route}`);
    for (const image of await page.locator("img:visible").all())
      await image.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({
      path: `artifacts/${route}-desktop.png`,
      fullPage: true,
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL);
  await page.locator(".scene-poster.is-hidden").waitFor();
  await page.screenshot({ path: "artifacts/home-mobile.png" });
  await page.getByRole("tab", { name: /Plan/ }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: "artifacts/story-mobile.png" });
  for (const route of ["consulting", "academy", "about", "contact"]) {
    await page.goto(`${baseURL}/${route}`);
    await page.screenshot({
      path: `artifacts/${route}-mobile.png`,
      fullPage: true,
    });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseURL);
  await page.screenshot({ path: "artifacts/home-reduced-motion.png" });
  await writeFile(
    "artifacts/browser-errors.json",
    JSON.stringify(errors, null, 2),
  );
  console.log(
    JSON.stringify({ screenshots: "artifacts/", pageErrors: errors }),
  );
} finally {
  await browser.close();
}
