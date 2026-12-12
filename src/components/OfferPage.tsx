import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { EdenMark } from "@/components/EdenMark";
import { Footer } from "@/components/Footer";
import { CALENDAR_LINK, EMAIL } from "@/lib/site";

/*
 * Shared layout for the self-serve offer pages (DPDP kit, proposal writing, AI receptionist).
 * Customers sign up and pay online; there is no sales call. A call is offered only to existing
 * customers who need to escalate something (see the FAQ answer added at the end of each page).
 */

export type Plan = {
  name: string;
  tagline: string;
  price: string;
  unit: string;
  pricePrefix?: string;
  desc: string;
  cta?: { label: string; href: string };
  featured?: boolean;
};

export type OfferContent = {
  kicker: string;
  title: string;
  intro: string;
  primaryCta: string;
  secondary: { label: string; href: string };
  heroCard: ReactNode;
  audience?: { title: string; intro: string; items: string[] };
  features: { id: string; title: string; items: { title: string; desc: string }[] };
  steps: { title: string; items: { title: string; desc: string }[] };
  pricing: { title: string; intro: string; plans: Plan[]; note?: ReactNode };
  faqs: { q: string; a: ReactNode }[];
  closing: { title: string; text: string; cta: string };
  footnote?: string;
};

/** Opens the customer's email app with a subject line, until online checkout links are added */
export const mailto = (subject: string, body?: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

const ESCALATION_FAQ = {
  q: "Do I need to get on a call?",
  a: (
    <>
      No. Sign-up, payment, onboarding and delivery all happen online, and we email you updates as we
      work. If something needs escalating, existing customers can{" "}
      <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="text-link text-ink">
        book a call with our founder
      </a>
      .
    </>
  ),
};

const OfferHeader = () => (
  <header className="border-b border-line bg-paper">
    <div className="page flex h-16 items-center justify-between gap-4 md:h-20">
      <Link to="/" className="flex items-center gap-2.5" aria-label="Eden Labs home">
        <EdenMark className="h-9 w-9 text-sage" />
        <span className="text-[17px] font-medium tracking-tight text-ink">Eden Labs</span>
      </Link>
      <nav className="flex items-center gap-7 text-[15px] text-graphite">
        <a href="#how" className="hidden transition-colors hover:text-ink sm:inline">
          How it works
        </a>
        <a href="#pricing" className="hidden transition-colors hover:text-ink sm:inline">
          Pricing
        </a>
        <a href="#faq" className="hidden transition-colors hover:text-ink md:inline">
          FAQ
        </a>
        <a href="#pricing" className="btn-ink btn-sm">
          Get started
        </a>
      </nav>
    </div>
  </header>
);

const Intro = ({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) => (
  <div className="max-w-2xl">
    {kicker && <p className="text-[15px] text-sage">{kicker}</p>}
    <h2 className="heading-lg mt-3 text-ink">{title}</h2>
    {children && <p className="mt-5 leading-relaxed text-graphite">{children}</p>}
  </div>
);

export const OfferPage = ({ content: c }: { content: OfferContent }) => {
  const faqs = [...c.faqs, ESCALATION_FAQ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <OfferHeader />
      <main>
        {/* Hero */}
        <section className="page grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div>
            <p className="text-[15px] text-sage">{c.kicker}</p>
            <h1 className="heading-xl mt-4 text-ink">{c.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">{c.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#pricing" className="btn-ink">
                {c.primaryCta}
              </a>
              <a href={c.secondary.href} className="btn-outline">
                {c.secondary.label}
              </a>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-ink p-8 text-paper md:p-10">{c.heroCard}</div>
        </section>

        {/* Who it's for */}
        {c.audience && (
          <section className="bg-tint">
            <div className="page py-16 md:py-24">
              <Intro title={c.audience.title}>{c.audience.intro}</Intro>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {c.audience.items.map((item) => (
                  <li key={item} className="rounded-2xl bg-surface px-6 py-5 font-medium text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* What you get */}
        <section id={c.features.id} className="page py-16 md:py-24">
          <Intro title={c.features.title} />
          <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {c.features.items.map((f) => (
              <div key={f.title} className="border-t border-line pt-5">
                <h3 className="text-lg font-medium text-ink">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-tint">
          <div className="page py-16 md:py-24">
            <Intro title={c.steps.title} />
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.steps.items.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-surface p-7">
                  <p className="text-3xl font-light text-sage">{i + 1}</p>
                  <h3 className="mt-3 text-lg font-medium text-ink">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-graphite">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="page scroll-mt-6 py-16 md:py-24">
          <Intro title={c.pricing.title}>{c.pricing.intro}</Intro>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {c.pricing.plans.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-[1.75rem] bg-surface p-8 ${
                  p.featured ? "border-2 border-sage" : "border border-line"
                }`}
              >
                <h3 className="text-xl font-medium text-ink">{p.name}</h3>
                <p className="mt-1 text-graphite">{p.tagline}</p>
                <p className="mt-6 text-graphite">
                  {p.pricePrefix && <span>{p.pricePrefix} </span>}
                  <span className="text-4xl font-light tracking-tight text-ink">{p.price}</span>{" "}
                  <span>{p.unit}</span>
                </p>
                <p className="mb-8 mt-5 leading-relaxed text-graphite">{p.desc}</p>
                {p.cta && (
                  <a href={p.cta.href} className={`${p.featured ? "btn-ink" : "btn-outline"} mt-auto w-full`}>
                    {p.cta.label}
                  </a>
                )}
              </div>
            ))}
          </div>
          {c.pricing.note && <p className="mt-6 text-[15px] text-graphite">{c.pricing.note}</p>}
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-tint">
          <div className="page max-w-3xl py-16 md:py-24">
            <Intro title="Questions" />
            <div className="mt-10 divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-ink">
                    {f.q}
                    <span aria-hidden="true" className="text-2xl font-light text-sage transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-graphite">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="page py-16 md:py-24">
          <div className="rounded-[1.75rem] bg-ink px-8 py-14 text-center text-paper md:px-16">
            <h2 className="heading-lg">{c.closing.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-paper/70">{c.closing.text}</p>
            <a href="#pricing" className="btn-paper mt-8">
              {c.closing.cta}
            </a>
            <p className="mt-6 text-sm text-paper/70">
              Questions before you start? Email{" "}
              <a href={`mailto:${EMAIL}`} className="text-link text-paper">
                {EMAIL}
              </a>
            </p>
          </div>
          {c.footnote && <p className="mt-6 text-center text-sm text-graphite">{c.footnote}</p>}
        </section>
      </main>
      <Footer />
    </div>
  );
};
