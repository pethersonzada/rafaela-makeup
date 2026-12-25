import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const report = JSON.parse(readFileSync("reports/lighthouse-mobile.json", "utf8"));
const categories = ["performance", "accessibility", "best-practices", "seo"];
const scores = Object.fromEntries(categories.map(id => [id, Math.round((report.categories?.[id]?.score ?? 0) * 100)]));
const audits = ["first-contentful-paint", "largest-contentful-paint", "speed-index", "total-blocking-time", "cumulative-layout-shift"];
const metrics = Object.fromEntries(audits.map(id => [id, { value: report.audits?.[id]?.numericValue ?? null, unit: report.audits?.[id]?.numericUnit ?? null }]));
const opportunities = Object.values(report.audits ?? {})
  .filter(a => a.details?.type === "opportunity" && typeof a.details.overallSavingsMs === "number" && a.details.overallSavingsMs > 0)
  .sort((a, b) => b.details.overallSavingsMs - a.details.overallSavingsMs)
  .slice(0, 8)
  .map(a => ({ id: a.id, title: a.title, savingsMs: Math.round(a.details.overallSavingsMs) }));
const summary = { url: report.finalDisplayedUrl, requestedUrl: report.requestedUrl, lighthouseVersion: report.lighthouseVersion, scores, metrics, opportunities };
mkdirSync("reports", { recursive: true });
writeFileSync("reports/lighthouse-summary.json", JSON.stringify(summary, null, 2) + "\n");
console.log("Lighthouse mobile:", JSON.stringify(summary));
if (!report.categories?.performance || !report.audits?.["largest-contentful-paint"]) {
  throw new Error("Relatório Lighthouse incompleto");
}
