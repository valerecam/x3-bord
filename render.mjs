import { chromium } from "playwright";

const url = process.env.X3_URL;
if (!url) throw new Error("Secret X3_URL ontbreekt.");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 600, height: 800 },
  deviceScaleFactor: 1
});

await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1500);
await page.screenshot({ path: "x3.jpg", type: "jpeg", quality: 92 });
await browser.close();
