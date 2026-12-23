import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TOOLS } from "@/site/pages";

export const ToolPage = ({
  slug,
  title,
  intro,
  children,
  explain,
  faqs,
  offer,
}: {
  slug: string;
  title: string;
  intro: string;
  /** The tool itself */
  children: ReactNode;
  /** How it works, for people and search engines */
  explain: ReactNode;
  faqs: { q: string; a: ReactNode }[];
  offer: { text: string; label: string; to: string };
}) => (
  <div className="min-h-screen">
    <Header />
    <main id="main">
      <section className="page pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="no-print max-w-3xl">
          <h1 className="heading-xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">{intro}</p>
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </section>

      <section className="no-print bg-signal text-signal-ink">
        <div className="page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <p className="heading-md max-w-2xl">{offer.text}</p>
          <Link to={offer.to} className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-full bg-signal-ink px-6 text-[15px] font-medium text-signal transition-opacity hover:opacity-85 md:self-auto">
            {offer.label}
          </Link>
        </div>
      </section>

      <section className="no-print page grid gap-x-16 gap-y-14 py-16 md:py-24 lg:grid-cols-2">
        <div className="prose-eden [&>h2:first-child]:mt-0">{explain}</div>
        <div>
          <h2 className="heading-md mb-6">Questions</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="no-print page pb-20 md:pb-28">
        <h2 className="heading-md">More free tools</h2>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
          {TOOLS.filter((t) => t.slug !== slug).map((t) => (
            <li key={t.slug} className="border-t border-ink/20 py-4">
              <Link to={`/tools/${t.slug}/`} className="text-link font-medium">
                {t.name}
              </Link>
              <p className="mt-1 text-[15px] text-graphite">{t.line}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
    <Footer />
  </div>
);
