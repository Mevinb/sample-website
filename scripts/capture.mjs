import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
const baseURL = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
await mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    deviceScaleFactor: 1.5,
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(baseURL);
  await page.locator(".hero-scene-poster.is-hidden").waitFor();
  await page.getByRole("button", { name: "Pause animation" }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: "artifacts/home-desktop.png" });
  const style = await page.addStyleTag({
    content:
      ".hero-visual{background:transparent!important}.hero-visual:after,.hero-visual-top,.hero-visual-bottom{visibility:hidden!important}",
  });
  const model = await page
    .locator("canvas")
    .screenshot({ omitBackground: true });
  await sharp(model)
    .webp({ quality: 92 })
    .toFile("public/images/hero-compass.webp");
  await style.evaluate((el) => el.remove());
  await page
    .locator(".client-showcase")
    .screenshot({ path: "artifacts/client-showcase-desktop.png" });
  await page.evaluate(() => {
    document.activeElement?.blur();
    scrollTo({ top: 0, behavior: "instant" });
  });
  await page.screenshot({
    path: "artifacts/home-full-desktop.png",
    fullPage: true,
  });
  for (const route of ["consulting", "academy", "about", "contact"]) {
    await page.goto(`${baseURL}/${route}`);
    for (const img of await page.locator("img:visible").all())
      await img.scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({
      path: `artifacts/${route}-desktop.png`,
      fullPage: true,
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL);
  await page.locator(".hero-scene-poster.is-hidden").waitFor();
  await page.screenshot({ path: "artifacts/home-mobile.png" });
  await page.screenshot({
    path: "artifacts/home-full-mobile.png",
    fullPage: true,
  });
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
