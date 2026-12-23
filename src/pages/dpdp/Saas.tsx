import { IndustryPage, type IndustryContent } from "@/pages/dpdp/shared";

const Roles = () => (
  <div role="img" aria-label="Diagram: for your own sign-ups you are the data fiduciary, for what customers put in your product you are the data processor" className="leading-snug">
    <div className="rounded-xl bg-surface p-5">
      <p className="text-graphite">Someone signs up on your site</p>
      <p className="mt-1 text-xl font-medium tracking-tight">You are the fiduciary</p>
      <p className="mt-1.5">You need the notice, the consent and the records.</p>
    </div>
    <div className="mx-auto h-7 w-px bg-ink/50" />
    <div className="rounded-xl bg-deep px-5 py-4 text-center text-lg font-medium text-on-deep">Your product</div>
    <div className="mx-auto h-7 w-px bg-ink/50" />
    <div className="rounded-xl bg-signal p-5 text-signal-ink">
      <p>Your customer adds their customers</p>
      <p className="mt-1 text-xl font-medium tracking-tight">You are the processor</p>
      <p className="mt-1.5">You need a contract with security and deletion terms.</p>
    </div>
  </div>
);

const c: IndustryContent = {
  title: "DPDP for SaaS and startups.",
  intro: "Bigger customers are about to ask how you handle personal data. Have the answer ready before the security questionnaire arrives.",
  picture: <Roles />,
  spotsTitle: "What a buyer's security review will ask",
  spots: [
    { where: "Are you fiduciary or processor?", fix: "Usually both. We document which data falls under each.", plan: "Starter" },
    { where: "What happens if you're breached?", fix: "A plan that meets the law: tell people and the Board without delay, full report within 72 hours.", plan: "Starter" },
    { where: "Can a user be deleted?", fix: "A request form and process that covers your app, CRM and vendors.", plan: "Growth" },
    { where: "Where is the data-processing contract?", fix: "A checklist of the terms it needs. Your lawyer signs off the wording.", plan: "Growth" },
    { where: "Who can see production data?", fix: "Access by role, encryption or masking, backups, and logs kept for at least one year.", plan: "Your side" },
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
  closing: "Be ready when the questionnaire lands.",
};

const Saas = () => <IndustryPage c={c} />;
export default Saas;
