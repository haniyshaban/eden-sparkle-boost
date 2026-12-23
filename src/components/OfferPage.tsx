import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OFFERS, orderLink, type OfferKey } from "@/lib/offers";
import { CALENDAR_LINK, EMAIL } from "@/lib/site";

/*
 * Shared layout for the self-serve offer pages (DPDP kit and its industry pages, proposal writing,
 * AI receptionist). Customers order online; a call is offered only to existing customers who need
 * to escalate something (see the answer added at the end of every FAQ).
 */

export type Plan = { offer: OfferKey; tagline: string; desc: string; cta: string; featured?: boolean };

export type OfferContent = {
  title: string;
  intro: string;
  primaryCta: string;
  secondary: { label: string; href: string };
  /** The live demo beside the headline */
  demo: ReactNode;
  demoClass?: string;
  /** One strong fact, set large, with its source */
  fact?: { figure: string; text: string; source: ReactNode };
  audience?: { title: string; items: string[]; links?: { name: string; to: string }[] };
  extra?: ReactNode;
  features: { title: string; items: { title: string; desc: string }[] };
  steps: { title: string; items: { title: string; desc: string }[] };
  pricing: { title: string; intro: string; plans: Plan[]; note?: ReactNode };
  faqs: { q: string; a: ReactNode }[];
  tool: { text: string; label: string; to: string };
  closing: string;
  footnote?: string;
};

const ESCALATION = {
  q: "Do I need to get on a call?",
  a: (
    <>
      No. Ordering, onboarding and delivery all happen online, and we email you updates as we work. If something needs
      escalating, existing customers can{" "}
      <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="text-link text-ink">
        book a call with our founder
      </a>
      .
    </>
  ),
};

export const OfferPage = ({ content: c }: { content: OfferContent }) => (
  <div className="min-h-screen">
    <Header cta={{ label: "See prices", to: "#pricing" }} />
    <main id="main">
      {/* Headline and demo */}
      <section className="page grid items-center gap-x-14 gap-y-12 pb-16 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="heading-xl">{c.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" className="btn-ink">
              {c.primaryCta}
            </a>
            <a href={c.secondary.href} className="btn-outline">
              {c.secondary.label}
            </a>
          </div>
        </div>
        <div className={`rounded-[2rem] p-6 sm:p-8 ${c.demoClass ?? "bg-tint"}`}>{c.demo}</div>
      </section>

      {/* One fact */}
      {c.fact && (
        <section className="bg-deep text-on-deep">
          <div className="page grid gap-x-14 gap-y-5 py-14 md:grid-cols-[auto_1fr] md:items-center md:py-20">
            <p className="text-[clamp(5rem,16vw,11rem)] font-light leading-[0.85] tracking-[-0.06em] text-signal">{c.fact.figure}</p>
            <div>
              <p className="heading-md max-w-xl font-light">{c.fact.text}</p>
              <p className="mt-4 text-[15px] text-on-deep/70">{c.fact.source}</p>
            </div>
          </div>
        </section>
      )}

      {c.extra}

      {/* What you get */}
      <section id="features" className="page py-16 md:py-24">
        <h2 className="heading-lg max-w-2xl">{c.features.title}</h2>
        <dl className="mt-10 grid gap-x-14 md:grid-cols-2">
          {c.features.items.map((f) => (
            <div key={f.title} className="grid gap-x-6 gap-y-1 border-t border-ink/20 py-5 sm:grid-cols-[11rem_1fr]">
              <dt className="text-lg font-medium leading-snug">{f.title}</dt>
              <dd className="leading-snug text-graphite">{f.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works */}
      <section id="how" className="bg-tint">
        <div className="page py-16 md:py-24">
          <h2 className="heading-lg max-w-2xl">{c.steps.title}</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="flex gap-5 lg:block">
                <span className="text-5xl font-light leading-none tracking-tighter text-sage md:text-6xl" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug lg:mt-5">{s.title}</h3>
                  <p className="mt-1.5 leading-snug text-graphite">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for */}
      {c.audience && (
        <section className="page pt-16 md:pt-24">
          <h2 className="heading-lg max-w-2xl">{c.audience.title}</h2>
          <p className="mt-7 max-w-4xl text-[clamp(1.4rem,2.6vw,2.1rem)] font-light leading-snug tracking-tight text-graphite">
            {c.audience.items.join(", ")}.
          </p>
          {c.audience.links && (
            <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              {c.audience.links.map((l) => (
                <Link key={l.to} to={l.to} className="text-link">
                  {l.name}
                </Link>
              ))}
            </p>
          )}
        </section>
      )}

      {/* Prices */}
      <section id="pricing" className="page py-16 md:py-24">
        <h2 className="heading-lg max-w-2xl">{c.pricing.title}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-graphite">{c.pricing.intro}</p>
        <div className={`mt-10 grid gap-y-4 md:mt-14 md:gap-0 ${c.pricing.plans.length === 2 ? "md:max-w-4xl md:grid-cols-2" : "md:grid-cols-3"}`}>
          {c.pricing.plans.map((p) => {
            const offer = OFFERS[p.offer];
            return (
              <div
                key={p.offer}
                className={`flex flex-col p-7 lg:p-9 ${
                  p.featured ? "rounded-[2rem] bg-deep text-on-deep md:-my-4 md:py-11 lg:py-14" : "rounded-[2rem] bg-surface md:my-0"
                }`}
              >
                <h3 className="text-xl font-medium">{offer.plan}</h3>
                <p className={p.featured ? "text-on-deep/75" : "text-graphite"}>{p.tagline}</p>
                <p className="mt-6 text-[2.6rem] font-light leading-none tracking-[-0.04em]">{offer.price}</p>
                <p className={`mt-2 ${p.featured ? "text-on-deep/75" : "text-graphite"}`}>{offer.unit}</p>
                <p className={`mb-8 mt-5 leading-snug ${p.featured ? "text-on-deep/85" : "text-graphite"}`}>{p.desc}</p>
                <Link to={orderLink(p.offer)} className={`${p.featured ? "btn-signal" : "btn-ink"} mt-auto w-full`}>
                  {p.cta}
                </Link>
              </div>
            );
          })}
        </div>
        {c.pricing.note && <p className="mt-10 max-w-2xl text-graphite">{c.pricing.note}</p>}
      </section>

      {/* Free tool */}
      <section className="bg-signal text-signal-ink">
        <div className="page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <p className="heading-md max-w-2xl">{c.tool.text}</p>
          <Link to={c.tool.to} className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-full bg-signal-ink px-6 text-[15px] font-medium text-signal transition-opacity hover:opacity-85 md:self-auto">
            {c.tool.label}
          </Link>
        </div>
      </section>

      {/* Questions */}
      <section id="faq" className="page grid gap-x-14 gap-y-8 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
        <h2 className="heading-lg">Questions</h2>
        <Faq items={[...c.faqs, ESCALATION]} />
      </section>

      {/* Close */}
      <section className="bg-deep text-on-deep">
        <div className="page py-20 md:py-28">
          <h2 className="heading-xl max-w-3xl">{c.closing}</h2>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#pricing" className="btn-signal">
              Choose a plan
            </a>
            <a href={`mailto:${EMAIL}`} className="text-link">
              {EMAIL}
            </a>
          </div>
          {c.footnote && <p className="mt-10 text-sm text-on-deep/70">{c.footnote}</p>}
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
