import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CALENDAR_LINK, EMAIL } from "@/lib/site";

/*
 * The frame shared by the pages that sell something: headline with a live demo, the page's own
 * sections, prices, a free tool, questions and a close. Everything in the middle is the page's own.
 */

export type OfferContent = {
  title: string;
  intro: string;
  primaryCta: string;
  secondary: { label: string; to: string };
  demo: ReactNode;
  demoClass?: string;
  /** Sections between the headline and the prices */
  sections?: ReactNode;
  pricing: ReactNode;
  after?: ReactNode;
  faqs: { q: string; a: ReactNode }[];
  tool: { text: string; label: string; to: string };
  closing: { title: string; label: string; to: string };
  footnote?: string;
};

const CALLS = {
  q: "Do I need to get on a call?",
  a: (
    <>
      No. It all runs by email, with updates as we work. Existing customers can{" "}
      <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="text-link text-ink">
        book a call
      </a>{" "}
      if something needs escalating.
    </>
  ),
};

const Go = ({ to, className, children }: { to: string; className: string; children: ReactNode }) =>
  to.startsWith("#") ? (
    <a href={to} className={className}>
      {children}
    </a>
  ) : (
    <Link to={to} className={className}>
      {children}
    </Link>
  );

export const Steps = ({ title, items, note }: { title: string; items: { title: string; desc: string }[]; note?: string }) => (
  <section id="how" className="bg-tint">
    <div className="page py-16 md:py-24">
      <h2 className="heading-lg max-w-2xl">{title}</h2>
      <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => (
          <li key={s.title} className="flex gap-5 lg:block">
            <span className="text-5xl font-light leading-none tracking-tighter text-sage md:text-6xl" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-medium leading-snug lg:mt-5">{s.title}</h3>
              <p className="mt-1 leading-snug text-graphite">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      {note && <p className="mt-9 max-w-2xl border-t border-ink/20 pt-5 leading-snug">{note}</p>}
    </div>
  </section>
);

export const OfferPage = ({ content: c }: { content: OfferContent }) => (
  <div className="min-h-screen">
    <Header cta={{ label: "See prices", to: "#pricing" }} />
    <main id="main">
      <section className="page grid grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-12 pb-16 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="heading-xl">{c.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" className="btn-ink">
              {c.primaryCta}
            </a>
            <Go to={c.secondary.to} className="btn-outline">
              {c.secondary.label}
            </Go>
          </div>
        </div>
        <div className={`rounded-[2rem] p-5 sm:p-8 ${c.demoClass ?? "bg-tint"}`}>{c.demo}</div>
      </section>

      {c.sections}

      <section id="pricing" className="page py-16 md:py-24">
        {c.pricing}
      </section>

      {c.after}

      <section className="bg-signal text-signal-ink">
        <div className="page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <p className="heading-md max-w-2xl">{c.tool.text}</p>
          <Link to={c.tool.to} className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-full bg-signal-ink px-6 text-[15px] font-medium text-signal transition-opacity hover:opacity-85 md:self-auto">
            {c.tool.label}
          </Link>
        </div>
      </section>

      <section id="faq" className="page grid gap-x-14 gap-y-8 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
        <h2 className="heading-lg">Questions</h2>
        <Faq items={[...c.faqs, CALLS]} />
      </section>

      <section className="bg-deep text-on-deep">
        <div className="page py-20 md:py-28">
          <h2 className="heading-xl max-w-3xl">{c.closing.title}</h2>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Go to={c.closing.to} className="btn-signal">
              {c.closing.label}
            </Go>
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
