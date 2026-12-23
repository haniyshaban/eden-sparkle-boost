import { useState } from "react";
import { Link } from "react-router-dom";
import { Answer, Dial, PrintAnswers, PrintHeading, Question } from "@/components/tools/Controls";
import { ToolPage } from "@/components/tools/ToolPage";
import { track } from "@/lib/consent";

const QUESTIONS = [
  { text: "Do you meet every mandatory requirement: licences, certifications, years in business, insurance?", options: ["Yes, checked", "Not sure yet", "No"], weight: 20, risk: "Mandatory requirements", advice: "Check these first. Missing one usually means your bid is rejected without being scored." },
  { text: "Have you done similar work in the last five years?", options: ["Three or more times", "Once or twice", "Never"], weight: 16, risk: "Past performance", advice: "Find a teaming partner with the experience, or bid as their subcontractor." },
  { text: "Did you know about this before it was published?", options: ["Yes, we know the buyer", "We heard about it", "No"], weight: 12, risk: "Late to the party", advice: "Someone else may have shaped the requirements. Look for terms that fit only one company." },
  { text: "Who does the work now?", options: ["Nobody, or they're leaving", "Don't know", "A strong incumbent"], weight: 12, risk: "The incumbent", advice: "Ask for the current contract and price. You need a clear reason for the buyer to switch." },
  { text: "Can you hit a winning price and still make money?", options: ["Yes", "It'll be tight", "No, or don't know"], weight: 14, risk: "Price", advice: "Look up past award prices for this buyer before you write a word." },
  { text: "Are the people you would name available?", options: ["Yes, all of them", "Some of them", "No"], weight: 10, risk: "People", advice: "Named staff are often scored. Get commitment letters early or change the team." },
  { text: "How many working days until it is due?", options: ["15 or more", "7 to 14", "Fewer than 7"], weight: 8, risk: "Time", advice: "Rushed bids miss requirements. If you go, cut scope elsewhere and build the compliance matrix on day one." },
  { text: "Is the contract worth the effort of bidding?", options: ["Clearly", "Roughly even", "Not really"], weight: 8, risk: "Value", advice: "A full proposal takes weeks of senior time. Put those weeks into a better fit." },
];

const BidNoBid = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const count = Object.keys(answers).length;
  const done = count === QUESTIONS.length;
  const score = Math.round(QUESTIONS.reduce((s, q, i) => s + q.weight * (answers[i] === 0 ? 1 : answers[i] === 1 ? 0.5 : 0), 0));
  // Some answers settle it whatever the total says
  const stop = answers[0] === 2;
  const checkFirst = answers[0] === 1;
  const dealBreakers = [1, 4, 7].filter((i) => answers[i] === 2).length; // no past work, no winning price, not worth it
  const headwinds = [2, 3, 5, 6].filter((i) => answers[i] === 2).length; // late, strong incumbent, no team, no time
  const risks = QUESTIONS.map((q, i) => ({ ...q, a: answers[i] })).filter((q) => q.a > 0).sort((x, y) => y.a * y.weight - x.a * x.weight).slice(0, 4);
  const call = stop
    ? "Don't bid."
    : dealBreakers >= 2 || dealBreakers + headwinds >= 3 || score < 50
      ? "Let this one go."
      : checkFirst
        ? "Check the mandatory requirements before anything else."
        : dealBreakers || headwinds >= 2 || score < 75
          ? "Bid only if you can fix the risks below."
          : "Bid.";

  const answer = (i: number, v: number) => {
    const next = { ...answers, [i]: v };
    if (!done && Object.keys(next).length === QUESTIONS.length) track("tool_complete", { tool: "bid-no-bid" });
    setAnswers(next);
  };

  return (
    <ToolPage
      slug="bid-no-bid"
      title="Should you bid on this one?"
      intro="Eight questions to answer before you spend weeks on a government proposal. The best bid teams say no more often than they say yes."
      offer={{ text: "Want a second opinion? We review the solicitation and give a clear go or no-go in 48 hours, for $350.", label: "See the bid review", to: "/proposal-writing/" }}
      explain={
        <>
          <h2>How the score works</h2>
          <p>
            Each answer carries a weight. Mandatory requirements, past performance and price count most, because those
            are where bids are usually lost. Failing a mandatory requirement ends it, whatever the score.
          </p>
          <p>
            70 or more is a good fit. 50 to 69 means there is something to fix first. Under 50, the same effort is
            better spent elsewhere. If you do bid, start with a{" "}
            <Link to="/blog/rfp-compliance-matrix/">compliance matrix</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "Do you see my answers?", a: "No. The score is worked out in your browser and nothing is sent to us." },
        { q: "Does this work for state and local bids?", a: "Yes. The questions hold for federal, state, local and cooperative contracts." },
        { q: "We have never won a government contract. Should we bid?", a: "Start as a subcontractor or on smaller local bids to build past performance. Going straight for a large contract with none is rarely worth it." },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="no-print border-b border-ink/20">
          {QUESTIONS.map((q, i) => (
            <Question key={q.text} number={i + 1} text={q.text} options={q.options} value={answers[i]} onChange={(v) => answer(i, v)} />
          ))}
        </div>
        <div>
          <div className="lg:sticky lg:top-24">
            <Answer>
              {done ? (
                <>
                  <PrintHeading title="Bid or no-bid scorecard" />
                  <Dial score={score} label="Fit" />
                  <p className="heading-md mt-5">{call}</p>
                  {risks.length > 0 && (
                    <ul className="mt-6">
                      {risks.map((r) => (
                        <li key={r.risk} className="border-t border-on-deep/20 py-3">
                          <p className="font-medium">{r.risk}</p>
                          <p className="mt-0.5 text-[15px] leading-snug text-on-deep/75">{r.advice}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                  <PrintAnswers rows={QUESTIONS.map((q, k) => [q.text, q.options[answers[k]]])} />
                  <button type="button" onClick={() => window.print()} className="btn-outline-deep no-print mt-5 w-full">
                    Print or save as PDF
                  </button>
                </>
              ) : (
                <>
                  <p className="text-6xl font-light tracking-tighter">
                    {count}
                    <span className="text-on-deep/50"> of {QUESTIONS.length}</span>
                  </p>
                  <p className="mt-3 text-on-deep/75">Answer all eight to see your score and the risks to deal with.</p>
                </>
              )}
            </Answer>
          </div>
        </div>
      </div>
    </ToolPage>
  );
};
export default BidNoBid;
