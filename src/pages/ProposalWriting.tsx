import { Link } from "react-router-dom";
import { OfferPage, type OfferContent } from "@/components/OfferPage";
import { MatrixDemo } from "@/components/demos/MatrixDemo";

const content: OfferContent = {
  title: "Government bids that miss nothing.",
  intro:
    "We read the solicitation, map every requirement and write the full response, so your team can keep delivering. For small businesses bidding on US federal, state and local contracts.",
  primaryCta: "Bid review, $350",
  secondary: { label: "How it works", href: "#how" },
  demo: <MatrixDemo stack />,
  features: {
    title: "What we do",
    items: [
      { title: "Full proposals", desc: "Technical, management and past performance volumes, written to the evaluation criteria." },
      { title: "Bid reviews", desc: "Fit, requirements and risks, before you spend time on a bid." },
      { title: "Compliance checks", desc: "Every requirement mapped and every form checked before you submit." },
      { title: "Capability statements", desc: "One sharp page that buyers and primes actually read." },
      { title: "Contract vehicles", desc: "Cooperative and statewide contracts that open years of work." },
      { title: "Opportunity search", desc: "Solicitations that match what you do, sent to you." },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      { title: "Send the solicitation", desc: "The link or the files, plus your company details." },
      { title: "Get your price", desc: "Bid reviews are fixed. Full proposals get a fixed quote within 24 hours." },
      { title: "We write", desc: "Progress by email and one round of your comments." },
      { title: "You submit", desc: "A submission-ready package with step-by-step instructions." },
    ],
  },
  pricing: {
    title: "Fixed prices, no hourly billing",
    intro: "A full proposal's price depends on page limits and deadline. You always get the quote before we start.",
    plans: [
      { offer: "bid-review", tagline: "Know if it's worth bidding", desc: "Go or no-go advice in 48 hours, plus a compliance matrix you can use either way.", cta: "Order a bid review" },
      { offer: "full-proposal", tagline: "Done for you, start to finish", desc: "Full response, compliance matrix, required forms checklist and final quality check.", cta: "Get a fixed quote", featured: true },
      { offer: "proposal-retainer", tagline: "Your outsourced bid team", desc: "Two proposals a month, ongoing opportunity search and priority turnaround.", cta: "Start a retainer" },
    ],
    note: (
      <>
        Applying for a GSA Schedule?{" "}
        <Link to="/gsa-consulting/" className="text-link text-ink">
          See our GSA Schedule services
        </Link>
        .
      </>
    ),
  },
  faqs: [
    { q: "What do you need from us?", a: "Company details, past performance, key staff resumes and your pricing. We send a checklist with the quote." },
    { q: "How fast can you turn a proposal around?", a: "Standard turnaround is about 10 working days. Shorter deadlines are possible: tell us when you order." },
    { q: "Who owns the content?", a: "You do. Everything we write is yours to reuse on future bids." },
    { q: "Do you submit for us?", a: "We prepare a submission-ready package. You submit from your own portal account, with step-by-step instructions from us." },
    {
      q: "What is a compliance matrix?",
      a: (
        <>
          A table that lists every requirement in the solicitation and where your proposal answers it.{" "}
          <Link to="/blog/rfp-compliance-matrix/" className="text-link text-ink">
            Here is how to build one
          </Link>
          .
        </>
      ),
    },
  ],
  tool: { text: "Not sure it's worth bidding? Score it in two minutes.", label: "Open the scorecard", to: "/tools/bid-no-bid/" },
  closing: "Got a deadline? Send it now.",
};

const ProposalWriting = () => <OfferPage content={content} />;
export default ProposalWriting;
