import { Link } from "react-router-dom";
import { OfferPage, mailto, type OfferContent } from "@/components/OfferPage";
import { usePageTitle } from "@/lib/site";

/* Swap each mailto for its online checkout or upload form link when ready */
const CHECKOUT = {
  review: mailto(
    "Bid review",
    "I'd like a bid review.\n\nSolicitation number or link:\nDue date:\nCompany name:\n\nPlease attach the solicitation documents.",
  ),
  quote: mailto(
    "Proposal quote request",
    "I'd like a fixed quote for a full proposal.\n\nSolicitation number or link:\nDue date:\nCompany name:\n\nPlease attach the solicitation documents.",
  ),
  retainer: mailto("Proposal retainer", "I'd like to start the monthly proposal retainer.\n\nCompany name:\nServices we offer:"),
};

const INCLUDED = [
  "Solicitation review and compliance matrix",
  "Full written response to the evaluation criteria",
  "Required forms checklist and final QC",
  "Progress updates by email",
];

const content: OfferContent = {
  kicker: "For small businesses bidding on federal, state and local contracts",
  title: "Compliant, evaluator-ready proposals. Written for you.",
  intro:
    "We read the solicitation, build the compliance matrix and write the full response, so your team can keep delivering. Upload, pay online, get updates by email. No hourly billing, no sales calls.",
  primaryCta: "Upload your solicitation",
  secondary: { label: "How it works", href: "#how" },
  heroCard: (
    <>
      <p className="text-sm text-paper/70">Every full proposal includes</p>
      <ul className="mt-5 space-y-3">
        {INCLUDED.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-snug">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-light" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 border-t border-paper/15 pt-6 text-[15px] text-paper/80">
        RFPs, RFQs, ITBs, cooperative contracts and statewide vehicles.
      </p>
    </>
  ),
  features: {
    id: "services",
    title: "What we do",
    items: [
      { title: "Full proposal writing", desc: "Technical, management and past performance volumes, written to the evaluation criteria." },
      { title: "Bid or no-bid review", desc: "We check fit, requirements and risks before you spend time on a bid." },
      { title: "Compliance matrix and QC", desc: "Every requirement mapped, every form checked, before you submit." },
      { title: "Capability statements", desc: "A sharp one-page statement that buyers and primes actually read." },
      { title: "Contract vehicles", desc: "Responses for cooperative and statewide contracts that open years of work." },
      { title: "Opportunity search", desc: "We find solicitations that match your services, so you never miss a deadline." },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      { title: "Upload your solicitation", desc: "Send the RFP and your company details." },
      { title: "Get your price", desc: "Bid reviews are a fixed price. Full proposals get a fixed quote by email within 24 hours." },
      { title: "Pay online to start", desc: "We begin as soon as payment is in." },
      { title: "We write, you approve", desc: "Progress by email, one review round, final QC, then a submission-ready package." },
    ],
  },
  pricing: {
    title: "Fixed pricing",
    intro: "Final price for a full proposal depends on page limits and deadline. You always get the quote before we start.",
    plans: [
      {
        name: "Bid review",
        tagline: "Know if it's worth bidding",
        price: "$350",
        unit: "per solicitation",
        desc: "Go or no-go advice in 48 hours, plus a compliance matrix you can use either way.",
        cta: { label: "Buy bid review", href: CHECKOUT.review },
      },
      {
        name: "Full proposal",
        tagline: "Done for you, start to finish",
        pricePrefix: "from",
        price: "$3,500",
        unit: "",
        desc: "Full response, compliance matrix, required forms checklist and final QC.",
        cta: { label: "Request a fixed quote", href: CHECKOUT.quote },
        featured: true,
      },
      {
        name: "Monthly retainer",
        tagline: "Your outsourced bid team",
        price: "$2,500",
        unit: "per month",
        desc: "Two proposals a month, ongoing opportunity search and priority turnaround.",
        cta: { label: "Start retainer", href: CHECKOUT.retainer },
      },
    ],
    note: (
      <>
        Applying for a GSA Schedule?{" "}
        <Link to="/gsa-consulting" className="text-link text-ink">
          See our GSA Schedule services
        </Link>
        .
      </>
    ),
  },
  faqs: [
    {
      q: "What do you need from us?",
      a: "Company details, past performance, key staff resumes and your pricing. We send a checklist with the quote.",
    },
    {
      q: "How fast can you turn a proposal around?",
      a: "Standard turnaround is about 10 working days. Shorter deadlines are possible; tell us when you upload.",
    },
    { q: "Who owns the content?", a: "You do. Everything we write is yours to reuse on future bids." },
    {
      q: "Do you submit for us?",
      a: "We prepare a submission-ready package. You submit from your own portal account, with step-by-step instructions from us.",
    },
  ],
  closing: {
    title: "Got a solicitation with a deadline?",
    text: "Send it now. Bid reviews start the same day you pay.",
    cta: "Upload your solicitation",
  },
};

const ProposalWriting = () => {
  usePageTitle("Government proposal writing for small businesses | Eden Labs");
  return <OfferPage content={content} />;
};

export default ProposalWriting;
