import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TanglePicker } from "@/components/TanglePicker";
import { ToolTiles } from "@/components/ToolTiles";
import { Untangle } from "@/components/Untangle";
import { orderLink } from "@/lib/offers";
import { useDaysLeft } from "@/lib/useDaysLeft";

/** One product, one picture, one price. The whole tile is the link. */
const Product = ({ to, name, claim, price, className, children }: { to: string; name: string; claim: string; price: string; className: string; children: ReactNode }) => (
  <Link to={to} className={`group flex flex-col overflow-hidden rounded-[2rem] ${className}`}>
    <div className="p-6 pb-0 sm:p-9 sm:pb-0">
      <h3 className="heading-md group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{claim}</h3>
      <p className="mt-1.5 opacity-80">
        {name}, {price}
      </p>
    </div>
    <div className="mt-auto pt-6">{children}</div>
  </Link>
);

const Days = () => {
  const days = useDaysLeft();
  return (
    <div className="flex items-end justify-between gap-4 px-6 pb-6 sm:px-9 sm:pb-8">
      <p className="text-[clamp(6rem,24vw,11.5rem)] font-light leading-[0.78] tracking-[-0.065em] text-signal">{days || "2027"}</p>
      <p className="max-w-[9rem] pb-1 text-right leading-snug">{days ? "days until it applies, 13 May 2027" : "applies from 13 May"}</p>
    </div>
  );
};

const Index = () => (
  <div className="min-h-screen">
    <Header onDeep />
    <main id="main">
      <section className="overflow-hidden bg-deep pb-10 pt-24 text-on-deep md:pt-28 lg:pb-14">
        <div className="page grid grid-cols-[minmax(0,1fr)] items-center gap-x-6 gap-y-6 lg:grid-cols-[1.08fr_1fr]">
          <div className="lg:pb-10">
            <h1 className="heading-hero">Your business, untangled.</h1>
            <p className="mt-6 max-w-[29rem] text-lg leading-snug text-on-deep/80 md:mt-8 md:text-xl md:leading-snug">
              We replace scattered spreadsheets, paper and copy-paste with software and AI that fit how you work.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
              <Link to={orderLink("custom")} className="btn-signal">
                Start a project
              </Link>
              <a href="#products" className="btn-outline-deep">
                Products and prices
              </a>
            </div>
          </div>
          <Untangle />
        </div>
      </section>

      <section id="custom" className="bg-tint py-16 md:py-24">
        <div className="page">
          <h2 className="heading-lg max-w-2xl">Which one sounds like you?</h2>
          <TanglePicker />
        </div>
      </section>

      <section id="products" className="page py-16 md:py-24">
        <h2 className="heading-lg max-w-xl">Or take one off the shelf.</h2>
        <div className="mt-8 grid gap-4 md:mt-12 lg:grid-cols-12">
          <Product to="/dpdp/" name="DPDP kit" claim="Ready for India's data law." price="from ₹19,999" className="bg-deep text-on-deep lg:col-span-7">
            <Days />
          </Product>

          <Product to="/ai-receptionist/" name="AI receptionist" claim="Someone always picks up." price="from £249 a month, UK" className="bg-mint/50 lg:col-span-5">
            <div className="space-y-2 px-6 pb-7 text-[15px] leading-snug sm:px-9 sm:pb-9">
              <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-[3px] bg-surface px-4 py-2.5">Hello, Ridge Plumbing. How can I help?</p>
              <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-[3px] bg-ink/10 px-4 py-2.5">There's water coming through my ceiling.</p>
              <p className="!mt-4 rounded-lg bg-signal px-4 py-2.5 text-signal-ink">6:11 am. Sam Reid, S7. Leak, urgent. Ring back now.</p>
            </div>
          </Product>

          <Product to="/proposal-writing/" name="Proposal writing" claim="US bids that miss nothing." price="reviews $350" className="bg-tint lg:col-span-5">
            <p className="mx-6 rounded-t-[4px] bg-surface p-5 pb-7 leading-[1.8] sm:mx-9 lg:p-7 lg:text-xl lg:leading-[1.85]">
              The Contractor <mark className="bg-signal text-signal-ink">shall respond within one hour</mark>. Proposals <mark className="bg-signal text-signal-ink">shall not exceed 25 pages</mark> and{" "}
              <mark className="bg-signal text-signal-ink">must include three references</mark>.
            </p>
          </Product>

          <Product to="/guardsync/" name="GuardSync" claim="Know where every guard is." price="₹25 per guard a month" className="border border-ink/20 lg:col-span-7">
            <img
              src="/images/guardsync/hero-mockup.webp"
              srcSet="/images/guardsync/hero-mockup-800.webp 800w, /images/guardsync/hero-mockup.webp 1400w"
              sizes="(min-width: 1024px) 38rem, 86vw"
              alt="The GuardSync dashboard in a browser window, with the guard and officer apps on two phones"
              width={1400}
              height={1079}
              loading="lazy"
              className="-mb-6 ml-auto w-[92%] max-w-[36rem] pl-6 pr-4 sm:pr-8"
            />
          </Product>
        </div>
        <p className="mt-6 text-graphite">
          Selling to US federal agencies? We also prepare{" "}
          <Link to="/gsa-consulting/" className="text-link text-ink">
            GSA Schedule offers
          </Link>
          .
        </p>
      </section>

      <section id="tools" className="page pb-20 md:pb-28">
        <h2 className="heading-lg max-w-xl">Free tools. No sign-up.</h2>
        <div className="mt-6 md:mt-10">
          <ToolTiles />
        </div>
      </section>

      <ContactBand />
    </main>
    <Footer />
  </div>
);

export default Index;
