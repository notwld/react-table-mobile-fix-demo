// Takes the before/after screenshots in docs/. Start the app first:
//   npm run build && npm run start -- -p 3100
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const sizes = { desktop: { width: 1280, height: 800 }, mobile: { width: 375, height: 812 } };

const browser = await chromium.launch();
for (const version of ["before", "after"]) {
  for (const [size, viewport] of Object.entries(sizes)) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
    await page.goto(`${base}/${version}`);
    await page.screenshot({ path: `docs/${version}-${size}.png` });
    await page.close();
  }
}
await browser.close();
