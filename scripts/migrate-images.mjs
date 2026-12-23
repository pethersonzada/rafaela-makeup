import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const sharp = createRequire(import.meta.url)("sharp");
import { execFileSync } from "node:child_process";
const replacements = {
  minha_melhor_foto: "rafaela-maquiadora-profissional",
  casamento_civil: "maquiagem-casamento-civil",
  formatura: "maquiagem-formatura",
  basica_1: "maquiagem-social-natural",
  basica_2: "maquiagem-social-pele-iluminada",
  basica_3: "maquiagem-social-olhar-marcante",
  carnaval: "maquiagem-colorida-carnaval",
};
const unused = ["minha_melhor_foto_old.png", "file.svg", "globe.svg", "next.svg", "vercel.svg", "window.svg"];
async function main() {
  for (const name of unused) {
    try {
      const matches = execFileSync("git", ["grep", "-n", "-F", name, "--", "src", "next.config.ts", "postcss.config.mjs", "package.json"], { encoding: "utf8" });
      if (matches.trim()) throw new Error("Asset still referenced: " + name + "\n" + matches);
    } catch (error) {
      if (error.status !== 1) throw error;
    }
  }
  const contentFile = "src/lib/content.ts";
  let content = fs.readFileSync(contentFile, "utf8");
  for (const [oldName, newName] of Object.entries(replacements)) {
    const original = path.join("public", oldName + ".png");
    const target = path.join("public", newName + ".webp");
    if (!fs.existsSync(original)) throw new Error("Missing source image: " + original);
    await sharp(original).rotate().webp({ quality: 84, effort: 5 }).toFile(target);
    content = content.replaceAll('photo("' + oldName + '")', '"/' + newName + '.webp"');
    fs.unlinkSync(original);
  }
  if (content.includes("photo(")) throw new Error("Unmigrated photo reference");
  const start = content.indexOf("/**\n * Extensão dos arquivos");
  const end = content.indexOf("export const hero", start);
  if (start < 0 || end < 0) throw new Error("Cannot find legacy image helper");
  content = content.slice(0, start) + content.slice(end);
  fs.writeFileSync(contentFile, content);
  for (const name of unused) fs.unlinkSync(path.join("public", name));
  const ogText = '<svg width="1200" height="630"><rect width="1200" height="630" fill="#f9f5f0"/><text x="70" y="190" font-size="65" font-family="Georgia, serif" fill="#30251f">Rafaela</text><text x="73" y="246" font-size="26" letter-spacing="3" font-family="Arial" fill="#794f45">MAKEUP &amp; BEAUTY</text><text x="73" y="380" font-size="42" font-family="Georgia, serif" fill="#30251f">Sua beleza,</text><text x="73" y="434" font-size="42" font-family="Georgia, serif" font-style="italic" fill="#794f45">em cada detalhe.</text><text x="73" y="520" font-size="23" font-family="Arial" fill="#75665d">Maquiagem profissional · Bezerros, PE</text></svg>';
  const portrait = await sharp("public/rafaela-maquiadora-profissional.webp").resize(430, 630, { fit: "cover", position: "north" }).toBuffer();
  await sharp(Buffer.from(ogText)).composite([{ input: portrait, left: 770, top: 0 }]).png().toFile("public/og-rafaela-makeup.png");
  console.log("Converted seven photos, created Open Graph image, removed six unused files.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
