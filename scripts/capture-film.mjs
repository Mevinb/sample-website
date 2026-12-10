import { chromium } from "@playwright/test";
import { mkdir, copyFile, writeFile } from "node:fs/promises";
await mkdir("artifacts/motion", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  for (const [name, viewport] of [
    ["desktop", { width: 1366, height: 768 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const context = await browser.newContext({
      viewport,
      recordVideo: { dir: "artifacts/motion", size: viewport },
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:3000");
    await page.locator(".hero-scene-poster.is-hidden").waitFor();
    await page.waitForTimeout(1800);
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(800);
    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(800);
    const video = page.video();
    await context.close();
    if (video)
      await copyFile(await video.path(), `artifacts/motion/${name}-hero.webm`);
  }
  console.log(JSON.stringify({ errors, recordings: "artifacts/motion/" }));
  await writeFile(
    "artifacts/motion/errors.json",
    JSON.stringify(errors, null, 2),
  );
} finally {
  await browser.close();
}
