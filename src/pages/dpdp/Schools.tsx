import { IndustryPage, Tickbox, type IndustryContent } from "@/pages/dpdp/shared";

const Slip = () => (
  <div className="mx-auto max-w-md -rotate-1 rounded-[3px] bg-[#fff] p-6 text-[15px] leading-snug text-[#14201A] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] sm:p-8" role="img" aria-label="A parent consent slip with separate choices for class updates, photos and brochures">
    <p className="text-xl font-medium tracking-tight">Parent consent, 2027-28</p>
    <p className="mt-1 text-black/65">Student: Arjun M., Class 9</p>
    <div className="mt-5 space-y-3.5">
      <Tickbox on>Use my number for class and fee updates.</Tickbox>
      <Tickbox on>Share marks with the learning app used in class.</Tickbox>
      <Tickbox>Show my child in photos on the school's Instagram.</Tickbox>
      <Tickbox>Use my child's name or rank in brochures.</Tickbox>
    </div>
    <p className="mt-6 border-t border-black/15 pt-4">Change your mind at any time: the school office, or the link on our website.</p>
    <p className="mt-5 flex items-end gap-3">
      Signed <span className="flex-1 border-b border-black/40 pb-0.5 text-lg font-light italic">Kavya Menon, mother</span>
    </p>
  </div>
);

const c: IndustryContent = {
  title: "DPDP for schools and coaching centres.",
  intro: "Nearly everyone on your rolls is under 18, and the law is strictest about children's data. We set up parent consent, notices and records you can show.",
  picture: <Slip />,
  spotsTitle: "Where student data hides",
  spots: [
    { where: "Admission and enquiry forms", fix: "A notice for parents, consent you can prove, and no fields you don't use.", plan: "Starter" },
    { where: "Photos on Instagram and brochures", fix: "Separate parent consent, with a simple way to say stop.", plan: "Starter" },
    { where: "Class WhatsApp groups", fix: "One page for staff on numbers, photos and marks shared in groups.", plan: "Starter" },
    { where: "Learning and fee apps", fix: "A list of what each app holds, and the data terms each vendor contract needs.", plan: "Growth" },
    { where: "Old students' records", fix: "We set the rule for what to keep and for how long. You do the clearing out.", plan: "Your side" },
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
