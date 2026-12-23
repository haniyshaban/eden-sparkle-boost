import { useState } from "react";
import { Link } from "react-router-dom";
import { Answer, Slider } from "@/components/tools/Controls";
import { ToolPage } from "@/components/tools/ToolPage";

const pounds = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

const MissedCalls = () => {
  const [calls, setCalls] = useState(8);
  const [win, setWin] = useState(3);
  const [value, setValue] = useState(120);

  const lost = (calls * win) / 10;
  const year = lost * 52 * value;
  const breakEven = Math.max(1, Math.ceil(249 / value));

  return (
    <ToolPage
      slug="missed-call-calculator"
      title="What do missed calls cost you?"
      intro="Move three sliders to match your business. Use your own call log if you can: two weeks of it beats any average."
      offer={{ text: "Our AI receptionist answers every call from £249 a month.", label: "See how it works", to: "/ai-receptionist/" }}
      explain={
        <>
          <h2>How it is worked out</h2>
          <p>
            Missed calls a week, times the share that would have become customers, times what a customer is worth, times
            52 weeks. That is all. It leaves out repeat business and word of mouth, which would push the figure up, and
            callers who try again, which would pull it down.
          </p>
          <p>
            A BT Business survey of 1,500 small and medium UK firms in September 2026 put the average loss at £1,597 a
            year for firms with one to nine staff, based on owners' own estimates. Yours may be very different. We go
            through the evidence in <Link to="/blog/cost-of-missed-calls-uk/">what missed calls cost a UK small business</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "How do I find out how many calls I miss?", a: "Your phone provider's call log lists them. On a mobile, count the missed calls in your history for the last two weeks and halve it." },
        { q: "What should I put for customer value?", a: "The average bill for one job or visit. If customers usually come back, use what they spend in a year." },
        { q: "What is the cheapest fix?", a: "One person who rings every missed number back the same day. It costs nothing. If nobody can do that reliably, look at an answering service or an AI receptionist." },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-8">
          <Slider label="Calls you miss in a week" value={calls} display={`${calls}`} min={1} max={60} onChange={setCalls} />
          <Slider label="Out of 10, how many would have become customers?" value={win} display={`${win} in 10`} min={1} max={10} onChange={setWin} />
          <Slider label="What a new customer is worth" value={value} display={pounds(value)} min={20} max={2000} step={10} onChange={setValue} />
        </div>
        <Answer>
          <p className="text-on-deep/75">You could be losing</p>
          <p className="mt-2 text-[clamp(3.6rem,11vw,6.5rem)] font-light leading-[0.95] tracking-[-0.055em] text-signal">{pounds(year)}</p>
          <p className="mt-2 text-xl">a year, or {pounds(year / 12)} a month</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-on-deep/20 pt-5">
            <div>
              <dt className="text-[15px] leading-snug text-on-deep/75">Customers lost a year</dt>
              <dd className="text-2xl font-light tabular-nums">{Math.round(lost * 52).toLocaleString("en-GB")}</dd>
            </div>
            <div>
              <dt className="text-[15px] leading-snug text-on-deep/75">Customers a month that would pay for a £249 receptionist</dt>
              <dd className="text-2xl font-light tabular-nums">{breakEven}</dd>
            </div>
          </dl>
        </Answer>
      </div>
    </ToolPage>
  );
};
export default MissedCalls;
