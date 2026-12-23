import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { OfferPage, Steps, type OfferContent } from "@/components/OfferPage";
import { PlanTable } from "@/components/PlanTable";
import { ConsentDemo } from "@/components/demos/ConsentDemo";
import { PackFan } from "@/components/samples/Sheet";
import { CARE_PLAN, OFFERS, orderLink } from "@/lib/offers";
import { useDaysLeft } from "@/lib/useDaysLeft";
import { INDUSTRIES } from "@/site/pages";

const Countdown = () => {
  const days = useDaysLeft();
  return (
    <section className="bg-deep text-on-deep">
      <div className="page grid gap-x-14 gap-y-5 py-14 md:grid-cols-[auto_1fr] md:items-center md:py-20">
        <p className="text-[clamp(5rem,16vw,11rem)] font-light leading-[0.85] tracking-[-0.06em] text-signal">{days === 0 ? "Live" : (days ?? "2027")}</p>
        <div>
          <p className="heading-md max-w-xl font-light">
            {days === 0 ? "The main duties apply now." : days === null ? "The main duties apply from 13 May 2027." : "days until the main duties apply, on 13 May 2027."}
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-on-deep/70">
            Notice, consent, security, breach reporting and customer rights. Fines go up to ₹250 crore.{" "}
            <Link to="/blog/dpdp-penalties-explained/" className="text-link">
              How they work
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

const Pack = () => (
  <section className="bg-tint">
    <div className="page py-16 md:py-24">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="heading-lg max-w-xl">Six documents, made for your business.</h2>
        <Link to="/dpdp/sample/" className="btn-ink self-start md:self-auto">
          Read a finished pack
        </Link>
      </div>
      <div className="mt-10 md:mt-14">
        <PackFan />
      </div>
    </div>
  </section>
);

const Prices = () => (
  <>
    <h2 className="heading-lg max-w-2xl">What is in, and what isn't.</h2>
    <PlanTable
      plans={["dpdp-starter", "dpdp-growth"]}
      cta={["Order Starter", "Order Growth"]}
      rows={[
        { what: "Data map", detail: "Website, forms and WhatsApp", first: true, second: true },
        { what: "Privacy notice", first: true, second: true },
        { what: "Consent banner and forms", detail: "For one website", first: true, second: true },
        { what: "Consent records", first: true, second: true },
        { what: "Customer request form", first: true, second: true },
        { what: "Breach plan", detail: "With one page for your staff", first: true, second: true },
        { what: "Your app and CRM data", first: false, second: true },
        { what: "Vendor contract checklist", first: false, second: true },
        { what: "Staff training session", first: false, second: true },
      ]}
      notIncluded={{ title: "Not in either plan, so plan for it", items: ["Logins, encryption, backups and activity logs", "Getting vendors to sign new contract terms", "Legal advice. For sensitive data, have a lawyer read the pack"] }}
    >
      <p className="font-medium">Care plan, {CARE_PLAN.price} {CARE_PLAN.unit}</p>
      <p className="mt-2 text-graphite">
        Optional. We host your consent records and request inbox, update your documents when the rules change, and review
        everything once a year. Without it, you keep the records yourself in the files we hand over.
      </p>
    </PlanTable>
  </>
);

const START = "The 7 working days start when we have your answers to the onboarding form. You see the invoice before anything is charged.";

const shared = {
  footnote: "Eden Labs provides implementation support, not legal advice.",
  tool: { text: "How ready are you today? Ten questions, no sign-up.", label: "Check your readiness", to: "/tools/dpdp-readiness-check/" },
};

const base: OfferContent = {
  ...shared,
  title: "DPDP-ready in 7 working days.",
  intro: "India's data protection law covers almost every business that holds a customer's name and number. We write the documents and set up the forms it asks for, at a fixed price.",
  primaryCta: "From ₹19,999",
  secondary: { label: "See a finished pack", to: "/dpdp/sample/" },
  demo: <ConsentDemo />,
  sections: (
    <>
      <Countdown />
      <Pack />
    </>
  ),
  pricing: <Prices />,
  after: (
    <>
      <Steps
        title="From order to done"
        note={START}
        items={[
          { title: "Choose a plan", desc: "Two minutes. We reply with your invoice." },
          { title: "Tell us about your data", desc: "One form: your site, your forms, your apps." },
          { title: "Approve each piece", desc: "We send it as it is ready. You ask for changes." },
          { title: "Put it to work", desc: "Your site, forms and staff page are live." },
        ]}
      />
      <section className="page py-16 md:py-24">
        <h2 className="heading-lg max-w-2xl">What it means for your kind of business</h2>
        <ul className="mt-8 border-b border-ink/20 md:grid md:grid-cols-2 md:gap-x-14">
          {INDUSTRIES.map((i) => (
            <li key={i.slug} className="border-t border-ink/20">
              <Link to={`/dpdp/${i.slug}/`} className="block py-5 text-[1.5rem] font-light leading-tight tracking-tight hover:underline hover:decoration-1 hover:underline-offset-4 md:text-[2rem]">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  ),
  faqs: [
    {
      q: "Does the DPDP Act apply to my small business?",
      a: (
        <>
          In most cases, yes. It covers businesses that hold personal data of people in India in digital form, whatever their size.{" "}
          <Link to="/blog/does-dpdp-act-apply-to-small-business/" className="text-link text-ink">
            Check in two minutes
          </Link>
          .
        </>
      ),
    },
    { q: "What changes on 13 May 2027?", a: "The main duties start: notice, consent, security safeguards, breach reporting and customer rights." },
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
    { q: "Does this make me fully compliant?", a: "It covers the documents, forms and records. Security, such as logins and backups, stays with you, and the largest fine is for getting that wrong. We tell you what to fix as part of the data map." },
    { q: "Do you need access to my patients' or customers' data?", a: "No. We need to know what you collect and where it goes, not the data itself." },
  ],
  closing: { title: "Get it done before May.", label: "Choose a plan", to: "#pricing" },
};

export const DpdpPage = () => <OfferPage content={base} />;

type Where = "Starter" | "Growth" | "Your side";
export type IndustryContent = {
  title: string;
  intro: string;
  /** A picture of the law at work in this kind of business */
  picture: ReactNode;
  spotsTitle: string;
  spots: { where: string; fix: string; plan: Where }[];
  watch: { title: string; body: ReactNode };
  faqs: { q: string; a: ReactNode }[];
  closing: string;
};

/** The DPDP offer, told for one industry. Prices are short here and link to the full table. */
export const IndustryPage = ({ c }: { c: IndustryContent }) => (
  <OfferPage
    content={{
      ...shared,
      title: c.title,
      intro: c.intro,
      primaryCta: "From ₹19,999",
      secondary: { label: "See a finished pack", to: "/dpdp/sample/" },
      demo: c.picture,
      sections: (
        <>
          <section className="page pb-16 md:pb-24">
            <h2 className="heading-lg max-w-2xl">{c.spotsTitle}</h2>
            <ul className="mt-9 border-b border-ink/20">
              {c.spots.map((s) => (
                <li key={s.where} className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-5 md:grid-cols-[2fr_3fr_6.5rem]">
                  <p className="text-xl font-medium leading-snug tracking-tight">{s.where}</p>
                  <p className="leading-snug text-graphite">{s.fix}</p>
                  <p className={`text-[15px] md:text-right ${s.plan === "Your side" ? "text-graphite" : "font-medium text-sage"}`}>{s.plan === "Your side" ? s.plan : `In ${s.plan}`}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] text-graphite">"Your side" means we tell you what is needed, and you or your software provider do it. Growth includes everything in Starter.</p>
          </section>
          <section className="bg-deep text-on-deep">
            <div className="page grid gap-x-14 gap-y-5 py-14 md:py-20 lg:grid-cols-2">
              <h2 className="heading-lg">{c.watch.title}</h2>
              <div className="space-y-4 text-lg leading-relaxed text-on-deep/85">{c.watch.body}</div>
            </div>
          </section>
        </>
      ),
      pricing: (
        <>
          <h2 className="heading-lg max-w-2xl">Two fixed prices.</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {(
              [
                ["dpdp-starter", "Everything marked Starter above, for one website and your forms.", "Order Starter"],
                ["dpdp-growth", "Adds your app and CRM, vendor contracts and staff training.", "Order Growth"],
              ] as const
            ).map(([key, line, cta], i) => (
              <div key={key} className={`flex flex-col rounded-[2rem] p-7 sm:p-9 ${i ? "bg-tint" : "bg-surface"}`}>
                <h3 className="text-xl font-medium">{OFFERS[key].plan}</h3>
                <p className="mt-3 text-[2.6rem] font-light leading-none tracking-[-0.045em]">{OFFERS[key].price}</p>
                <p className="mt-2 text-graphite">{OFFERS[key].unit}</p>
                <p className="mb-7 mt-4 leading-snug">{line}</p>
                <Link to={orderLink(key)} className="btn-ink mt-auto">
                  {cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-graphite">
            {START}{" "}
            <Link to="/dpdp/#pricing" className="text-link text-ink">
              Compare the plans line by line
            </Link>
          </p>
        </>
      ),
      faqs: c.faqs,
      closing: { title: c.closing, label: "Choose a plan", to: "#pricing" },
    }}
  />
);

/* ───────────── small pieces used to draw the industry pictures ───────────── */

export const Phone = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="mx-auto w-full max-w-[21rem] rounded-[2.2rem] bg-ink p-2.5" role="img" aria-label={name}>
    <div className="overflow-hidden rounded-[1.7rem] bg-paper text-[15px] leading-snug text-ink">{children}</div>
  </div>
);

export const Tickbox = ({ children, on = false }: { children: ReactNode; on?: boolean }) => (
  <p className="flex items-start gap-3">
    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] ${on ? "border-sage bg-sage text-paper" : "border-ink/60 bg-surface"}`}>
      {on && (
        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
          <path d="M2 6.5 L5 9 L10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
    <span>{children}</span>
  </p>
);
