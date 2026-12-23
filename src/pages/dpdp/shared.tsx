import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { OfferPage, type OfferContent } from "@/components/OfferPage";
import { ConsentDemo, type Purpose } from "@/components/demos/ConsentDemo";
import { INDUSTRIES } from "@/site/pages";

const DEADLINE = new Date("2027-05-13T00:00:00+05:30").getTime();

/** Worked out in the browser, so the pre-built page never shows a stale number */
const Countdown = () => {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(Math.ceil((DEADLINE - Date.now()) / 86400000)), []);
  const over = days !== null && days <= 0;
  return (
    <section className="bg-deep text-on-deep">
      <div className="page grid gap-x-14 gap-y-5 py-14 md:grid-cols-[auto_1fr] md:items-center md:py-20">
        <p className="text-[clamp(5rem,16vw,11rem)] font-light leading-[0.85] tracking-[-0.06em] text-signal">{over ? "Live" : days ?? "2027"}</p>
        <div>
          <p className="heading-md max-w-xl font-light">
            {over ? "The main duties apply now." : days === null ? "The main duties apply from 13 May 2027." : "days until the main duties apply, on 13 May 2027."}
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-on-deep/70">
            Notice, consent, security, breach reporting and customer rights. Penalties go up to ₹250 crore.{" "}
            <Link to="/blog/dpdp-penalties-explained/" className="text-link">
              How penalties work
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

const base: OfferContent = {
  title: "DPDP-ready in 7 days.",
  intro:
    "India's data protection law applies to almost every business that holds a customer's name and number. We set up everything a small business needs, at a fixed price.",
  primaryCta: "From ₹19,999",
  secondary: { label: "What you get", href: "#features" },
  demo: <ConsentDemo />,
  extra: <Countdown />,
  audience: {
    title: "Hold names, phone numbers or emails? This law covers you.",
    items: ["Clinics and labs", "schools and coaching centres", "D2C brands", "startups", "hotels, gyms and salons", "estate agents", "agencies"],
    links: INDUSTRIES.map((i) => ({ name: `DPDP for ${i.name === "SaaS and startups" ? i.name : i.name.toLowerCase()}`, to: `/dpdp/${i.slug}/` })),
  },
  features: {
    title: "What we set up for you",
    items: [
      { title: "Data audit", desc: "What your website, app, forms and WhatsApp collect, and where it goes." },
      { title: "Privacy notice", desc: "In plain language: what you collect and why." },
      { title: "Consent forms", desc: "Clear consent on your site and sign-ups, as easy to withdraw as to give." },
      { title: "Consent records", desc: "A timestamped log of who agreed to what." },
      { title: "Request form", desc: "For customers to see, correct or delete their data." },
      { title: "Breach plan", desc: "What to do if data leaks, plus one page for your staff." },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      { title: "Choose a plan", desc: "Order online. It takes two minutes." },
      { title: "Tell us about your data", desc: "One short form: your site, your forms, your apps." },
      { title: "Approve each piece", desc: "We set it up in 7 working days and email you as we go." },
      { title: "Stay compliant", desc: "With the care plan, your records keep running and we update you when rules change." },
    ],
  },
  pricing: {
    title: "Simple, fixed pricing",
    intro: "One-time setup, then an optional care plan.",
    plans: [
      { offer: "dpdp-starter", tagline: "For a website with a few forms", desc: "Data audit, privacy notice, consent banner, consent records, request form and breach plan for one website.", cta: "Order Starter" },
      { offer: "dpdp-growth", tagline: "For a website plus an app or CRM", desc: "Everything in Starter, plus app and CRM data, a vendor contract checklist and a staff training session.", cta: "Order Growth", featured: true },
      { offer: "dpdp-care", tagline: "Keep it running after setup", desc: "Hosted consent records, customer request inbox, rule-change updates and a yearly review.", cta: "Add the care plan" },
    ],
  },
  faqs: [
    {
      q: "Does the DPDP Act apply to my small business?",
      a: (
        <>
          In most cases, yes. It covers businesses that hold personal data of people in India in digital form, whatever
          their size.{" "}
          <Link to="/blog/does-dpdp-act-apply-to-small-business/" className="text-link text-ink">
            Check in two minutes
          </Link>
          .
        </>
      ),
    },
    { q: "What changes on 13 May 2027?", a: "The main duties start: notice, consent, security safeguards, breach reporting and customer rights. The government has proposed an earlier date before, so we would not leave it to the last month." },
    {
      q: "Do I need a Consent Manager?",
      a: (
        <>
          No. They are optional registered companies. Most businesses only need their own consent setup, which we build.{" "}
          <Link to="/blog/do-i-need-a-consent-manager/" className="text-link text-ink">
            More on this
          </Link>
          .
        </>
      ),
    },
    { q: "How long does setup take?", a: "Seven working days from when you complete the onboarding form." },
  ],
  tool: { text: "How ready are you today? Ten questions, no sign-up.", label: "Check your readiness", to: "/tools/dpdp-readiness-check/" },
  closing: "Get it done before May.",
  footnote: "Eden Labs provides implementation support, not legal advice.",
};

export const DpdpPage = () => <OfferPage content={base} />;

export type IndustryContent = {
  title: string;
  intro: string;
  /** The places personal data hides in this kind of business, and what to do about each */
  spots: { where: string; fix: string }[];
  spotsTitle: string;
  watch: { title: string; body: ReactNode };
  faqs: { q: string; a: ReactNode }[];
  closing: string;
  /** The two tick boxes in the demo */
  consent: [Purpose, Purpose];
};

/** The DPDP offer, told for one industry */
export const IndustryPage = ({ c }: { c: IndustryContent }) => (
  <OfferPage
    content={{
      ...base,
      title: c.title,
      intro: c.intro,
      demo: <ConsentDemo purposes={c.consent} />,
      audience: undefined,
      extra: (
        <>
          <section className="page py-16 md:py-24">
            <h2 className="heading-lg max-w-2xl">{c.spotsTitle}</h2>
            <ul className="mt-10 border-b border-ink/20">
              {c.spots.map((s) => (
                <li key={s.where} className="grid gap-x-10 gap-y-1 border-t border-ink/20 py-5 md:grid-cols-[2fr_3fr]">
                  <p className="text-xl font-medium leading-snug tracking-tight">{s.where}</p>
                  <p className="leading-snug text-graphite">{s.fix}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="bg-mint/45">
            <div className="page grid gap-x-14 gap-y-5 py-14 md:py-20 lg:grid-cols-2">
              <h2 className="heading-lg">{c.watch.title}</h2>
              <div className="space-y-4 text-lg leading-relaxed">{c.watch.body}</div>
            </div>
          </section>
        </>
      ),
      faqs: [...c.faqs, base.faqs[3]],
      closing: c.closing,
    }}
  />
);
