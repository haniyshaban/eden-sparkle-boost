import { OfferPage, type OfferContent } from "@/components/OfferPage";
import { CallDemo } from "@/components/demos/CallDemo";

const content: OfferContent = {
  title: "Never miss another customer call.",
  intro:
    "An AI receptionist that picks up day and night, books appointments, answers common questions and sends you a summary of every call. For UK businesses, live in a week.",
  primaryCta: "From £249 a month",
  secondary: { label: "What it does", href: "#features" },
  demo: <CallDemo choose />,
  demoClass: "bg-mint/50",
  fact: {
    figure: "67%",
    text: "of small and medium UK firms say they miss at least one call on an average day that they believe loses them business.",
    source: (
      <>
        <a
          href="https://newsroom.bt.com/ai-from-bt-launched-to-help-uk-firms-adopt-ai-with-confidence-targeting-37-billion-lost-through-missed-calls/"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          BT Business and Censuswide
        </a>
        , 1,500 decision makers, September 2026
      </>
    ),
  },
  audience: {
    title: "Built for businesses that live on the phone",
    items: ["Dental and aesthetics clinics", "plumbers and electricians", "letting agents", "salons and barbers", "physios and vets", "garages and MOT centres"],
  },
  features: {
    title: "What it does",
    items: [
      { title: "Answers every call", desc: "A natural voice picks up straight away, evenings and weekends too." },
      { title: "Books the slot", desc: "Checks your calendar and books while the caller is on the line." },
      { title: "Knows your business", desc: "Prices, hours, location and parking, from your own details." },
      { title: "Sends a summary", desc: "Who rang, what they wanted and what was booked, by text or email." },
      { title: "Passes on urgent calls", desc: "Emergencies and important callers go straight to you." },
      { title: "Keeps your number", desc: "Nothing to install. You forward calls to it." },
    ],
  },
  steps: {
    title: "Live in 7 days",
    items: [
      { title: "Choose a plan", desc: "Order online. No sales call." },
      { title: "Tell us how you answer", desc: "Hours, prices, common questions and your calendar, in one form." },
      { title: "Ring it yourself", desc: "We build it and email you a test number to try." },
      { title: "Forward your calls", desc: "And start catching the ones you used to miss." },
    ],
  },
  pricing: {
    title: "Less than a part-time receptionist",
    intro: "Month to month, no long contract. Setup is £495, added to your first payment: we train it on your business, connect your calendar and send you a test number.",
    plans: [
      { offer: "receptionist-starter", tagline: "Never miss a call", desc: "Answers calls, handles common questions, takes messages and sends summaries.", cta: "Order Starter" },
      { offer: "receptionist-pro", tagline: "Answers and books", desc: "Everything in Starter, plus calendar bookings, call transfers and CRM updates.", cta: "Order Pro", featured: true },
    ],
  },
  faqs: [
    { q: "Will callers know it's AI?", a: "Yes. It introduces itself as your virtual assistant. Most callers just want a quick answer or a booking, and it gives them one." },
    { q: "What if it can't help?", a: "It takes a message or transfers the call to you, and you get the details straight away." },
    { q: "Do I need new phones or software?", a: "No. You keep your number and forward calls to it. We handle the setup." },
    { q: "Can I cancel?", a: "Yes. Plans are month to month." },
  ],
  tool: { text: "What are missed calls costing you now? Three sliders will tell you.", label: "Open the calculator", to: "/tools/missed-call-calculator/" },
  closing: "Stop missing calls by this time next week.",
};

const AiReceptionist = () => <OfferPage content={content} />;
export default AiReceptionist;
