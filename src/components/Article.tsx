import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { GUIDES, normalise } from "@/site/pages";

const CTA = {
  DPDP: { text: "How ready are you? Ten questions, no sign-up.", label: "Check your readiness", to: "/tools/dpdp-readiness-check/", offer: "/dpdp/", offerLabel: "See the DPDP kit" },
  Bids: { text: "Should you bid at all? Score it in two minutes.", label: "Open the scorecard", to: "/tools/bid-no-bid/", offer: "/proposal-writing/", offerLabel: "See proposal writing" },
  Calls: { text: "Work out your own number with three sliders.", label: "Open the calculator", to: "/tools/missed-call-calculator/", offer: "/ai-receptionist/", offerLabel: "See the AI receptionist" },
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const Source = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

/** Layout for every guide. Title, date and topic come from the list in src/site/pages.ts. */
export const Article = ({ children, sources }: { children: ReactNode; sources: ReactNode }) => {
  const { pathname } = useLocation();
  const slug = normalise(pathname).split("/").filter(Boolean).pop();
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return null;
  const cta = CTA[guide.topic];
  const more = GUIDES.filter((g) => g.slug !== slug)
    .sort((a, b) => Number(b.topic === guide.topic) - Number(a.topic === guide.topic))
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main">
        <article className="page pb-16 pt-28 md:pb-24 md:pt-36">
          <header className="max-w-4xl">
            <h1 className="heading-xl">{guide.title}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-snug text-graphite">{guide.summary}</p>
            <p className="mt-5 text-[15px] text-graphite">
              <Link to="/blog/" className="text-link">
                Guides
              </Link>
              , <time dateTime={guide.date}>{formatDate(guide.date)}</time>
            </p>
          </header>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 md:mt-14 lg:grid-cols-[minmax(0,42rem)_1fr]">
            <div>
              <div className="prose-eden [&>h2:first-child]:mt-0">{children}</div>
              <div className="prose-eden mt-14 border-t border-ink/20 pt-6 !text-[15px]">
                <p>General information, not legal advice. {sources}</p>
              </div>
            </div>
            <aside>
              <div className="rounded-[2rem] bg-deep p-7 text-on-deep lg:sticky lg:top-24">
                <p className="heading-md">{cta.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link to={cta.to} className="btn-signal">
                    {cta.label}
                  </Link>
                  <Link to={cta.offer} className="text-link text-[15px]">
                    {cta.offerLabel}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </article>
        <section className="page pb-20 md:pb-28">
          <h2 className="heading-md">Read next</h2>
          <GuideList guides={more} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export const GuideList = ({ guides }: { guides: typeof GUIDES }) => (
  <ul className="mt-5 border-b border-ink/20">
    {guides.map((g) => (
      <li key={g.slug} className="border-t border-ink/20">
        <Link to={`/blog/${g.slug}/`} className="group grid gap-x-10 gap-y-1 py-5 md:grid-cols-[1fr_1fr]">
          <span className="text-xl font-medium leading-snug tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{g.title}</span>
          <span className="leading-snug text-graphite">{g.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);
