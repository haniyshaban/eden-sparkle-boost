import { IndustryPage, Phone, type IndustryContent } from "@/pages/dpdp/shared";

const Chat = () => (
  <Phone name="WhatsApp booking with a privacy notice sent in the first reply">
    <p className="bg-deep px-5 py-3.5 font-medium text-on-deep">Asha Dental Care</p>
    <div className="space-y-2.5 px-4 py-5">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-[3px] bg-mint/60 px-3.5 py-2.5">Hi, can I come in on Saturday?</p>
      <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-[3px] bg-surface px-3.5 py-2.5">Yes, 11:30 is free. May I have your name?</p>
      <div className="w-fit max-w-[92%] rounded-2xl rounded-bl-[3px] bg-signal px-3.5 py-3 text-signal-ink">
        <p className="font-medium">How we use your details</p>
        <p className="mt-1">Your name and number are used to book and remind you. See, correct or delete them here:</p>
        <p className="mt-1 underline underline-offset-4">ashadental.example/my-data</p>
      </div>
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-[3px] bg-mint/60 px-3.5 py-2.5">Thanks. Meera Shah</p>
    </div>
  </Phone>
);

const c: IndustryContent = {
  title: "DPDP for clinics.",
  intro: "WhatsApp bookings, registration forms, lab reports: a clinic holds more personal data than most businesses its size. We write what the law asks for while you see patients.",
  picture: <Chat />,
  spotsTitle: "Where patient data hides in a clinic",
  spots: [
    { where: "WhatsApp bookings", fix: "A short notice in the first reply, and a rule for how long chats are kept.", plan: "Starter" },
    { where: "The registration form", fix: "Only the fields you need, each with a reason, and consent you can prove.", plan: "Starter" },
    { where: "Reminders and offers", fix: "Reminders are one purpose. Marketing is another, and needs its own yes.", plan: "Starter" },
    { where: "Labs, pharmacies and insurers", fix: "A checklist of the data terms your contracts with them need.", plan: "Growth" },
    { where: "Practice software", fix: "Separate logins, access by role, and activity logs kept for at least one year.", plan: "Your side" },
  ],
  watch: {
    title: "Children's records have a narrow exemption.",
    body: (
      <>
        <p>
          The Act needs a parent's verifiable consent for anyone under 18. Clinics, mental health establishments and
          healthcare professionals are exempt only as far as needed to treat the child and protect their health.
        </p>
        <p>Sending offers to a child patient's family, or using their photo, falls outside it.</p>
      </>
    ),
  },
  faqs: [
    { q: "We don't have a website. Can you still help?", a: "Yes. Starter then covers your paper forms and WhatsApp in place of a website." },
    { q: "Does patient care need consent every time?", a: "Not always. The Act lists situations where consent is not needed, including a medical emergency. Routine appointments and records normally rest on a notice and consent, so that is what we set up." },
    { q: "Can a patient ask us to delete their medical record?", a: "They can ask. You keep what medical record rules and the DPDP Rules' one-year minimum require, and delete the rest. Your request form explains this." },
    { q: "We are a two-doctor clinic. Does this apply?", a: "Yes. The Act has no minimum size." },
  ],
  closing: "Look after patients. We'll do the paperwork.",
};

const Clinics = () => <IndustryPage c={c} />;
export default Clinics;
