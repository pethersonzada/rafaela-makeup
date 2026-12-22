const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch();
  try {
    fs.mkdirSync("screenshots", { recursive: true });
    for (const width of [360, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
      assert.equal(await page.locator("h1").count(), 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Horizontal overflow at " + width);
      if (width < 1024) {
        const menu = page.getByRole("button", { name: "Abrir menu" });
        await menu.click();
        await page.getByRole("navigation", { name: "Menu mobile" }).getByText("Serviços").click();
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
      }
      const faq = page.locator("#faq details").first();
      await faq.locator("summary").click();
      assert.ok(await faq.evaluate(el => el.open));
      await faq.locator("summary").click();
      await page.screenshot({ path: "screenshots/" + width + ".png", fullPage: true });
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
