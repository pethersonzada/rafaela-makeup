import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const browser = await chromium.launch();
try {
  fs.mkdirSync("reports", { recursive: true });
  for (const width of [360, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    async function audit(state) {
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      fs.writeFileSync(`reports/axe-${width}-${state}.json`, JSON.stringify(result, null, 2));
      console.log(width, state, JSON.stringify(result.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(n => n.target) }))));
      if (result.violations.some(v => v.impact === "critical" || v.impact === "serious")) throw new Error(`Violações graves de acessibilidade em ${width}px, estado ${state}`);
    }
    await audit("home");
    if (width === 360) {
      await page.getByRole("button", { name: "Abrir menu" }).click();
      await audit("menu");
      await page.keyboard.press("Escape");
    }
    await page.getByRole("button", { name: "Natural sofisticada Social - ampliar foto" }).click();
    await page.getByRole("dialog").waitFor();
    await audit("portfolio");
    await context.close();
  }
} finally {
  await browser.close();
}
