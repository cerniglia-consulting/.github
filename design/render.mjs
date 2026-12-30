// Renders the images in profile/assets from the HTML in this folder.
// Usage: npm i --no-save playwright-core && node design/render.mjs   (set CHROME to a Chrome or Chromium binary)
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
const here = new URL("./", import.meta.url);
const out = (n) => fileURLToPath(new URL(`../profile/assets/${n}.png`, here));
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "chromium" });
const jobs = [["avatar", "avatar", "", 1]];
for (const name of ["hero", "queue"])
  for (const theme of ["light", "dark"]) {
    jobs.push([name, `${name}-${theme}`, theme, 2]);
    jobs.push([name, `${name}-mobile-${theme}`, `${theme}-mobile`, 3]);
  }
for (const [page_, file, hash, scale] of jobs) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: scale });
  await page.goto(new URL(`${page_}.html#${hash}`, here).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".card").screenshot({ path: out(file) });
  await page.close();
  console.log("rendered", file);
}
await browser.close();
