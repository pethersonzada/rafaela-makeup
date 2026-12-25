import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
(async () => {
  const browser = await chromium.launch();
  try {
    fs.mkdirSync("screenshots", { recursive: true });
    for (const width of [360, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("h1").innerText(), "Maquiagem profissional em Bezerros, PE");
      const primary = page.locator("#inicio").getByRole("link", { name: /Consultar disponibilidade/ });
      assert.ok(new URL(await primary.getAttribute("href")).searchParams.get("text").includes("valores e disponibilidade"));
      assert.ok(await page.evaluate(() => Boolean(document.querySelector("#portfolio").compareDocumentPosition(document.querySelector("#servicos")) & Node.DOCUMENT_POSITION_FOLLOWING)));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Horizontal overflow at " + width);
      if (width < 1024) {
        const menu = page.getByRole("button", { name: "Abrir menu" });
        await menu.click();
        await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
        assert.ok(await menu.evaluate(el => el === document.activeElement));
        await menu.click();
        await page.getByRole("navigation", { name: "Menu mobile" }).getByText("Serviços").click();
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
      }
      const gallery = page.getByRole("list", { name: "Trabalhos de maquiagem" });
      const filter = page.getByRole("group", { name: "Filtrar por ocasião" });
      assert.equal(await gallery.getByRole("button").count(), 6);
      await filter.getByRole("button", { name: "Social", exact: true }).click();
      assert.equal(await filter.getByRole("button", { name: "Social", exact: true }).getAttribute("aria-pressed"), "true");
      assert.equal(await gallery.getByRole("button").count(), 3);
      const photo = gallery.getByRole("button", { name: "Natural sofisticada Social - ampliar foto" });
      await photo.focus();
      await page.keyboard.press("Enter");
      const dialog = page.getByRole("dialog");
      await dialog.getByRole("heading", { name: "Natural sofisticada" }).waitFor();
      assert.ok(await dialog.getByRole("button", { name: "Fechar" }).evaluate(el => el === document.activeElement));
      await page.keyboard.press("ArrowRight");
      await dialog.getByRole("heading", { name: "Glow de festa" }).waitFor();
      const href = await dialog.getByRole("link", { name: "Pedir orçamento para este look" }).getAttribute("href");
      assert.ok(new URL(href).searchParams.get("text").includes("Glow de festa"));
      await dialog.getByRole("button", { name: "Anterior" }).click();
      await dialog.getByRole("heading", { name: "Natural sofisticada" }).waitFor();
      assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth), "Lightbox horizontal overflow at " + width);
      await page.screenshot({ path: "screenshots/portfolio-" + width + ".png" });
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Natural sofisticada Social - ampliar foto");
      await filter.getByRole("button", { name: "Noivas", exact: true }).click();
      assert.equal(await gallery.getByRole("button").count(), 1);
      await gallery.getByRole("button").click();
      await dialog.getByRole("heading", { name: "Casamento civil" }).waitFor();
      assert.equal(await dialog.getByRole("button", { name: "Próxima" }).count(), 0);
      await dialog.getByRole("button", { name: "Fechar" }).click();
      await dialog.waitFor({ state: "hidden" });
      await filter.getByRole("button", { name: "Todas", exact: true }).click();
      assert.equal(await gallery.getByRole("button").count(), 6);
      const quote = page.locator("#orcamento");
      const quoteButton = quote.getByRole("link", { name: "Abrir orçamento no WhatsApp" });
      assert.ok(new URL(await quoteButton.getAttribute("href")).searchParams.get("text").includes("disponibilidade"));
      await quote.getByLabel("Ocasião").selectOption("Noivas");
      await quote.getByLabel("Data do evento").fill("2027-06-15");
      await quote.getByLabel("Estilo ou referência").fill("Pele natural & olhos marcantes");
      const message = new URL(await quoteButton.getAttribute("href")).searchParams.get("text");
      assert.ok(message.includes("Noivas") && message.includes("15/06/2027") && message.includes("Pele natural & olhos marcantes"));
      assert.ok((await page.title()).includes("Bezerros, PE"));
      assert.equal(await page.locator("#faq details").count(), 5);
      const faqSchema = await page.locator("#faq script[type=\"application/ld+json\"]").textContent();
      assert.equal(JSON.parse(faqSchema).mainEntity.length, 5);
      const faq = page.locator("#faq details").first();
      await faq.locator("summary").click();
      assert.ok(await faq.evaluate(el => el.open));
      await faq.locator("summary").click();
      await page.screenshot({ path: "screenshots/" + width + ".png", fullPage: true });
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
