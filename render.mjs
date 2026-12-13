import { chromium } from "playwright";

const url = process.env.X3_URL;
if (!url) throw new Error("Secret X3_URL ontbreekt.");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 700, height: 950 },
  deviceScaleFactor: 1
});

await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });

const appFrame = page.frameLocator("#sandboxFrame").frameLocator("#userCodeAppPanel");
const bord = appFrame.locator(".b");

await bord.waitFor({ state: "visible", timeout: 30000 });
await page.waitForTimeout(1500);
await bord.screenshot({ path: "x3.jpg", type: "jpeg", quality: 92 });

await browser.close();
