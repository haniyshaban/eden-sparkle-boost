import { Link } from "react-router-dom";
import { EdenLines } from "@/components/EdenMark";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { orderLink } from "@/lib/offers";
import { CALENDAR_LINK, EMAIL, LEGAL_NAME, LINKEDIN, LLPIN, PHONE_DISPLAY, PHONE_LINK, WHATSAPP, whatsappLink } from "@/lib/site";

const Row = ({ term, children }: { term: string; children: React.ReactNode }) => (
  <div className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-5 sm:grid-cols-[12rem_1fr]">
    <dt className="text-graphite">{term}</dt>
    <dd className="text-lg leading-snug">{children}</dd>
  </div>
);

const Contact = () => (
  <div className="min-h-screen">
    <Header />
    <main id="main" className="page grid gap-x-16 gap-y-12 pb-24 pt-28 md:pt-36 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <h1 className="heading-xl">Say hello.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">
          Email is quickest. We reply within one working day.
        </p>
        <dl className="mt-10 border-b border-ink/20">
          <Row term="Email">
            <a href={`mailto:${EMAIL}`} className="text-link">
              {EMAIL}
            </a>
          </Row>
          <Row term="New projects and orders">
            <Link to={orderLink("custom")} className="text-link">
              Use the order page
            </Link>
          </Row>
          <Row term="Phone">
            <a href={PHONE_LINK} className="text-link">
              {PHONE_DISPLAY}
            </a>
            {WHATSAPP && (
              <a href={whatsappLink("Hello Eden Labs, ")} target="_blank" rel="noreferrer" className="text-link ml-6">
                WhatsApp
              </a>
            )}
          </Row>
          <Row term="Calls">
            <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="text-link">
              Book a time
            </a>
            <span className="mt-1 block text-base text-graphite">For custom projects, and for existing customers who need to escalate something.</span>
          </Row>
          <Row term="LinkedIn">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-link">
              Eden Labs
            </a>
          </Row>
          <Row term="Company">
            Eden Labs is the trading name of {LEGAL_NAME}, a limited liability partnership registered in India. LLPIN{" "}
            {LLPIN}.
          </Row>
        </dl>
        <h2 className="heading-md mt-16">How we work</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-graphite">
          We build software and put AI to work for businesses that have outgrown spreadsheets and paper. We are small on
          purpose: the person who answers your email is the person who builds the work. You get a clear price first,
          training, and support after launch.
        </p>
      </div>
      <EdenLines highlight className="hidden w-full self-start text-sage lg:block" />
    </main>
    <Footer />
  </div>
);
export default Contact;
