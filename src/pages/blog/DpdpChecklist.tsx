import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { EdenMark } from "@/components/EdenMark";
import { Footer } from "@/components/Footer";
import { usePageTitle } from "@/lib/site";

/* Blog post 1 of the DPDP content plan. Facts checked against PIB, India Briefing and SCC Online summaries of the DPDP Rules 2025. */

const BlogHeader = () => (
  <header className="border-b border-line bg-paper">
    <div className="page flex h-16 items-center justify-between gap-4 md:h-20">
      <Link to="/" className="flex items-center gap-2.5" aria-label="Eden Labs home">
        <EdenMark className="h-9 w-9 text-sage" />
        <span className="text-[17px] font-medium tracking-tight text-ink">Eden Labs</span>
      </Link>
      <Link to="/dpdp" className="btn-ink btn-sm">
        DPDP kit
      </Link>
    </div>
  </header>
);

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-14 text-2xl font-medium tracking-tight text-ink md:text-3xl">{children}</h2>
);

const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-5 text-lg leading-relaxed text-graphite">{children}</p>
);

const steps: { title: string; text: string }[] = [
  {
    title: "Map your personal data",
    text: "List every place data comes in (website, app, WhatsApp, calls, paper forms), what you collect, why, where it is stored and who can see it. Everything else on this list builds on this map.",
  },
  {
    title: "Collect only what you need",
    text: "For each field, write down the purpose. If a field has no purpose, stop collecting it.",
  },
  {
    title: "Write a clear privacy notice",
    text: "In plain language, say what data you collect, the specific purpose, how people can withdraw consent, how they can use their rights, and how they can complain to the Data Protection Board. Show it before or when you collect data.",
  },
  {
    title: "Ask for clear consent",
    text: "Consent must be free, specific and given by a clear action, such as an unticked box the person ticks. Keep a record of who agreed, to what, and when.",
  },
  {
    title: "Make withdrawing consent as easy as giving it",
    text: "If someone signed up with one click, they should be able to opt out with one click.",
  },
  {
    title: "Handle data requests within 90 days",
    text: "People can ask to see, correct, update or erase their data. Set up a simple request form and a process to answer within the 90 days the Rules allow.",
  },
  {
    title: "Publish a contact person",
    text: "Put the name or role and contact details of the person who answers data questions on your website or app.",
  },
  {
    title: "Protect the data",
    text: "Use reasonable safeguards such as encryption or masking, access controls, backups, and activity logs. Keep logs for at least one year.",
  },
  {
    title: "Have a breach plan",
    text: "If data leaks, tell affected people without delay and inform the Data Protection Board, with a detailed report within 72 hours. Write the plan now, not during the leak.",
  },
  {
    title: "Check your vendors and delete old data",
    text: "Your payment gateway, CRM, cloud host and agencies process data for you, so your contracts with them need security terms. Erase data once its purpose is done, unless a law requires you to keep it.",
  },
];

const penalties: [string, string][] = [
  ["Not taking reasonable security safeguards to prevent a data breach", "₹250 crore"],
  ["Not informing the Board and affected people about a breach", "₹200 crore"],
  ["Not meeting the duties for children's data", "₹200 crore"],
  ["Any other breach of the Act or Rules", "₹50 crore"],
];

const DpdpChecklist = () => {
  usePageTitle("DPDP Compliance Checklist for Small Businesses (2027) | Eden Labs");
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BlogHeader />
      <main className="page max-w-3xl py-14 md:py-20">
        <article>
          <p className="text-[15px] text-sage">DPDP Act guide · December 2026</p>
          <h1 className="heading-xl mt-4 text-ink">DPDP compliance checklist for small businesses</h1>

          <P>
            If your business collects names, phone numbers or emails from Indian customers, the Digital Personal Data
            Protection (DPDP) Act applies to you, and its main duties take effect in May 2027.
          </P>
          <P>
            The government notified the DPDP Rules on 14 November 2025 and gave businesses 18 months to comply. Most of
            the work is not technical. It is writing down what data you hold, telling people why you collect it, asking
            for clear consent, and having a plan for when something goes wrong.
          </P>
          <P>
            This checklist is for clinics, schools and coaching centres, online stores, agencies and small software
            companies. It covers the 10 things to have in place, in plain language.
          </P>

          <H2>Does the DPDP Act apply to your business?</H2>
          <P>
            It applies if you collect or use digital personal data of people in India. That includes data typed into a
            website or app, and paper forms you later enter into a computer. The Act does not set a minimum business
            size, so a 5-person clinic has the same core duties as a large company.
          </P>
          <P>
            Under the Act, your business is the "Data Fiduciary": the one that decides why and how data is used. The
            person whose data it is, your customer, patient, student or user, is the "Data Principal".
          </P>
          <p className="mt-5 text-lg text-graphite">A few examples:</p>
          <ul className="mt-3 space-y-2 text-lg text-graphite">
            {[
              "A clinic that books appointments on WhatsApp and keeps patient records in software.",
              "A coaching centre that collects student and parent phone numbers.",
              "An online store that stores addresses and order history.",
              "An agency that runs lead forms for its clients.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                {item}
              </li>
            ))}
          </ul>

          <H2>The DPDP checklist: 10 steps</H2>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-lg font-medium text-ink">
                  <span className="mr-2 text-sage">{i + 1}.</span>
                  {s.title}
                </p>
                <p className="mt-2 leading-relaxed text-graphite">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-2xl bg-tint p-6">
            <p className="text-lg font-medium text-ink">Extra step if you handle children's data</p>
            <p className="mt-2 leading-relaxed text-graphite">
              The Act treats anyone under 18 as a child. You need verifiable consent from a parent or guardian, with
              limited exceptions for areas such as healthcare and education. Schools, coaching centres and child clinics
              should start here.
            </p>
          </div>

          <H2>What happens if you ignore it</H2>
          <P>The Data Protection Board can fine a business for each breach of the Act. The maximum amounts are high:</P>
          <div className="mt-6 overflow-hidden rounded-2xl border border-line">
            <table className="w-full text-left">
              <thead className="bg-tint text-ink">
                <tr>
                  <th className="px-5 py-3 font-medium">Failure</th>
                  <th className="px-5 py-3 font-medium">Maximum penalty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-graphite">
                {penalties.map(([failure, amount]) => (
                  <tr key={failure}>
                    <td className="px-5 py-3">{failure}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-ink">{amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>
            These are upper limits. The Board decides the actual amount based on how serious the breach was and what the
            business did about it. For a small business, the bigger day-to-day risks are losing customer trust and
            missing out on larger clients who expect their vendors to be compliant.
          </P>

          <div className="mt-16 rounded-[1.75rem] bg-ink px-8 py-12 text-paper md:px-12">
            <h2 className="heading-lg">Let Eden Labs do the paperwork</h2>
            <p className="mt-4 leading-relaxed text-paper/75">
              The Eden Labs DPDP kit covers most of this checklist for you. You fill in one short form about your
              business. We map your data and set up your privacy notice, consent banner, consent records, customer
              request form and breach plan.
            </p>
            <ul className="mt-6 space-y-2 text-paper/80">
              <li>
                <span className="text-paper">Starter, ₹19,999 one-time:</span> for one website with a few forms.
              </li>
              <li>
                <span className="text-paper">Growth, ₹49,999 one-time:</span> adds app and CRM data, a vendor contract
                checklist and a staff training session.
              </li>
              <li>
                <span className="text-paper">Care plan, ₹1,499 a month:</span> hosted consent records, a request inbox,
                rule-change updates and a yearly review.
              </li>
            </ul>
            <Link to="/dpdp" className="btn-paper mt-8">
              See the DPDP kit
            </Link>
          </div>

          <p className="mt-10 text-sm text-graphite">
            This post is general information, not legal advice. Sources: summaries of the DPDP Rules 2025 by{" "}
            <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2190655" className="text-link" target="_blank" rel="noreferrer">
              PIB
            </a>
            ,{" "}
            <a
              href="https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html/"
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              India Briefing
            </a>{" "}
            and{" "}
            <a
              href="https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/"
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              SCC Online
            </a>
            .
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default DpdpChecklist;
