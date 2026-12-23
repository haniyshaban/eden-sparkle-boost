import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const LegalPage = ({ title, intro, updated, children }: { title: string; intro: string; updated: string; children: ReactNode }) => (
  <div className="min-h-screen">
    <Header />
    <main id="main" className="page pb-24 pt-28 md:pt-36">
      <h1 className="heading-xl max-w-3xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-xl leading-snug text-graphite">{intro}</p>
      <p className="mt-4 text-[15px] text-graphite">Last updated {updated}</p>
      <div className="prose-eden mt-12 max-w-2xl">{children}</div>
    </main>
    <Footer />
  </div>
);
