import { chromium } from "@playwright/test";
import { mkdir, copyFile, writeFile } from "node:fs/promises";
await mkdir("artifacts/cinematic", { recursive: true });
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
      recordVideo: { dir: "artifacts/cinematic", size: viewport },
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:3000");
    await page.locator(".cinematic-overlay[open] canvas").waitFor();
    await page.waitForFunction(() => !document.querySelector(".film-loading"));
    for (const [label, threshold] of [
      ["opening", 0.15],
      ["perspective", 0.42],
      ["assembly", 0.66],
      ["brand", 0.84],
    ]) {
      await page
        .locator(".film-scroll-container")
        .evaluate(
          (node, value) =>
            node.scrollTo({
              top: (node.scrollHeight - node.clientHeight) * value,
              behavior: "instant",
            }),
          threshold,
        );
      await page.waitForFunction((value) => {
        const el = document.querySelector(".film-progress>div");
        return (
          el && new DOMMatrix(getComputedStyle(el).transform).a >= value - 0.01
        );
      }, threshold);
      await page.screenshot({
        path: `artifacts/cinematic/${name}-${label}.png`,
      });
    }
    await page
      .locator(".film-scroll-container")
      .evaluate((node) =>
        node.scrollTo({ top: node.scrollHeight, behavior: "instant" }),
      );
    await page.getByRole("button", { name: "Enter the website" }).click();
    await page.waitForFunction(
      () => !document.querySelector(".cinematic-overlay")?.open,
    );
    await page.waitForTimeout(700);
    const video = page.video();
    await context.close();
    if (video)
      await copyFile(
        await video.path(),
        `artifacts/cinematic/${name}-intro.webm`,
      );
  }
  await writeFile(
    "artifacts/cinematic/errors.json",
    JSON.stringify(errors, null, 2),
  );
  console.log(JSON.stringify({ errors, recordings: "artifacts/cinematic" }));
} finally {
  await browser.close();
}
