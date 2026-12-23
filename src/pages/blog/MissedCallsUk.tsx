import { Link } from "react-router-dom";
import { Article, Source } from "@/components/Article";

const MissedCallsUk = () => (
  <Article
    sources={
      <>
        Sources:{" "}
        <Source href="https://newsroom.bt.com/ai-from-bt-launched-to-help-uk-firms-adopt-ai-with-confidence-targeting-37-billion-lost-through-missed-calls/">BT Business and Censuswide, 2026</Source>,{" "}
        <Source href="https://pressat.co.uk/releases/one-in-three-uk-consumers-will-call-a-competitor-if-a-business-fails-to-answer-the-phone-within-60-seconds-4230b0516a07ab26be312329d1b20678/">YouGov for Answer4u, 2026</Source> and{" "}
        <Source href="https://zadarma.com/en/blog/missed-calls-cost-research/">a review of the 411 Locals study</Source>. BT and Answer4u both sell call answering.
      </>
    }
  >
    <h2>What UK surveys found in 2026</h2>
    <ul>
      <li>
        <strong>67% of small and medium firms</strong> say they miss at least one call on an average day that they
        believe loses them business (BT, 1,500 decision makers).
      </li>
      <li>
        <strong>£1,597 a year</strong> is the average loss for firms with one to nine staff, by the owners' own
        estimates in the same survey.
      </li>
      <li>
        <strong>Three in four people</strong> say they try a business three times before giving up (BT, 2,000 adults). So
        most missed calls are not lost jobs.
      </li>
      <li>
        <strong>37% of UK adults</strong> would wait no more than 60 seconds before trying a competitor (YouGov, 2,046
        adults).
      </li>
    </ul>
    <p>These are what people say, not money anyone counted. Read them as a sign of the problem, not a bill.</p>

    <h2>The number to stop quoting</h2>
    <p>
      You will see "62% of calls to small businesses go unanswered" everywhere, often with a recent date on it. It
      comes from a January 2016 study of 85 businesses, and it counts voicemail as unanswered. It is old, small and
      not from the UK.
    </p>

    <h2>Work out your own</h2>
    <p>You need three numbers:</p>
    <ol>
      <li><strong>Missed calls a week.</strong> Your phone log has them.</li>
      <li><strong>How many you lose for good.</strong> Ring back 20 missed numbers and count who already hired someone else.</li>
      <li><strong>What you keep from a job.</strong> The bill, less materials, fuel and wages.</li>
    </ol>
    <p>
      Multiply them, then multiply by 52. A plumber who misses 6 calls a week, loses 1 of them for good and keeps £60 from a job is losing £3,120 a year. The <Link to="/tools/missed-call-calculator/">calculator</Link> does the sum for
      you.
    </p>

    <h2>Four ways to fix it, cheapest first</h2>
    <ol>
      <li><strong>Call back the same day.</strong> One person owns the list. Free, until you get busy.</li>
      <li><strong>An automatic text.</strong> "Sorry we missed you, what do you need?" Cheap, and it holds some callers.</li>
      <li><strong>An answering service.</strong> A real person takes a message, usually charged by the call or minute.</li>
      <li><strong>An AI receptionist.</strong> Answers at any hour and can book the job. Check that it says it is AI, and that it can pass urgent calls to you.</li>
    </ol>
    <p>
      Compare the yearly cost, setup included, with the profit on the jobs you would really save. Our own cheapest plan is
      £3,483 in its first year, so that plumber should stick with the callback list. A roofer losing two £3,000 jobs a
      year should not.
    </p>
  </Article>
);
export default MissedCallsUk;
