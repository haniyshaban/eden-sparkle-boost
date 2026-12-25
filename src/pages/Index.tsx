import { Link } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { EdenLines } from "@/components/EdenMark";
import { Footer } from "@/components/Footer";
import { Header, PRODUCTS } from "@/components/Header";
import { Connect } from "@/components/iso/Connect";
import { Services } from "@/components/iso/Services";
import { orderLink } from "@/lib/offers";

/*
 * The home page is about services. Products get one quiet line near the end,
 * and their pictures live on their own pages.
 */
const Index = () => (
  <div className="min-h-screen">
    <Header onDeep />
    <main id="main">
      <section className="overflow-hidden bg-deep pb-10 pt-24 text-on-deep md:pt-28 lg:pb-14">
        <div className="page grid grid-cols-[minmax(0,1fr)] items-center gap-x-6 gap-y-6 lg:grid-cols-[1.08fr_1fr]">
          <div className="lg:pb-10">
            <h1 className="heading-hero">Your business, untangled.</h1>
            <p className="mt-6 max-w-[29rem] text-lg leading-snug text-on-deep/80 md:mt-8 md:text-xl md:leading-snug">
              We build software and AI, and connect everything you already run into one system that fits.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
              <Link to={orderLink("custom")} className="btn-signal">
                Start a project
              </Link>
              <a href="#services" className="btn-outline-deep">
                Our services
              </a>
            </div>
          </div>
          <EdenLines highlight className="mx-auto w-full max-w-[19rem] text-mint sm:max-w-md lg:max-w-[36rem]" />
        </div>
      </section>

      <Connect />
      <Services />

      <section className="page grid gap-x-16 gap-y-8 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 className="heading-lg max-w-2xl">Most projects take 7 to 17 weeks. You get a clear quote before any work starts.</h2>
        <p className="leading-relaxed text-graphite">
          Need something ready-made?{" "}
          {PRODUCTS.map((p, i) => (
            <span key={p.to}>
              <Link to={p.to} className="text-link text-ink">
                {p.name}
              </Link>
              {i < PRODUCTS.length - 2 ? ", " : i === PRODUCTS.length - 2 ? " or " : "."}
            </span>
          ))}
        </p>
      </section>

      <ContactBand />
    </main>
    <Footer />
  </div>
);

export default Index;
