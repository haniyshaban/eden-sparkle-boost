import {
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  KeyRound,
  ListChecks,
  Mail,
  Send,
  Tags,
} from "lucide-react";
import { Link } from "react-router-dom";
import { orderLink } from "@/lib/offers";
import { CALENDAR_LINK, EMAIL, PHONE_DISPLAY, PHONE_LINK } from "@/lib/site";

/*
 * A standalone landing page with its own header and footer. Styled with a navy, white and red palette and
 * serif headings for a public-sector feel, without imitating any government site.
 */

const SERVICES = [
  { icon: ClipboardCheck, title: "Eligibility check", desc: "Find out if you're ready to apply." },
  { icon: ListChecks, title: "SIN selection", desc: "The right categories for your offer." },
  { icon: KeyRound, title: "Registrations", desc: "SAM.gov, UEI and eOffer access." },
  { icon: FileText, title: "Narratives", desc: "Experience and quality control, written well." },
  { icon: Tags, title: "Pricing", desc: "Your prices in GSA's templates." },
  { icon: Send, title: "Submission", desc: "Filed in eOffer and followed through." },
];

const STEPS = [
  { title: "Assess", desc: "Check eligibility" },
  { title: "Gather", desc: "One document checklist" },
  { title: "Prepare", desc: "Draft and review together" },
  { title: "Submit", desc: "Sign and file in eOffer" },
];

const NEEDED = [
  "SAM.gov registration",
  "Two years of financials",
  "Customer references",
  "Commercial price list",
  "Letter of supply (resellers)",
];

const OFFER_ITEMS = ["Eligibility", "Registrations", "Narratives", "Pricing files"];

const FAQS = [
  {
    q: "Does a GSA Schedule guarantee sales?",
    a: "No. It lets government buyers purchase from you, but you still compete for orders.",
  },
  {
    q: "Can you guarantee approval?",
    a: "No. GSA decides. We make sure your offer is complete and accurate.",
  },
  {
    q: "Under two years in business?",
    a: "Possibly, through GSA's Startup Springboard. Under the current solicitation it usually needs a federal agency to sponsor your offer, so we check this first.",
  },
  {
    q: "How long does it take?",
    a: "Preparation depends on your documents. GSA's review time varies.",
  },
  {
    q: "What does it cost?",
    a: "It depends on your scope. Send us a few details and we reply with a quote.",
  },
];

/* Shared styles for this page */
const H2 = "font-serif text-3xl tracking-normal text-[#112e51] md:text-4xl";
const KICKER = "text-xs font-semibold uppercase tracking-[0.14em]";
const BTN = "inline-flex h-12 items-center justify-center rounded-[4px] px-6 text-[15px] font-semibold transition-colors";
const BTN_NAVY = `${BTN} bg-[#1a4480] text-white hover:bg-[#112e51]`;
const BTN_WHITE = `${BTN} bg-white text-[#112e51] hover:bg-[#e7eef7]`;

const PageHeader = () => (
  <header>
    <p className="bg-[#0b1f3a] py-1.5 text-center text-xs text-white/80">
      Independent consultancy. Not a U.S. government website.
    </p>
    <div className="border-b-[3px] border-[#b50909] bg-white">
      <div className="page flex h-16 items-center justify-between gap-4 md:h-20">
        <p className="leading-tight">
          <span className="block font-serif text-lg text-[#112e51] md:text-xl">GSA Schedule Services</span>
          <span className="block text-xs text-slate-500">by Eden Labs</span>
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${EMAIL}?subject=GSA application`}
            className="hidden items-center gap-2 text-[15px] font-medium text-[#112e51] sm:flex"
          >
            <Mail className="h-4 w-4" />
            {EMAIL}
          </a>
          <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className={`${BTN_NAVY} h-10 px-4 text-sm`}>
            Book a call
          </a>
        </div>
      </div>
    </div>
  </header>
);

const PageFooter = () => (
  <footer className="bg-[#0b1f3a] text-white/75">
    <div className="page grid gap-8 py-12 text-sm md:grid-cols-3">
      <div>
        <p className="font-serif text-lg text-white">GSA Schedule Services</p>
        <p className="mt-1">by Eden Labs</p>
      </div>
      <div className="space-y-1">
        <p>
          <a href={`mailto:${EMAIL}?subject=GSA application`} className="text-link text-white">
            {EMAIL}
          </a>
        </p>
        <p>
          <a href={PHONE_LINK} className="text-link text-white">
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
      <p className="leading-relaxed">
        Eden Labs is independent and not affiliated with, or endorsed by, the U.S. General Services
        Administration or any government agency.
      </p>
    </div>
    <p className="page flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 py-5 text-center text-xs">
      <span>© {new Date().getFullYear()} Edengen Labs LLP, trading as Eden Labs</span>
      <Link to="/proposal-writing/" className="underline underline-offset-4">Proposal writing</Link>
      <Link to="/terms/" className="underline underline-offset-4">Terms</Link>
      <Link to="/privacy/" className="underline underline-offset-4">Privacy</Link>
      <Link to="/" className="underline underline-offset-4">Eden Labs home</Link>
    </p>
  </footer>
);

/** A simple picture of an offer coming together, drawn in HTML */
const OfferCard = () => (
  <div className="mx-auto w-full max-w-sm rounded-[6px] bg-white p-6 text-slate-800 shadow-xl" aria-hidden="true">
    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
      <p className={`${KICKER} text-[#1a4480]`}>MAS offer</p>
      <span className="rounded-[3px] bg-[#e7eef7] px-2 py-0.5 text-xs font-medium text-[#1a4480]">4 of 4</span>
    </div>
    <ul className="mt-5 space-y-3">
      {OFFER_ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-[3px] bg-[#1a4480] text-white">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
    <div className="mt-6 flex items-center justify-between rounded-[3px] bg-[#112e51] px-4 py-3 text-white">
      <span className="text-sm font-medium">Ready to submit</span>
      <Send className="h-4 w-4" />
    </div>
  </div>
);

const GsaConsulting = () => {
  return (
    <div className="min-h-screen bg-white text-slate-700">
      <PageHeader />

      <main id="main">
        {/* Hero */}
        <section className="bg-[#112e51] text-white">
          <div className="page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
            <div>
              <p className={`${KICKER} text-[#9bb7dd]`}>GSA Multiple Award Schedule</p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.08] tracking-normal md:text-6xl">
                Get on the GSA Schedule.
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
                We prepare and submit your GSA Multiple Award Schedule offer with you.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link to={orderLink("gsa")} className={BTN_WHITE}>
                  Get a quote
                </Link>
                <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="text-link text-[15px]">
                  Book a call
                </a>
              </div>
            </div>
            <OfferCard />
          </div>
        </section>

        {/* Services */}
        <section className="page py-20 md:py-24">
          <p className={`${KICKER} text-[#b50909]`}>Services</p>
          <h2 className={`${H2} mt-3`}>What we handle</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-[6px] border border-slate-200 border-t-4 border-t-[#1a4480] p-6">
                <Icon className="h-6 w-6 text-[#1a4480]" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold tracking-normal text-[#112e51]">{title}</h3>
                <p className="mt-1 text-[15px]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#f0f3f7]">
          <div className="page py-20 md:py-24">
            <p className={`${KICKER} text-[#b50909]`}>Process</p>
            <h2 className={`${H2} mt-3`}>How it works</h2>
            <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <span className="absolute left-5 right-5 top-5 hidden h-px bg-[#1a4480]/30 lg:block" aria-hidden="true" />
              {STEPS.map((step, i) => (
                <li key={step.title} className="relative">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a4480] font-semibold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-normal text-[#112e51]">{step.title}</h3>
                  <p className="mt-1">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What you'll need */}
        <section className="page grid gap-10 py-20 md:py-24 lg:grid-cols-[5fr_7fr]">
          <div>
            <p className={`${KICKER} text-[#b50909]`}>Requirements</p>
            <h2 className={`${H2} mt-3`}>What you'll need</h2>
            <p className="mt-5 max-w-sm">You'll also take GSA's short training and readiness check yourself.</p>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {NEEDED.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-[6px] border border-slate-200 px-4 py-3.5 text-slate-800">
                <Check className="h-5 w-5 shrink-0 text-[#1a4480]" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="page grid gap-10 pb-20 md:pb-24 lg:grid-cols-[5fr_7fr]">
          <div>
            <p className={`${KICKER} text-[#b50909]`}>FAQ</p>
            <h2 className={`${H2} mt-3`}>Common questions</h2>
          </div>
          <div className="border-t border-slate-200">
            {FAQS.map((f) => (
              <details key={f.q} className="group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold text-[#112e51] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <p className="-mt-1 pb-5">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="border-t-[3px] border-[#b50909] bg-[#112e51] text-white">
          <div className="page flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
            <h2 className="font-serif text-3xl tracking-normal md:text-4xl">Ready to apply?</h2>
            <Link to={orderLink("gsa")} className={BTN_WHITE}>
              Get a quote
            </Link>
          </div>
        </section>
      </main>

      <PageFooter />
    </div>
  );
};

export default GsaConsulting;
