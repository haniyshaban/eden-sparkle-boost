import { IndustryPage, type IndustryContent } from "@/pages/dpdp/shared";

const c: IndustryContent = {
  consent: [
    { ask: "Use my number for class updates", log: "Class updates" },
    { ask: "Show my child's photo on Instagram", log: "Photo on Instagram" },
  ],
  title: "DPDP for schools and coaching centres.",
  intro: "Nearly everyone on your rolls is under 18, and the law is strictest about children's data. We set up parent consent, notices and records in 7 working days.",
  spotsTitle: "Where student data hides",
  spots: [
    { where: "Admission and enquiry forms", fix: "A notice for parents, consent you can prove, and no fields you don't use." },
    { where: "Class WhatsApp groups", fix: "A policy for numbers, photos and marks shared in groups." },
    { where: "Photos on Instagram and brochures", fix: "Separate parent consent, with a simple way to say stop." },
    { where: "Learning and fee apps", fix: "Data terms with each vendor, and a list of what each one holds." },
    { where: "Old students' records", fix: "A clear rule on what to keep, for how long, and when to delete." },
  ],
  watch: {
    title: "The school exemption is smaller than it sounds.",
    body: (
      <>
        <p>
          Educational institutions may track and monitor students without parent consent only for educational
          activities or for the safety of enrolled children.
        </p>
        <p>
          Marketing, public photos and sharing with outside companies are not covered. For those you need a parent's
          verifiable consent. Advertising targeted at children is not allowed.
        </p>
      </>
    ),
  },
  faqs: [
    { q: "What counts as a child?", a: "Anyone under 18. That includes most coaching students." },
    { q: "How do we get verifiable consent from a parent?", a: "You check that the person agreeing as the parent is an identifiable adult, using details you already hold or ones they give you. We build this into your admission form." },
    { q: "What about CCTV and bus tracking?", a: "The rules allow location tracking of enrolled children for their safety during travel to and from school. Say so in your notice." },
  ],
  closing: "Give parents a straight answer about their child's data.",
};

const Schools = () => <IndustryPage c={c} />;
export default Schools;
