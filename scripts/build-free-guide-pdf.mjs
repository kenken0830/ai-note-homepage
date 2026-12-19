/**
 * 無料ガイドのHTML原稿（docs/free-guides/*.html）をA4のPDFに書き出す。
 *
 * 使い方:
 *   node scripts/build-free-guide-pdf.mjs <input.html> <output.pdf> [--font-dir <@fontsourceのディレクトリ>]
 *
 * - Playwright（Chromium）が必要。サイト本体の依存には入れていない。
 * - --font-dir に @fontsource/noto-sans-jp を含む node_modules/@fontsource を渡すと、
 *   Noto Sans JP を埋め込む。省略時は端末に入っている日本語フォントを使う。
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);

const args = process.argv.slice(2);
const fontDirIndex = args.indexOf("--font-dir");
const fontDir = fontDirIndex >= 0 ? args[fontDirIndex + 1] : undefined;
const [input, output] = args.filter((_, i) => i !== fontDirIndex && i !== fontDirIndex + 1);

if (!input || !output) {
  console.error("usage: node scripts/build-free-guide-pdf.mjs <input.html> <output.pdf> [--font-dir <dir>]");
  process.exit(1);
}

const inputPath = path.resolve(input);
let html = fs.readFileSync(inputPath, "utf8");

if (fontDir) {
  const links = ["noto-sans-jp/400.css", "noto-sans-jp/500.css", "noto-sans-jp/700.css"]
    .map((file) => path.resolve(fontDir, file))
    .filter((file) => fs.existsSync(file))
    .map((file) => `<link rel="stylesheet" href="${pathToFileURL(file).href}">`)
    .join("\n");
  html = html.replace("<!-- FONT_LINKS -->", links);
}

// 一時HTMLは原稿と同じ場所に置かず、出力先の横に作ってから消す。
const tempHtml = path.resolve(path.dirname(output), `.${path.basename(output)}.tmp.html`);
fs.writeFileSync(tempHtml, html);

const title = (html.match(/<title>([^<]+)<\/title>/) ?? [])[1] ?? "";
const footer = `
  <div style="width:100%;font-size:7pt;color:#5a6575;padding:0 16mm;display:flex;justify-content:space-between;font-family:'IPAPGothic','IPAGothic',sans-serif;">
    <span>タスミオAI｜${title}</span>
    <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
  </div>`;

const { chromium } = require("playwright");
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tempHtml).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.resolve(output),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: footer,
  });
} finally {
  await browser.close();
  fs.rmSync(tempHtml, { force: true });
}

console.log(`wrote ${output}`);
