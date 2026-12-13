import { chromium } from "playwright";

const url = process.env.X3_URL;
if (!url) throw new Error("Secret X3_URL ontbreekt.");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 700, height: 950 },
  deviceScaleFactor: 1
});

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

let bord = null;
for (let poging = 0; poging < 40; poging++) {
  for (const frame of page.frames()) {
    const kandidaat = frame.locator(".b");
    if ((await kandidaat.count()) > 0) {
      bord = kandidaat.first();
      break;
    }
  }
  if (bord) break;
  await page.waitForTimeout(1000);
}

if (!bord) {
  console.log("Huidige URL:", page.url());
  console.log("Frames:", page.frames().map(f => f.url()));
  throw new Error("Element .b niet gevonden in de geladen frames.");
}

await bord.waitFor({ state: "visible", timeout: 15000 });
await page.waitForTimeout(2000);
await bord.screenshot({ path: "x3.jpg", type: "jpeg", quality: 92 });

await browser.close();
