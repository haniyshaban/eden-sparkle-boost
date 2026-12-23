import { IndustryPage, type IndustryContent } from "@/pages/dpdp/shared";

const c: IndustryContent = {
  consent: [
    { ask: "Send me appointment reminders", log: "Reminders" },
    { ask: "Send me health package offers", log: "Package offers" },
  ],
  title: "DPDP for clinics, done in 7 days.",
  intro: "Patient records, WhatsApp bookings, lab reports: a clinic holds more personal data than most businesses its size. We set up what the law asks for while you see patients.",
  spotsTitle: "Where patient data hides in a clinic",
  spots: [
    { where: "WhatsApp bookings", fix: "A short notice and link the first time a patient messages, and a rule for how long chats are kept." },
    { where: "The registration form", fix: "Only the fields you need, each with a reason, and a clear consent line." },
    { where: "Labs, pharmacies and insurers", fix: "Name who you share with, and put data terms in your contracts with them." },
    { where: "Practice software", fix: "Separate logins, access by role, and activity logs kept for at least one year." },
    { where: "Appointment reminders and offers", fix: "Reminders are one purpose. Marketing is another, and needs its own yes." },
  ],
  watch: {
    title: "Children's records have a narrow exemption.",
    body: (
      <>
        <p>
          The Act needs a parent's verifiable consent for anyone under 18. Clinics, mental health establishments and
          healthcare professionals are exempt only as far as needed to give the child health services and protect
          their health.
        </p>
        <p>Sending offers to a child patient's family, or using their photo, falls outside it.</p>
      </>
    ),
  },
  faqs: [
    { q: "Does patient care need consent every time?", a: "Not always. The Act lists situations where consent is not needed, including a medical emergency. Routine appointments and records normally rest on a notice and consent, so that is what we set up." },
    { q: "Can a patient ask us to delete their medical record?", a: "They can ask. You may keep what another law requires you to keep, such as medical records rules, and you delete the rest. Your request form explains this." },
    { q: "We are a two-doctor clinic. Does this apply?", a: "Yes. The Act has no minimum size." },
  ],
  closing: "Look after patients. We'll look after their data rules.",
};

const Clinics = () => <IndustryPage c={c} />;
export default Clinics;
