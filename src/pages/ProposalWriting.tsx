import { Link } from "react-router-dom";
import { OfferPage, Steps, type OfferContent } from "@/components/OfferPage";
import { MatrixDemo } from "@/components/demos/MatrixDemo";
import { OFFERS, orderLink } from "@/lib/offers";

const SCORES: [string, number, number][] = [["Technical approach", 32, 40], ["Past performance", 15, 30], ["Price", 14, 20], ["Local presence", 8, 10]];

/** The top of the sample review, small */
const ReviewPeek = () => (
  <section className="bg-deep text-on-deep">
    <div className="page grid items-center gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-2">
      <div>
        <h2 className="heading-lg">Read a finished review before you buy one.</h2>
        <p className="mt-5 max-w-md leading-relaxed text-on-deep/80">A clear go or no-go, how you would score, every requirement mapped, and what to ask the buyer.</p>
        <Link to="/proposal-writing/sample-review/" className="btn-signal mt-8">
          See the sample
        </Link>
      </div>
      <div className="rotate-1 rounded-[3px] bg-[#fff] p-6 text-[15px] leading-snug text-[#14201A] sm:p-9" aria-hidden="true">
        <p className="text-black/60">IT help desk services, Example County</p>
        <p className="mt-2 text-[1.7rem] font-light leading-[1.05] tracking-tight sm:text-4xl">Bid, if you fix two things this week.</p>
        <div className="mt-6 space-y-3">
          {SCORES.map(([name, now, max]) => (
            <div key={name}>
              <p className="flex justify-between">
                {name}
                <span className="tabular-nums">
                  {now} of {max}
                </span>
              </p>
              <div className="mt-1 h-3 bg-black/10" style={{ width: `${(max / 40) * 100}%` }}>
                <div className={`h-full ${now / max < 0.6 ? "bg-signal" : "bg-sage"}`} style={{ width: `${(now / max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const content: OfferContent = {
  title: "Government bids that miss nothing.",
  intro: "We read the solicitation, map every requirement and write the response, so your team can keep delivering. For small businesses bidding on US federal, state and local contracts.",
  primaryCta: "Bid review, $350",
  secondary: { label: "See a sample review", to: "/proposal-writing/sample-review/" },
  demo: <MatrixDemo stack />,
  sections: <ReviewPeek />,
  pricing: (
    <>
      <h2 className="heading-lg max-w-2xl">Start small, or hand over the whole thing.</h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
        {(
          [
            ["bid-review", "Should you bid at all?", ["Go or no-go, with reasons", "Estimated score by factor", "Full compliance matrix, as a spreadsheet", "Questions to send the buyer"], "Within 48 hours of getting your documents.", "Order a bid review"],
            ["full-proposal", "Written, checked and ready to submit.", ["Everything in the bid review", "Technical, management and past performance volumes", "Required forms checklist", "One round of your comments, then a final check", "You own the text and can reuse it"], "About 10 working days. Tell us if yours is shorter.", "Get a fixed quote"],
          ] as const
        ).map(([key, line, list, time, cta], i) => (
          <div key={key} className={`flex flex-col rounded-[2rem] p-7 sm:p-10 ${i ? "bg-tint" : "bg-surface"}`}>
            <h3 className="text-xl font-medium">{OFFERS[key].plan}</h3>
            <p className="mt-3 text-[clamp(2.6rem,6vw,3.6rem)] font-light leading-none tracking-[-0.045em]">{OFFERS[key].price}</p>
            <p className="mt-2 text-graphite">{OFFERS[key].unit}</p>
            <p className="mt-6 text-lg leading-snug">{line}</p>
            <ul className="mb-6 mt-4 leading-snug">
              {list.map((l) => (
                <li key={l} className="border-t border-ink/15 py-2.5">
                  {l}
                </li>
              ))}
            </ul>
            <p className="mb-7 text-graphite">{time}</p>
            <Link to={orderLink(key)} className="btn-ink mt-auto self-start">
              {cta}
            </Link>
          </div>
        ))}
      </div>
      <p className="mt-7 max-w-2xl leading-relaxed text-graphite">
        Bidding every month? Say so when you order and we'll quote for a run of bids. Applying for a GSA Schedule?{" "}
        <Link to="/gsa-consulting/" className="text-link text-ink">
          That's a separate service
        </Link>
        .
      </p>
    </>
  ),
  after: (
    <Steps
      title="From solicitation to submission"
      items={[
        { title: "Send the solicitation", desc: "The link or the files, plus your company details." },
        { title: "Get your price", desc: "Reviews are fixed. Proposals get a quote within one working day." },
        { title: "We write", desc: "Progress by email, then one round of your comments." },
        { title: "You submit", desc: "From your own portal account, with step-by-step instructions." },
      ]}
    />
  ),
  faqs: [
    { q: "What do you need from us?", a: "Company details, past performance, key staff resumes and your pricing. We send a checklist with the quote." },
    { q: "Can you guarantee a win?", a: "No. The buyer decides. We make sure you are not thrown out for something avoidable, and that the points you can win are easy to find." },
    { q: "Do you keep our information private?", a: "Yes. What you send is used for your bid only." },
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
  closing: { title: "Got a deadline? Send it now.", label: "Order a bid review", to: orderLink("bid-review") },
};

const ProposalWriting = () => <OfferPage content={content} />;
export default ProposalWriting;
