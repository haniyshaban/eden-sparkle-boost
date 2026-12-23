import { useState } from "react";
import { Link } from "react-router-dom";
import { Answer, Slider } from "@/components/tools/Controls";
import { ToolPage } from "@/components/tools/ToolPage";
import { RECEPTIONIST_FIRST_YEAR } from "@/lib/offers";

const pounds = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

const MissedCalls = () => {
  const [calls, setCalls] = useState(6);
  const [win, setWin] = useState(2);
  const [value, setValue] = useState(150);
  const [margin, setMargin] = useState(40);

  const jobs = (calls * win * 52) / 10;
  const sales = jobs * value;
  const profit = (sales * margin) / 100;
  const pays = profit > RECEPTIONIST_FIRST_YEAR;

  return (
    <ToolPage
      slug="missed-call-calculator"
      title="What do missed calls cost you?"
      intro="Move four sliders to match your business. Two weeks of your own call log beats any average."
      offer={{ text: "If the sum works, see what an AI receptionist would do for you.", label: "See how it works", to: "/ai-receptionist/" }}
      explain={
        <>
          <h2>How it is worked out</h2>
          <p>
            Missed calls a week, times the share you would have won, times the price of a job, times 52 weeks. Then the
            part that matters: what you keep after materials, fuel and wages.
          </p>
          <p>
            Only count callers you lose for good. In BT's September 2026 survey, three in four people said they try a
            business three times before giving up, so most missed calls are not lost jobs. More in{" "}
            <Link to="/blog/cost-of-missed-calls-uk/">what missed calls cost a UK small business</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "How do I find out how many calls I miss?", a: "Your phone provider's call log lists them. On a mobile, count the missed calls in your history for the last two weeks and halve it." },
        { q: "What should I put for the price of a job?", a: "The average bill for one job or visit. If customers usually come back, use what they spend in a year." },
        { q: "What is the cheapest fix?", a: "One person who rings every missed number back the same day. It costs nothing. If nobody can do that reliably, look at an answering service or an AI receptionist." },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-7">
          <Slider label="Calls you miss in a week" value={calls} display={`${calls}`} min={1} max={60} onChange={setCalls} />
          <Slider label="Out of 10, how many are jobs you lose for good?" value={win} display={`${win} in 10`} min={1} max={10} onChange={setWin} />
          <Slider label="Price of an average job" value={value} display={pounds(value)} min={20} max={2000} step={10} onChange={setValue} />
          <Slider label="What you keep from each £100 after costs" value={margin} display={pounds(margin)} min={5} max={100} step={5} onChange={setMargin} />
        </div>
        <Answer>
          <p className="text-on-deep/75">Profit you could be losing</p>
          <p className="mt-2 text-[clamp(3.4rem,11vw,6.5rem)] font-light leading-[0.95] tracking-[-0.055em] text-signal">{pounds(profit)}</p>
          <p className="mt-2 text-xl">a year, from {pounds(sales)} of work</p>
          <p className="mt-8 border-t border-on-deep/20 pt-5 leading-relaxed text-on-deep/85">
            Our cheapest AI receptionist costs {pounds(RECEPTIONIST_FIRST_YEAR)} in its first year, setup included, before tax.{" "}
            <strong className="font-medium text-on-deep">
              {pays ? `On these numbers it would leave you ${pounds(profit - RECEPTIONIST_FIRST_YEAR)} better off if it caught every one.` : "On these numbers it would not pay for itself. Ring people back the same day instead."}
            </strong>
          </p>
        </Answer>
      </div>
    </ToolPage>
  );
};
export default MissedCalls;
