import { OfferPage, mailto, type OfferContent } from "@/components/OfferPage";
import { usePageTitle } from "@/lib/site";

/* Swap each mailto for its online checkout link when ready */
const CHECKOUT = {
  starter: mailto("AI receptionist Starter plan", "I'd like to start the Starter plan.\n\nBusiness name:\nBusiness phone number:\nWebsite:"),
  pro: mailto("AI receptionist Pro plan", "I'd like to start the Pro plan.\n\nBusiness name:\nBusiness phone number:\nWebsite:"),
};

const content: OfferContent = {
  kicker: "AI receptionist for UK local businesses",
  title: "Never miss another customer call.",
  intro:
    "An AI receptionist that answers your business phone day and night, books appointments, answers common questions and texts you a summary of every call. Sign up online and we set it up for you in a week.",
  primaryCta: "Start from £249 a month",
  secondary: { label: "What it does", href: "#features" },
  heroCard: (
    <>
      <p className="text-6xl font-light tracking-tight">62%</p>
      <p className="mt-4 text-lg leading-snug">
        of calls to small businesses go unanswered at peak times or after hours.
      </p>
      <p className="mt-8 border-t border-paper/15 pt-6 text-sm text-paper/70">Source: BrightLocal, 2025</p>
    </>
  ),
  audience: {
    title: "Built for businesses that live on the phone",
    intro: "Every missed call is a customer who rings the next business on Google.",
    items: [
      "Dental and aesthetics clinics",
      "Plumbers, electricians and trades",
      "Letting and estate agents",
      "Salons and barbers",
      "Physios and vets",
      "Garages and MOT centres",
    ],
  },
  features: {
    id: "features",
    title: "What it does",
    items: [
      { title: "Answers every call", desc: "A natural, friendly voice picks up straight away, evenings and weekends too." },
      { title: "Books appointments", desc: "Checks your calendar and books the slot while the caller is still on the line." },
      { title: "Answers common questions", desc: "Prices, opening hours, location, parking: trained on your own business details." },
      { title: "Sends you a summary", desc: "A text or email after each call with who rang, what they wanted and what was booked." },
      { title: "Passes on urgent calls", desc: "Emergencies and important callers are transferred straight to you." },
      { title: "Keeps your number", desc: "Nothing to install. You forward calls and keep the number customers already know." },
    ],
  },
  steps: {
    title: "Live in 7 days",
    items: [
      { title: "Sign up and pay", desc: "Choose a plan and pay online. No sales call." },
      { title: "Fill in your details", desc: "Opening hours, prices, common questions and your calendar, in one online form." },
      { title: "We build and test", desc: "We email you a test number so you can ring it and try it." },
      { title: "Go live", desc: "Forward your calls and start catching the ones you used to miss." },
    ],
  },
  pricing: {
    title: "Less than a part-time receptionist",
    intro: "Monthly plans, no long contract.",
    plans: [
      {
        name: "Starter",
        tagline: "Never miss a call",
        price: "£249",
        unit: "per month",
        desc: "Answers calls, handles common questions, takes messages and sends summaries.",
        cta: { label: "Start Starter", href: CHECKOUT.starter },
      },
      {
        name: "Pro",
        tagline: "Answers and books",
        price: "£399",
        unit: "per month",
        desc: "Everything in Starter, plus calendar bookings, call transfers and CRM updates.",
        cta: { label: "Start Pro", href: CHECKOUT.pro },
        featured: true,
      },
      {
        name: "Setup",
        tagline: "Done for you in a week",
        price: "£495",
        unit: "one-time",
        desc: "We train it on your business, connect your calendar and send you a test number before go-live. Added to your first payment.",
      },
    ],
  },
  faqs: [
    {
      q: "Will callers know it's AI?",
      a: "It introduces itself as your virtual assistant. Most callers just want a quick answer or a booking, and it gives them one.",
    },
    { q: "What if it can't help?", a: "It takes a message or transfers the call to you, and you get the details straight away." },
    { q: "Do I need new phones or software?", a: "No. You keep your number and forward calls to it. We handle the setup." },
    { q: "Can I cancel?", a: "Yes. Plans are month to month." },
  ],
  closing: {
    title: "Stop missing calls next week",
    text: "Sign up online today and your AI receptionist is live within 7 days.",
    cta: "Choose your plan",
  },
};

const AiReceptionist = () => {
  usePageTitle("AI receptionist for UK small businesses | Eden Labs");
  return <OfferPage content={content} />;
};

export default AiReceptionist;
