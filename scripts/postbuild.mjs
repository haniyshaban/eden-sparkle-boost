// Runs after the two "vite build" steps (browser bundle, then the build-time renderer).
// GitHub Pages has no server, so each real page becomes its own index.html that already
// contains the page's text, title, link preview, preferred address and structured data.
// Also writes sitemap.xml and the fallback 404.html.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Render with the production build of React, the same one the browser bundle uses
process.env.NODE_ENV = "production";

const SITE = "https://edenlabs.app";
const dist = "dist";
const template = readFileSync(join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);

const HOME = {
  title: "Eden Labs - Custom software development and AI deployment",
  description: "Eden Labs builds custom enterprise software and deploys AI for growing businesses, at a lower cost, with training and support included. IT and AI consulting, and digital transformation.",
  image: `${SITE}/og-image.jpg`,
};

const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Eden Labs",
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  email: "hello@edenlabs.app",
  sameAs: ["https://www.linkedin.com/company/eden-labs-co/"],
};

const pages = [
  {
    route: "/",
    file: "index.html",
    ...HOME,
    priority: "1.0",
    data: [
      organization,
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: "Eden Labs",
        url: `${SITE}/`,
        publisher: { "@id": organization["@id"] },
      },
    ],
  },
  {
    route: "/guardsync",
    file: "guardsync/index.html",
    title: "GuardSync - Guard management app for security companies | Eden Labs",
    description:
      "GuardSync is a guard management app for security companies: attendance with face check-in, live guard location, patrols, payroll data and SOS alerts in one place.",
    image: `${SITE}/og-guardsync.jpg`,
    priority: "0.9",
    // The largest thing on screen when this page opens: start downloading it straight away
    preloadImage: "/images/guardsync/hero-mockup.webp",
    data: [
      organization,
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}/guardsync/#software`,
        name: "GuardSync",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Android",
        description:
          "A guard management app for security companies: a web dashboard for admins, and Android apps for guards and field officers. Attendance with face check-in, live guard location, patrols, payroll data and SOS alerts in one place.",
        url: `${SITE}/guardsync/`,
        image: `${SITE}/og-guardsync.jpg`,
        publisher: { "@id": organization["@id"] },
      },
    ],
  },
  {
    route: "/gsa-consulting",
    file: "gsa-consulting/index.html",
    title: "GSA Schedule Consulting: MAS Offer Support | Eden Labs",
    description:
      "We prepare and submit your GSA Multiple Award Schedule (MAS) offer with you: eligibility, SAM.gov and eOffer setup, narratives, pricing and submission.",
    image: HOME.image,
    priority: "0.8",
    data: [
      organization,
      {
        "@type": "Service",
        "@id": `${SITE}/gsa-consulting/#service`,
        name: "GSA Schedule application support",
        serviceType: "GSA Multiple Award Schedule offer preparation",
        description:
          "Help preparing and submitting a GSA Multiple Award Schedule offer: eligibility check, SIN selection, registrations, narratives, pricing files and eOffer submission.",
        url: `${SITE}/gsa-consulting/`,
        provider: { "@id": organization["@id"] },
        areaServed: { "@type": "Country", name: "United States" },
      },
    ],
  },
  {
    route: "/dpdp",
    file: "dpdp/index.html",
    title: "DPDP compliance for small businesses: ready in 7 days | Eden Labs",
    description:
      "Get your business ready for India's DPDP Act before 13 May 2027: privacy notice, consent banner, consent records, customer request form and breach plan. Fixed price, sign up online.",
    image: HOME.image,
    priority: "0.9",
    data: [
      organization,
      {
        "@type": "Service",
        "@id": `${SITE}/dpdp/#service`,
        name: "DPDP compliance setup for small businesses",
        serviceType: "DPDP Act 2023 compliance implementation",
        description:
          "Setup of a privacy notice, consent banner, consent records, customer data request form and breach plan for small businesses in India, in 7 days.",
        url: `${SITE}/dpdp/`,
        provider: { "@id": organization["@id"] },
        areaServed: { "@type": "Country", name: "India" },
        offers: [
          { "@type": "Offer", name: "Starter", price: "19999", priceCurrency: "INR" },
          { "@type": "Offer", name: "Growth", price: "49999", priceCurrency: "INR" },
        ],
      },
    ],
  },
  {
    route: "/proposal-writing",
    file: "proposal-writing/index.html",
    title: "Government proposal writing for small businesses | Eden Labs",
    description:
      "Compliant, evaluator-ready responses to federal, state and local RFPs. Bid reviews from $350, full proposals from $3,500, monthly retainers. Upload and pay online.",
    image: HOME.image,
    priority: "0.8",
    data: [
      organization,
      {
        "@type": "Service",
        "@id": `${SITE}/proposal-writing/#service`,
        name: "Government proposal writing",
        serviceType: "RFP and bid response writing",
        description:
          "Bid reviews, compliance matrices and full proposal writing for small businesses bidding on federal, state and local government contracts.",
        url: `${SITE}/proposal-writing/`,
        provider: { "@id": organization["@id"] },
        areaServed: { "@type": "Country", name: "United States" },
      },
    ],
  },
  {
    route: "/ai-receptionist",
    file: "ai-receptionist/index.html",
    title: "AI receptionist for UK small businesses | Eden Labs",
    description:
      "An AI receptionist that answers your business phone 24/7, books appointments, answers common questions and texts you a summary. From £249 a month, live in 7 days.",
    image: HOME.image,
    priority: "0.8",
    data: [
      organization,
      {
        "@type": "Service",
        "@id": `${SITE}/ai-receptionist/#service`,
        name: "AI receptionist",
        serviceType: "AI phone answering service",
        description:
          "An AI receptionist for UK local businesses that answers calls, books appointments, answers common questions and sends call summaries.",
        url: `${SITE}/ai-receptionist/`,
        provider: { "@id": organization["@id"] },
        areaServed: { "@type": "Country", name: "United Kingdom" },
      },
    ],
  },
  {
    route: "/blog/dpdp-compliance-checklist",
    file: "blog/dpdp-compliance-checklist/index.html",
    title: "DPDP Compliance Checklist for Small Businesses (2027) | Eden Labs",
    description:
      "The DPDP Act's main duties start in May 2027. A plain-language 10-step checklist for Indian small businesses, with penalties and next steps.",
    image: HOME.image,
    priority: "0.7",
    data: [
      organization,
      {
        "@type": "BlogPosting",
        "@id": `${SITE}/blog/dpdp-compliance-checklist/#article`,
        headline: "DPDP compliance checklist for small businesses",
        description:
          "A plain-language 10-step checklist for Indian small businesses getting ready for the DPDP Act and DPDP Rules 2025.",
        datePublished: "2026-12-15",
        url: `${SITE}/blog/dpdp-compliance-checklist/`,
        image: HOME.image,
        author: { "@id": organization["@id"] },
        publisher: { "@id": organization["@id"] },
        inLanguage: "en-IN",
      },
    ],
  },
  {
    route: "/guardsync/privacy",
    file: "guardsync/privacy/index.html",
    title: "GuardSync privacy policy - Eden Labs",
    description: "How GuardSync collects, uses and protects personal data.",
    image: `${SITE}/og-guardsync.jpg`,
    priority: "0.3",
    data: [],
  },
];

const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`postbuild: expected to find "${from}" in index.html`);
  return html.split(from).join(to);
};

const address = (page) => `${SITE}${page.route === "/" ? "/" : `${page.route}/`}`;

// The site's own font file: preload it so text draws in the right typeface first time
const fontFile = readdirSync(join(dist, "assets")).find((f) =>
  /^hanken-grotesk-latin-wght-normal.*\.woff2$/.test(f),
);
if (!fontFile) throw new Error("postbuild: the Hanken Grotesk font file was not found in dist/assets");

for (const page of pages) {
  const body = render(page.route);
  if (body.length < 500) throw new Error(`postbuild: ${page.route} rendered almost nothing`);

  let html = template;
  html = swap(html, HOME.title, page.title);
  html = swap(html, HOME.description, page.description);
  html = swap(html, `content="${SITE}/"`, `content="${address(page)}"`);
  html = swap(html, HOME.image, page.image);

  const head = [
    `<link rel="canonical" href="${address(page)}" />`,
    `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />`,
    page.preloadImage
      ? `<link rel="preload" href="${page.preloadImage}" as="image" fetchpriority="high" />`
      : "",
    page.data.length
      ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": page.data })}</script>`
      : "",
  ]
    .filter(Boolean)
    .join("\n    ");
  html = swap(html, "</head>", `  ${head}\n  </head>`);
  html = swap(html, '<div id="root"></div>', `<div id="root">${body}</div>`);

  const file = join(dist, page.file);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`postbuild: wrote ${file} (${Math.round(body.length / 1024)} KB of page content)`);
}

// Fallback for any other address: an empty shell, so the app can show its own "not found" page.
writeFileSync(join(dist, "404.html"), template);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(
      (p) =>
        `  <url>\n    <loc>${address(p)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`,
    )
    .join("\n")}\n</urlset>\n`,
);
console.log("postbuild: wrote dist/404.html and dist/sitemap.xml");

// The renderer bundle is only needed during the build
rmSync("dist-ssr", { recursive: true, force: true });
