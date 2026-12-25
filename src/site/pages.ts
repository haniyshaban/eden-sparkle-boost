/*
 * Every page on the site: its address, title, description and search data.
 * scripts/postbuild.mjs reads this list to write each page's HTML file and sitemap.xml.
 * To add a page: add it here, then add its component in src/site/registry.tsx.
 */

export const SITE = "https://edenlabs.app";

export type PageMeta = {
  route: string;
  title: string;
  description: string;
  /** Date the content last changed, for the sitemap */
  updated: string;
  priority: string;
  /** Link preview picture in public/og/, without the extension */
  og: string;
  preloadImage?: string;
  data?: object[];
  /** Page names from the top down, for search results */
  crumbs?: [string, string][];
  noindex?: boolean;
};

const TODAY = "2026-12-25";
const ORG = `${SITE}/#organization`;

export const organization = {
  "@type": "Organization",
  "@id": ORG,
  name: "Eden Labs",
  legalName: "Edengen Labs LLP",
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  email: "hello@edenlabs.app",
  telephone: "+918073953644",
  sameAs: ["https://www.linkedin.com/company/eden-labs-co/"],
};

const service = (
  route: string,
  name: string,
  serviceType: string,
  description: string,
  country: string,
  offers?: [string, string, string][],
) => ({
  "@type": "Service",
  "@id": `${SITE}${route}#service`,
  name,
  serviceType,
  description,
  url: `${SITE}${route}`,
  provider: { "@id": ORG },
  areaServed: { "@type": "Country", name: country },
  ...(offers && {
    offers: offers.map(([plan, price, priceCurrency]) => ({ "@type": "Offer", name: plan, price, priceCurrency })),
  }),
});

const tool = (route: string, name: string, description: string) => ({
  "@type": "WebApplication",
  "@id": `${SITE}${route}#app`,
  name,
  description,
  url: `${SITE}${route}`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": ORG },
});

const post = (route: string, headline: string, description: string, datePublished: string, inLanguage: string) => ({
  "@type": "BlogPosting",
  "@id": `${SITE}${route}#article`,
  headline,
  description,
  datePublished,
  dateModified: TODAY,
  url: `${SITE}${route}`,
  image: `${SITE}/og/guides.jpg`,
  author: { "@id": ORG },
  publisher: { "@id": ORG },
  inLanguage,
});

export type Guide = {
  slug: string;
  title: string;
  /** Search title, if it should differ */
  seo?: string;
  summary: string;
  topic: "DPDP" | "Bids" | "Calls";
  date: string;
  lang: string;
};

export const GUIDES: Guide[] = [
  { slug: "dpdp-compliance-checklist", title: "DPDP compliance checklist for small businesses", seo: "DPDP Compliance Checklist for Small Businesses (2027)", summary: "The 10 things to have in place before 13 May 2027, in plain language.", topic: "DPDP", date: "2026-12-15", lang: "en-IN" },
  { slug: "does-dpdp-act-apply-to-small-business", title: "Does the DPDP Act apply to my small business?", summary: "Almost certainly yes. Here is a two-minute way to be sure, and the few cases where it does not.", topic: "DPDP", date: TODAY, lang: "en-IN" },
  { slug: "dpdp-privacy-notice-what-to-include", title: "DPDP privacy notice: what it must include", summary: "The five things Rule 3 asks for, with wording you can adapt.", topic: "DPDP", date: TODAY, lang: "en-IN" },
  { slug: "dpdp-penalties-explained", title: "DPDP penalties explained", summary: "What each fine is for, how the Board decides the amount, and what lowers it.", topic: "DPDP", date: TODAY, lang: "en-IN" },
  { slug: "dpdp-vs-gdpr", title: "DPDP vs GDPR: what is different", summary: "Already meet GDPR? You are most of the way there. These are the gaps.", topic: "DPDP", date: TODAY, lang: "en-IN" },
  { slug: "do-i-need-a-consent-manager", title: "Do I need a Consent Manager under the DPDP Act?", summary: "No, most businesses do not. What they are, and what you need instead.", topic: "DPDP", date: TODAY, lang: "en-IN" },
  { slug: "rfp-compliance-matrix", title: "How to build an RFP compliance matrix", summary: "The one document that stops good bids being thrown out, step by step.", topic: "Bids", date: TODAY, lang: "en-US" },
  { slug: "cost-of-missed-calls-uk", title: "What missed calls cost a UK small business", summary: "What the surveys really say, and how to work out your own number.", topic: "Calls", date: TODAY, lang: "en-GB" },
];

export type Tool = { slug: string; name: string; line: string; description: string; seo: string };

export const TOOLS: Tool[] = [
  { slug: "dpdp-readiness-check", name: "DPDP readiness check", line: "Ten questions. See your score and what to fix first.", seo: "Free DPDP Readiness Check for Small Businesses", description: "Answer ten questions and see how ready your business is for India's DPDP Act, with a list of what to fix first. Free, no sign-up." },
  { slug: "privacy-notice-generator", name: "Privacy notice generator", line: "Tick what you collect. Get a DPDP notice to edit.", seo: "Free DPDP Privacy Notice Generator (Rule 3)", description: "Tick the data you collect and why, and get a plain-language DPDP privacy notice covering what Rule 3 asks for. Free, no sign-up." },
  { slug: "missed-call-calculator", name: "Missed call calculator", line: "Four sliders. See what unanswered calls really cost.", seo: "Missed Call Calculator for UK Small Businesses", description: "Work out what unanswered phone calls cost your business each month and each year, using your own numbers. Free, no sign-up." },
  { slug: "bid-no-bid", name: "Bid or no-bid scorecard", line: "Eight questions before you spend a week on an RFP.", seo: "Free Bid / No-Bid Scorecard for Government RFPs", description: "Score a government solicitation in two minutes and see whether it is worth bidding, with the risks that matter most. Free, no sign-up." },
  { slug: "guard-calculator", name: "Guard staffing calculator", line: "How many guards a 24/7 post really needs.", seo: "Security Guard Staffing Calculator: 24/7 Post Coverage", description: "Work out how many security guards you need to cover a post, with weekly offs, leave and absence included. Free, no sign-up." },
];

export type Industry = { slug: string; name: string; seo: string; description: string };

export const INDUSTRIES: Industry[] = [
  { slug: "clinics", name: "Clinics", seo: "DPDP Compliance for Clinics and Diagnostic Centres", description: "What the DPDP Act means for clinics: patient records, WhatsApp bookings, lab sharing and children's data. Set up in 7 working days at a fixed price." },
  { slug: "schools", name: "Schools and coaching", seo: "DPDP Compliance for Schools and Coaching Centres", description: "What the DPDP Act means for schools and coaching centres: parent consent, student records, photos and apps. Set up in 7 working days at a fixed price." },
  { slug: "online-stores", name: "Online stores", seo: "DPDP Compliance for D2C and E-commerce Brands", description: "What the DPDP Act means for online stores: checkout consent, WhatsApp marketing, couriers and pixels. Set up in 7 working days at a fixed price." },
  { slug: "saas", name: "SaaS and startups", seo: "DPDP Compliance for SaaS Startups in India", description: "What the DPDP Act means for SaaS startups: your role as processor, customer contracts, sign-up consent and logs. Set up in 7 working days at a fixed price." },
];

const home: [string, string] = ["Eden Labs", "/"];

export const pages: PageMeta[] = [
  {
    route: "/",
    title: "Eden Labs - Custom software, AI and connected systems",
    description:
      "Eden Labs builds custom software, websites and AI, and connects the systems, apps and hardware you already have into one platform made for your business.",
    updated: TODAY,
    priority: "1.0",
    og: "home",
    data: [
      organization,
      { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Eden Labs", url: `${SITE}/`, publisher: { "@id": ORG } },
    ],
  },
  {
    route: "/custom-software/",
    title: "Custom software: five problems, before and after | Eden Labs",
    description: "See what custom software changes: spreadsheets, retyped documents, tools that don't talk to each other and paper forms, drawn before and after.",
    updated: TODAY,
    priority: "0.8",
    og: "home",
    crumbs: [home, ["Custom software", "/custom-software/"]],
    data: [organization, service("/custom-software/", "Custom software development", "Custom software development", "Custom software, AI deployment, system integration and websites built around how a business works.", "India")],
  },
  {
    route: "/guardsync/",
    title: "GuardSync - Guard management app for security companies | Eden Labs",
    description:
      "GuardSync is a guard management app for security companies: face check-in, live location, patrols, payroll data and SOS alerts. ₹25 per guard a month, first 3 weeks free.",
    updated: TODAY,
    priority: "0.9",
    og: "guardsync",
    preloadImage: "/images/guardsync/hero-mockup.webp",
    crumbs: [home, ["GuardSync", "/guardsync/"]],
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
        image: `${SITE}/og/guardsync.jpg`,
        publisher: { "@id": ORG },
        offers: { "@type": "Offer", price: "25", priceCurrency: "INR", description: "Per guard, per month" },
      },
    ],
  },
  {
    route: "/dpdp/",
    title: "DPDP compliance for small businesses: 7 working days | Eden Labs",
    description:
      "Get your business ready for India's DPDP Act before 13 May 2027: privacy notice, consent banner, consent records, customer request form and breach plan. From ₹19,999.",
    updated: TODAY,
    priority: "0.9",
    og: "dpdp",
    crumbs: [home, ["DPDP kit", "/dpdp/"]],
    data: [
      organization,
      service("/dpdp/", "DPDP compliance setup for small businesses", "DPDP Act 2023 compliance implementation", "Setup of a privacy notice, consent banner, consent records, customer data request form and breach plan for small businesses in India, in 7 working days.", "India", [["Starter", "19999", "INR"], ["Growth", "49999", "INR"]]),
    ],
  },
  ...INDUSTRIES.map(
    (i): PageMeta => ({
      route: `/dpdp/${i.slug}/`,
      title: `${i.seo} | Eden Labs`,
      description: i.description,
      updated: TODAY,
      priority: "0.7",
      og: "dpdp",
      crumbs: [home, ["DPDP kit", "/dpdp/"], [i.name, `/dpdp/${i.slug}/`]],
      data: [
        organization,
        service(`/dpdp/${i.slug}/`, i.seo, "DPDP Act 2023 compliance implementation", i.description, "India", [["Starter", "19999", "INR"], ["Growth", "49999", "INR"]]),
      ],
    }),
  ),
  {
    route: "/dpdp/sample/",
    title: "Sample DPDP compliance pack: notice, consent and breach plan | Eden Labs",
    description: "See a finished DPDP pack for a made-up dental clinic: data map, privacy notice, consent form, consent record, request form and breach plan.",
    updated: TODAY,
    priority: "0.7",
    og: "dpdp",
    crumbs: [home, ["DPDP kit", "/dpdp/"], ["Sample pack", "/dpdp/sample/"]],
    data: [organization],
  },
  {
    route: "/ai-receptionist/",
    title: "AI receptionist for UK small businesses | Eden Labs",
    description:
      "An AI receptionist that answers your business phone day and night, handles common questions and texts you a summary. Ring yours before you pay. From £249 a month.",
    updated: TODAY,
    priority: "0.9",
    og: "receptionist",
    crumbs: [home, ["AI receptionist", "/ai-receptionist/"]],
    data: [
      organization,
      service("/ai-receptionist/", "AI receptionist", "AI phone answering service", "An AI receptionist for UK local businesses that answers calls, books appointments, answers common questions and sends call summaries.", "United Kingdom", [["Starter, monthly", "249", "GBP"], ["Pro, monthly", "399", "GBP"]]),
    ],
  },
  {
    route: "/proposal-writing/",
    title: "Government proposal writing for small businesses | Eden Labs",
    description:
      "Compliant, evaluator-ready responses to federal, state and local RFPs. Bid reviews at $350, full proposals from $3,500, with a sample to look at first.",
    updated: TODAY,
    priority: "0.9",
    og: "proposals",
    crumbs: [home, ["Proposal writing", "/proposal-writing/"]],
    data: [
      organization,
      service("/proposal-writing/", "Government proposal writing", "RFP and bid response writing", "Bid reviews, compliance matrices and full proposal writing for small businesses bidding on federal, state and local government contracts.", "United States", [["Bid review", "350", "USD"]]),
    ],
  },
  {
    route: "/proposal-writing/sample-review/",
    title: "Sample RFP bid review: go or no-go, scoring and matrix | Eden Labs",
    description: "See what a $350 bid review contains: a clear go or no-go, estimated scoring, the compliance matrix, questions for the buyer and risks to price in.",
    updated: TODAY,
    priority: "0.7",
    og: "proposals",
    crumbs: [home, ["Proposal writing", "/proposal-writing/"], ["Sample review", "/proposal-writing/sample-review/"]],
    data: [organization],
  },
  {
    route: "/gsa-consulting/",
    title: "GSA Schedule Consulting: MAS Offer Support | Eden Labs",
    description:
      "We prepare and submit your GSA Multiple Award Schedule (MAS) offer with you: eligibility, SAM.gov and eOffer setup, narratives, pricing and submission.",
    updated: TODAY,
    priority: "0.8",
    og: "gsa",
    data: [
      organization,
      service("/gsa-consulting/", "GSA Schedule application support", "GSA Multiple Award Schedule offer preparation", "Help preparing and submitting a GSA Multiple Award Schedule offer: eligibility check, SIN selection, registrations, narratives, pricing files and eOffer submission.", "United States"),
    ],
  },
  {
    route: "/tools/",
    title: "Free business tools: DPDP, bids, calls and guard staffing | Eden Labs",
    description: "Five free tools that run in your browser: DPDP readiness check, privacy notice generator, missed call calculator, bid scorecard and guard staffing calculator.",
    updated: TODAY,
    priority: "0.8",
    og: "tools",
    crumbs: [home, ["Free tools", "/tools/"]],
    data: [organization],
  },
  ...TOOLS.map(
    (t): PageMeta => ({
      route: `/tools/${t.slug}/`,
      title: `${t.seo} | Eden Labs`,
      description: t.description,
      updated: TODAY,
      priority: "0.8",
      og: "tools",
      crumbs: [home, ["Free tools", "/tools/"], [t.name, `/tools/${t.slug}/`]],
      data: [organization, tool(`/tools/${t.slug}/`, t.name, t.description)],
    }),
  ),
  {
    route: "/blog/",
    title: "Plain-language guides: DPDP, government bids and phones | Eden Labs",
    description: "Short, checked guides for small businesses on India's DPDP Act, winning government bids and handling customer calls.",
    updated: TODAY,
    priority: "0.7",
    og: "guides",
    crumbs: [home, ["Guides", "/blog/"]],
    data: [organization],
  },
  ...GUIDES.map(
    (g): PageMeta => ({
      route: `/blog/${g.slug}/`,
      title: `${g.seo ?? g.title} | Eden Labs`,
      description: g.summary,
      updated: TODAY,
      priority: "0.7",
      og: "guides",
      crumbs: [home, ["Guides", "/blog/"], [g.title, `/blog/${g.slug}/`]],
      data: [organization, post(`/blog/${g.slug}/`, g.title, g.summary, g.date, g.lang)],
    }),
  ),
  {
    route: "/start/",
    title: "Start an order or a project | Eden Labs",
    description: "Pick a product or describe your project. No sales call: we reply by email within one working day.",
    updated: TODAY,
    priority: "0.6",
    og: "home",
    crumbs: [home, ["Start", "/start/"]],
    data: [organization],
  },
  {
    route: "/contact/",
    title: "Contact and company details | Eden Labs",
    description: "How to reach Eden Labs, how we work and our company details. Eden Labs is the trading name of Edengen Labs LLP.",
    updated: TODAY,
    priority: "0.5",
    og: "home",
    crumbs: [home, ["Contact", "/contact/"]],
    data: [organization],
  },
  { route: "/privacy/", title: "Privacy notice | Eden Labs", description: "What personal data the Eden Labs website and services collect, why, and how to have it corrected or deleted.", updated: TODAY, priority: "0.3", og: "home" },
  { route: "/terms/", title: "Terms of service | Eden Labs", description: "The terms that apply when you order from Eden Labs.", updated: TODAY, priority: "0.3", og: "home" },
  { route: "/refunds/", title: "Cancellation and refunds | Eden Labs", description: "How to cancel an Eden Labs order and when you get your money back.", updated: TODAY, priority: "0.3", og: "home" },
  { route: "/guardsync/privacy/", title: "GuardSync privacy policy | Eden Labs", description: "How GuardSync collects, uses and protects personal data.", updated: TODAY, priority: "0.3", og: "guardsync" },
];

/** Same address with or without the final slash */
export const normalise = (path: string) => (path.endsWith("/") ? path : `${path}/`);

export const findPage = (path: string) => pages.find((p) => p.route === normalise(path));
