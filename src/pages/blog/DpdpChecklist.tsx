import { Link } from "react-router-dom";
import { Article, Source } from "@/components/Article";

/* Checked against PIB, India Briefing, SCC Online and Mondaq summaries of the DPDP Rules 2025, December 2026. */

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
    text: "Your payment gateway, CRM, cloud host and agencies process data for you, so your contracts with them need security terms. Erase data once its purpose is done and any legal minimum has passed. The Rules ask you to keep personal data and processing logs for at least one year.",
  },
];

const DpdpChecklist = () => (
  <Article
    sources={
      <>
        Sources: summaries of the DPDP Rules 2025 by{" "}
        <Source href="https://pib.gov.in/PressReleasePage.aspx?PRID=2190655">PIB</Source>,{" "}
        <Source href="https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html/">India Briefing</Source> and{" "}
        <Source href="https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/">SCC Online</Source>.
      </>
    }
  >
    <p>
      If your business collects names, phone numbers or emails from people in India, the Digital Personal Data
      Protection (DPDP) Act applies to you, and its main duties take effect on <strong>13 May 2027</strong>.
    </p>
    <p>
      The DPDP Rules were notified in November 2025, with 18 months to comply. Most of the work is not technical. It is
      writing down what data you hold, telling people why you collect it, asking for clear consent, and having a plan
      for when something goes wrong.
    </p>

    <h2>The 10 steps</h2>
    <ol className="!list-none !pl-0">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[3.2rem_1fr] border-t border-ink/20 py-5">
          <span className="text-4xl font-light leading-none tracking-tighter text-sage">{i + 1}</span>
          <div>
            <p className="text-xl font-medium leading-snug text-ink">{s.title}</p>
            <p className="mt-1.5">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>

    <h2>One more step if you handle children's data</h2>
    <p>
      The Act treats anyone under 18 as a child. You need verifiable consent from a parent or guardian, with limited
      exceptions for areas such as healthcare and education. See the pages for{" "}
      <Link to="/dpdp/schools/">schools and coaching centres</Link> and <Link to="/dpdp/clinics/">clinics</Link>.
    </p>

    <h2>What happens if you ignore it</h2>
    <p>
      The Data Protection Board can fine a business up to ₹250 crore for poor security that leads to a breach, and up
      to ₹50 crore for most other failures. The real amount depends on how serious it was and what you did about it.{" "}
      <Link to="/blog/dpdp-penalties-explained/">How the penalties work</Link>.
    </p>
    <p>
      For a small business, the bigger day-to-day risks are losing customer trust and missing out on larger clients who
      expect their vendors to comply.
    </p>

    <h2>If you would rather not do it yourself</h2>
    <p>
      The <Link to="/dpdp/">DPDP kit</Link> covers steps 1 to 7 and step 9: the data map, notice, consent, records, request
      form and breach plan, from ₹19,999. Security and vendor contracts stay with you, with a checklist in the Growth plan.
    </p>
  </Article>
);

export default DpdpChecklist;
