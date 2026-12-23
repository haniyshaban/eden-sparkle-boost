import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectLine } from "@/components/ProjectLine";
import { TanglePicker } from "@/components/TanglePicker";
import { ToolTiles } from "@/components/ToolTiles";
import { Untangle } from "@/components/Untangle";
import { CallDemo } from "@/components/demos/CallDemo";
import { ConsentDemo } from "@/components/demos/ConsentDemo";
import { MatrixDemo } from "@/components/demos/MatrixDemo";
import { PatrolMap } from "@/components/demos/PatrolMap";
import { orderLink } from "@/lib/offers";

const Product = ({
  name,
  claim,
  price,
  to,
  cta,
  className,
  children,
  deep = false,
}: {
  name: string;
  claim: string;
  price: string;
  to: string;
  cta: string;
  className: string;
  children: ReactNode;
  deep?: boolean;
}) => (
  <article className={`flex flex-col gap-8 p-6 sm:p-9 ${className}`}>
    <div>
      <h3 className="heading-md">{claim}</h3>
      <p className={`mt-2 ${deep ? "text-on-deep/75" : "text-graphite"}`}>
        {name}. {price}
      </p>
    </div>
    <div className="flex flex-1 flex-col justify-center">{children}</div>
    <Link to={to} className={`${deep ? "btn-signal" : "btn-ink"} self-start`}>
      {cta}
    </Link>
  </article>
);

const Index = () => (
  <div className="min-h-screen">
    <Header onDeep />
    <main id="main">
      {/* Hero */}
      <section className="overflow-hidden bg-deep pb-10 pt-24 text-on-deep md:pt-28 lg:pb-14">
        <div className="page grid items-center gap-x-6 gap-y-6 lg:grid-cols-[1.08fr_1fr]">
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

      {/* Products */}
      <section id="products" className="page py-20 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="heading-lg max-w-xl">Ready-made, with the price on the tag.</h2>
          <p className="max-w-xs leading-snug text-graphite">Order online, no sales call.</p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12">
          <Product
            name="GuardSync"
            claim="Know where every guard is."
            price="₹25 per guard a month, first 3 weeks free."
            to="/guardsync/"
            cta="See GuardSync"
            deep
            className="rounded-[2rem] bg-deep text-on-deep lg:col-span-7"
          >
            <PatrolMap />
          </Product>
          <Product
            name="AI receptionist"
            claim="Every call answered."
            price="From £249 a month, UK."
            to="/ai-receptionist/"
            cta="See the AI receptionist"
            className="rounded-[2rem] bg-mint/50 lg:col-span-5"
          >
            <CallDemo />
          </Product>
          <Product
            name="DPDP kit"
            claim="Ready for India's data law in 7 days."
            price="From ₹19,999."
            to="/dpdp/"
            cta="See the DPDP kit"
            className="rounded-[2rem] border border-ink/20 lg:col-span-5"
          >
            <ConsentDemo />
          </Product>
          <Product
            name="Proposal writing"
            claim="Government bids that miss nothing."
            price="Reviews $350, full proposals from $3,500."
            to="/proposal-writing/"
            cta="See proposal writing"
            className="rounded-[2rem] bg-tint lg:col-span-7"
          >
            <MatrixDemo />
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

      {/* Custom work */}
      <section id="custom" className="bg-tint py-20 md:py-28">
        <div className="page">
          <h2 className="heading-lg max-w-2xl">Need something built? Pick the one that sounds like you.</h2>
          <TanglePicker />
        </div>
      </section>

      {/* Proof */}
      <section id="work" className="overflow-hidden pt-20 md:pt-28">
        <div className="page grid items-end gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <div className="lg:pb-20">
            <h2 className="heading-lg">GuardSync is all ours, start to finish.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-graphite">
              A web dashboard, a guard app and an officer app on one live system. We designed it, built it and look
              after it. Your project gets the same team.
            </p>
            <Link to="/guardsync/" className="btn-outline mt-7">
              Look inside GuardSync
            </Link>
          </div>
          <img
            src="/images/guardsync/hero-mockup.webp"
            srcSet="/images/guardsync/hero-mockup-800.webp 800w, /images/guardsync/hero-mockup.webp 1400w"
            sizes="(min-width: 1024px) 44rem, 92vw"
            alt="The GuardSync dashboard in a browser window, with the guard and officer apps on two phones"
            width={1400}
            height={1079}
            loading="lazy"
            className="w-full"
          />
        </div>
      </section>

      {/* How a project runs */}
      <section id="process" className="page py-20 md:py-28">
        <h2 className="heading-lg max-w-2xl">How a project straightens out.</h2>
        <ProjectLine />
        <p className="mt-12 max-w-2xl border-t border-ink/20 pt-6 text-lg leading-snug">
          You get a clear quote before any work starts, training for your team, and support after launch.
        </p>
      </section>

      {/* Free tools */}
      <section id="tools" className="page pb-24 md:pb-32">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="heading-lg max-w-xl">Free tools. No sign-up.</h2>
          <p className="max-w-xs leading-snug text-graphite">They run in your browser. Your answers stay with you.</p>
        </div>
        <div className="mt-8 md:mt-12">
          <ToolTiles />
        </div>
      </section>

      <ContactBand />
    </main>
    <Footer />
  </div>
);

export default Index;
