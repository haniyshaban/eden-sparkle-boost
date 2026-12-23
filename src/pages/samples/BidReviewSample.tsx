import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { DocTable, Sheet } from "@/components/samples/Sheet";
import { orderLink } from "@/lib/offers";

const FACTORS: [string, number, number, string][] = [
  ["Technical approach", 40, 32, "You run this service already. Show the staffing plan."],
  ["Past performance", 30, 15, "Two of the three references are older than the five-year limit."],
  ["Price", 20, 14, "Last award was near your usual rate."],
  ["Local presence", 10, 8, "Your office is 40 minutes away."],
];
const MATRIX: [string, string, string, string][] = [
  ["3.2", "Contractor shall answer 90% of calls within 60 seconds", "Technical approach", "Can meet"],
  ["3.5", "Contractor shall provide on-site support within four hours", "Technical approach", "Can meet"],
  ["4.1", "Offeror must hold SOC 2 Type II or equivalent", "Mandatory", "Ask: does ISO 27001 count?"],
  ["5.3", "Three references for similar work in the last five years", "Past performance", "One missing"],
  ["6.1", "Technical volume shall not exceed 30 pages", "Format", "Note for writers"],
  ["7.4", "Forms A, C and F signed by an officer", "Forms", "Not started"],
];

const BidReviewSample = () => (
  <div className="min-h-screen">
    <Header cta={{ label: "Order a review", to: orderLink("bid-review") }} />
    <main id="main">
      <section className="page pb-12 pt-28 md:pt-36">
        <h1 className="heading-xl max-w-3xl">What a $350 bid review looks like.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">
          The county, the company and the numbers are made up. The format is what you get.
        </p>
      </section>
      <section className="bg-tint">
        <div className="page grid grid-cols-[minmax(0,1fr)] gap-6 py-10 md:py-16 lg:grid-cols-[1fr_1.3fr]">
          <div className="rounded-[3px] bg-deep p-7 text-on-deep sm:p-10">
            <p className="text-on-deep/75">IT help desk services, Example County</p>
            <p className="heading-lg mt-5">Bid, if you fix two things this week.</p>
            <ol className="mt-7 border-b border-on-deep/20">
              <li className="border-t border-on-deep/20 py-4">Get a third reference from the last five years, or team with someone who has one.</li>
              <li className="border-t border-on-deep/20 py-4">Ask the county whether ISO 27001 meets the SOC 2 requirement. If not, stop.</li>
            </ol>
            <dl className="mt-7 grid grid-cols-2 gap-5">
              {[["Questions due", "14 January"], ["Proposal due", "4 February, 2 pm ET"], ["Term", "3 years, 2 options"], ["Awarded on", "Best value"]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[15px] text-on-deep/70">{k}</dt>
                  <dd className="leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Sheet title="How it would be scored">
            <p>Our estimate if you bid today: 69 out of 100. With the reference fixed: 81.</p>
            <div className="space-y-4 pt-1">
              {FACTORS.map(([name, max, now, note]) => (
                <div key={name}>
                  <p className="flex justify-between gap-4 font-medium">
                    {name}
                    <span className="tabular-nums">
                      {now} of {max}
                    </span>
                  </p>
                  <div className="mt-1.5 h-4 bg-black/10" style={{ width: `${(max / 40) * 100}%` }}>
                    <div className={`h-full ${now / max < 0.6 ? "bg-signal" : "bg-sage"}`} style={{ width: `${(now / max) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-black/65">{note}</p>
                </div>
              ))}
            </div>
          </Sheet>

          <Sheet title="Compliance matrix, first page" className="lg:col-span-2">
            <DocTable
              head={["Section", "Requirement", "Counts towards", "Status"]}
              rows={MATRIX.map(([a, b, c, d]) => [
                a,
                b,
                c,
                <span key={a} className={d === "Can meet" || d.startsWith("Note") ? "" : "bg-signal/60 px-1"}>
                  {d}
                </span>,
              ])}
            />
            <p className="text-black/65">You get the whole matrix as a spreadsheet, yours to use whether or not we write the proposal.</p>
          </Sheet>

          <Sheet title="Questions to send the buyer">
            <ol className="list-decimal space-y-2 pl-5">
              <li>Will you accept ISO 27001 certification in place of SOC 2 Type II?</li>
              <li>Section 3.5 says four hours on site. Does that apply on weekends?</li>
              <li>Can past work as a subcontractor count as a reference?</li>
            </ol>
          </Sheet>
          <Sheet title="Risks we would price in">
            <ul className="list-disc space-y-2 pl-5">
              <li>Weekend cover, if the answer to question 2 is yes.</li>
              <li>A 60-day transition, unpaid, in section 8.</li>
              <li>Late-response credits of up to 5% of the monthly fee.</li>
            </ul>
          </Sheet>
        </div>
      </section>
      <section className="bg-deep text-on-deep">
        <div className="page py-16 md:py-24">
          <h2 className="heading-lg max-w-2xl">Know before you spend three weeks writing.</h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to={orderLink("bid-review")} className="btn-signal">
              Order a bid review, $350
            </Link>
            <Link to="/tools/bid-no-bid/" className="text-link">
              Score it yourself, free
            </Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
export default BidReviewSample;
