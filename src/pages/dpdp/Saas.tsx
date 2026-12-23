import { IndustryPage, type IndustryContent } from "@/pages/dpdp/shared";

const c: IndustryContent = {
  consent: [
    { ask: "Email me about my account", log: "Account emails" },
    { ask: "Email me product news", log: "Product news" },
  ],
  title: "DPDP for SaaS and startups.",
  intro: "Bigger customers are about to ask how you handle personal data. Have the answer ready: notices, consent, processor terms and logs, set up in 7 working days.",
  spotsTitle: "What a buyer's security review will ask",
  spots: [
    { where: "Are you fiduciary or processor?", fix: "Usually both: fiduciary for your own sign-ups, processor for what customers put in your product. We document each." },
    { where: "Where is the data-processing contract?", fix: "A template you can send with every order, with security and deletion terms." },
    { where: "Who can see production data?", fix: "Access by role, encryption or masking, backups, and logs kept for at least one year." },
    { where: "What happens if you're breached?", fix: "A plan that meets the law: tell people and the Board without delay, full report within 72 hours." },
    { where: "Can a user be deleted?", fix: "A request form and a process that reaches your backups and vendors." },
  ],
  watch: {
    title: "Already did GDPR? You're most of the way.",
    body: (
      <>
        <p>
          The big gaps are the content of your notice, consent as the main legal ground, the higher age for children
          (18) and the rule to tell people about every breach.
        </p>
        <p>We start from what you have and add what is missing.</p>
      </>
    ),
  },
  faqs: [
    { q: "Do startups get an exemption?", a: "The Act lets the government exempt some startups from some duties. Don't plan around it unless a notification names you." },
    { q: "Our servers are outside India. Is that allowed?", a: "Yes, for now. The Act allows transfers unless the government restricts a country, so your notice should say where data goes." },
    { q: "We only have business users. Does it apply?", a: "Yes. A work email with someone's name in it is personal data." },
  ],
  closing: "Pass the security review the first time.",
};

const Saas = () => <IndustryPage c={c} />;
export default Saas;
