// Runs after the two "vite build" steps (browser bundle, then the build-time renderer).
// GitHub Pages has no server, so each page becomes its own index.html that already contains
// the page's text, title, link preview, preferred address and structured data.
// Also writes sitemap.xml, llms.txt and the fallback 404.html.
//
// The list of pages lives in src/site/pages.ts. This file does not need editing to add a page.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Render with the production build of React, the same one the browser bundle uses
process.env.NODE_ENV = "production";

const dist = "dist";
const template = readFileSync(join(dist, "index.html"), "utf8");
const { render, ready, pages, routes, SITE } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
await ready();

const missing = [...routes.filter((r) => !pages.some((p) => p.route === r)), ...pages.map((p) => p.route).filter((r) => !routes.includes(r))];
if (missing.length) throw new Error(`postbuild: these pages are in only one of pages.ts and registry.tsx: ${missing.join(", ")}`);

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`postbuild: expected to find "${from}" in index.html`);
  return html.replace(from, () => to);
};

// The site's own font: preload it so text draws in the right typeface first time
const fontFile = readdirSync(join(dist, "assets")).find((f) => /^hanken-grotesk-latin-wght-normal.*\.woff2$/.test(f));
if (!fontFile) throw new Error("postbuild: the Hanken Grotesk font file was not found in dist/assets");

// Which script holds each page, so it can start downloading with the HTML
const manifest = JSON.parse(readFileSync(join(dist, ".vite/manifest.json"), "utf8"));
const registry = readFileSync("src/site/registry.tsx", "utf8");
const chunksFor = (route) => {
  const source = registry.match(new RegExp(`"${route}": \\(\\) => import\\("@/([^"]+)"\\)`))?.[1];
  const found = new Set();
  const add = (key) => {
    const entry = manifest[key];
    if (!entry || found.has(entry.file) || entry.isEntry) return;
    found.add(entry.file);
    (entry.imports ?? []).forEach(add);
  };
  add(`src/${source}.tsx`);
  return [...found];
};

for (const page of pages) {
  const body = render(page.route);
  if (body.length < 500) throw new Error(`postbuild: ${page.route} rendered almost nothing`);
  const image = `/og/${page.og}.jpg`;
  if (!existsSync(join(dist, image))) throw new Error(`postbuild: ${page.route} needs public${image}`);

  const url = `${SITE}${page.route}`;
  const title = escape(page.title);
  const description = escape(page.description);
  const data = [...(page.data ?? [])];
  if (page.crumbs) {
    data.push({
      "@type": "BreadcrumbList",
      itemListElement: page.crumbs.map(([name, route], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${route}` })),
    });
  }

  const head = [
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${page.route.startsWith("/blog/") && page.route !== "/blog/" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Eden Labs" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE}${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />`,
    ...chunksFor(page.route).map((f) => `<link rel="modulepreload" href="/${f}" crossorigin />`),
    page.preloadImage &&
      `<link rel="preload" href="${page.preloadImage}" as="image" imagesrcset="${page.preloadImage.replace(".webp", "-800.webp")} 800w, ${page.preloadImage} 1400w" imagesizes="(min-width: 1024px) 40rem, 92vw" fetchpriority="high" />`,
    data.length && `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean);

  let html = swap(template, "<title>Eden Labs</title>", `<title>${title}</title>`);
  html = swap(html, "<!--page-head-->", head.join("\n    "));
  html = swap(html, '<div id="root"></div>', `<div id="root" data-route="${page.route}">${body}</div>`);

  const file = join(dist, page.route, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
console.log(`postbuild: wrote ${pages.length} pages`);

// Fallback for any other address: the "not found" page, kept out of search results
let notFound = swap(template, "<title>Eden Labs</title>", "<title>Page not found | Eden Labs</title>");
notFound = swap(notFound, "<!--page-head-->", '<meta name="robots" content="noindex" />');
writeFileSync(join(dist, "404.html"), notFound);

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url>\n    <loc>${SITE}${p.route}</loc>\n    <lastmod>${p.updated}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`)
    .join("\n")}\n</urlset>\n`,
);

// A plain summary for AI assistants
writeFileSync(
  join(dist, "llms.txt"),
  `# Eden Labs\n\n> Custom software, AI and ready-made business tools with fixed prices. Trading name of Edengen Labs LLP.\n\n${pages
    .filter((p) => Number(p.priority) >= 0.5)
    .map((p) => `- [${p.title.replace(" | Eden Labs", "")}](${SITE}${p.route}): ${p.description}`)
    .join("\n")}\n`,
);

rmSync(join(dist, ".vite"), { recursive: true, force: true });
rmSync("dist-ssr", { recursive: true, force: true });
