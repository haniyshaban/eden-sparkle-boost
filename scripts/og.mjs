// Redraws the link preview pictures in public/og/. Run by hand after changing a headline:
//   npm i --no-save playwright-core && node scripts/og.mjs /path/to/chrome
import { chromium } from "playwright-core";
import { build } from "vite";
import { readFileSync, readdirSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

await build({ logLevel: "error", build: { ssr: "src/lib/eden.ts", outDir: "og-tmp", manifest: false } });
const { markPath, STRANDS } = await import(pathToFileURL(resolve("og-tmp/eden.js")).href);
const dir = "node_modules/@fontsource-variable/hanken-grotesk/files/";
const font = (sub) => readFileSync(dir + readdirSync(dir).find((f) => f === `hanken-grotesk-${sub}-wght-normal.woff2`)).toString("base64");
const face = ["latin", "latin-ext"].map((s) => `@font-face{font-family:H;font-weight:100 900;src:url(data:font/woff2;base64,${font(s)})${s === "latin" ? "" : ";unicode-range:U+0100-02BA,U+20A0-20C0"}}`).join("");

const CARDS = {
  home: ["Your business, untangled.", "Custom software, AI and ready-made tools"],
  guardsync: ["Know where every guard is.", "GuardSync, ₹25 per guard a month"],
  dpdp: ["DPDP-ready in 7 days.", "Fixed price, from ₹19,999"],
  receptionist: ["Never miss another customer call.", "AI receptionist, from £249 a month"],
  proposals: ["Government bids that miss nothing.", "Bid reviews $350, proposals from $3,500"],
  gsa: ["Get on the GSA Schedule.", "Your MAS offer, prepared with you"],
  tools: ["Free tools. No sign-up.", "DPDP, bids, missed calls and guard staffing"],
  guides: ["Plain-language guides.", "Data law, government bids and customer calls"],
};
const strands = Array.from({ length: STRANDS }, (_, i) => `<path d="${markPath(i, 200)}" stroke="${i === 3 ? "#F3C84B" : "#9BD0B4"}" stroke-width="${i === 3 ? 0.011 : 0.005}"/>`).join("");

const browser = await chromium.launch({ executablePath: process.argv[2], args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, [title, line]] of Object.entries(CARDS)) {
  await page.setContent(`<style>${face}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#0F2B21;color:#F4F6F1;font-family:H;position:relative;overflow:hidden}
h1{position:absolute;left:64px;top:60px;width:690px;font-weight:300;font-size:104px;line-height:.96;letter-spacing:-.05em;text-wrap:balance}
p{position:absolute;left:68px;bottom:60px;font-size:31px;letter-spacing:-.01em;color:#F4F6F1cc}b{position:absolute;right:64px;bottom:60px;font-weight:500;font-size:31px;letter-spacing:-.02em}
svg{position:absolute;right:-40px;top:-10px;width:560px}</style><svg viewBox="-1.02 -.72 2.04 1.86" fill="none">${strands}</svg><h1>${title}</h1><p>${line}</p><b>Eden Labs</b>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.jpg`, type: "jpeg", quality: 86 });
}
await browser.close();
rmSync("og-tmp", { recursive: true, force: true });
