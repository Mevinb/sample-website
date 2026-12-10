import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const measurements = [];
try {
  for (const [name, viewport, reducedMotion] of [
    ["desktop", { width: 1366, height: 768 }, "no-preference"],
    ["mobile-emulation", { width: 390, height: 844 }, "no-preference"],
    ["reduced-motion", { width: 390, height: 844 }, "reduce"],
  ]) {
    const context = await browser.newContext({ viewport, reducedMotion });
    const page = await context.newPage();
    await page.addInitScript(() => {
      sessionStorage.setItem("prime-axis:intro-seen", "1");
      window.__metrics = { lcp: 0, cls: 0, longTaskMs: 0 };
      new PerformanceObserver((list) => {
        for (const item of list.getEntries())
          window.__metrics.lcp = item.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const item of list.getEntries())
          if (!item.hadRecentInput) window.__metrics.cls += item.value;
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        for (const item of list.getEntries())
          window.__metrics.longTaskMs += Math.max(0, item.duration - 50);
      }).observe({ type: "longtask", buffered: true });
    });
    await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:3000");
    if (reducedMotion !== "reduce")
      await page.locator(".scene-poster.is-hidden").waitFor();
    await page.waitForTimeout(1500);
    const metrics = await page.evaluate(() => ({
      ...window.__metrics,
      jsTransferBytes: performance
        .getEntriesByType("resource")
        .filter((entry) => entry.name.endsWith(".js"))
        .reduce((sum, entry) => sum + entry.transferSize, 0),
      webgl: Boolean(document.querySelector("canvas")),
      navigationMs: performance.getEntriesByType("navigation")[0].duration,
    }));
    measurements.push({ profile: name, ...metrics });
    await context.close();
  }
  const report = {
    environment:
      "Local production server; Chromium headless; software WebGL; no CPU or network throttling. These are laboratory observations, not field Core Web Vitals or physical-device frame-rate measurements.",
    measurements,
  };
  await mkdir("artifacts", { recursive: true });
  await writeFile(
    "artifacts/performance.json",
    JSON.stringify(report, null, 2),
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
