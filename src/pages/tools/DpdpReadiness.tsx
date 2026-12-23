import { useState } from "react";
import { Link } from "react-router-dom";
import { Answer, Dial, Question } from "@/components/tools/Controls";
import { ToolPage } from "@/components/tools/ToolPage";
import { track } from "@/lib/consent";

const QUESTIONS = [
  { text: "We have a written list of the personal data we hold and where it is kept.", weight: 10, fix: "Map your data", how: "List each place data comes in, what you collect, why, where it is stored and who can see it." },
  { text: "We only ask for details we actually use.", weight: 8, fix: "Drop fields you don't use", how: "If you can't say what a field is for, remove it from the form." },
  { text: "People see a plain-language notice before or when they give us their data.", weight: 14, fix: "Write a privacy notice", how: "Say what you collect, why, how to withdraw consent, how to use their rights and how to complain to the Board." },
  { text: "They agree by a clear action, such as ticking an empty box.", weight: 14, fix: "Ask for consent properly", how: "Use unticked boxes, one for each purpose. Being a customer is not agreement to marketing." },
  { text: "We can prove who agreed, to what and when.", weight: 10, fix: "Keep consent records", how: "Store the person, the purpose, the wording they saw and the time." },
  { text: "Someone can withdraw consent as easily as they gave it.", weight: 8, fix: "Make leaving easy", how: "If joining took one tap, leaving should take one tap." },
  { text: "People can ask to see, correct or delete their data, and we answer within 90 days.", weight: 8, fix: "Add a request form", how: "One form, one person responsible, and a date to answer by." },
  { text: "Access is limited by role, and we keep backups and activity logs.", weight: 14, fix: "Tighten security", how: "Separate logins, access by role, encryption or masking, backups, and logs kept for at least a year. This carries the largest penalty." },
  { text: "We know what to do if data leaks, including telling people and the Board.", weight: 8, fix: "Write a breach plan", how: "Tell affected people and the Data Protection Board without delay, with a full report within 72 hours." },
  { text: "Contracts with companies that handle our data cover security.", weight: 6, fix: "Update vendor contracts", how: "Couriers, payment gateways, CRMs, agencies and cloud hosts all need security terms." },
];
const OPTIONS = ["Yes", "Partly", "Not yet"];

const verdict = (score: number) =>
  score >= 85 ? "Nearly there." : score >= 55 ? "A good start, with real gaps." : score >= 25 ? "Early days. There is time to fix this." : "Start now. Most of this is still to do.";

const DpdpReadiness = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [children, setChildren] = useState(false);
  const count = Object.keys(answers).length;
  const done = count === QUESTIONS.length;
  const score = Math.round(QUESTIONS.reduce((sum, q, i) => sum + (answers[i] === 0 ? q.weight : answers[i] === 1 ? q.weight / 2 : 0), 0));
  const gaps = QUESTIONS.map((q, i) => ({ ...q, i, a: answers[i] }))
    .filter((q) => q.a > 0)
    .sort((x, y) => y.weight * y.a - x.weight * x.a);

  const answer = (i: number, value: number) => {
    const next = { ...answers, [i]: value };
    if (!done && Object.keys(next).length === QUESTIONS.length) track("tool_complete", { tool: "dpdp-readiness" });
    setAnswers(next);
  };

  return (
    <ToolPage
      slug="dpdp-readiness-check"
      title="How ready are you for the DPDP Act?"
      intro="Ten statements. Pick the honest answer for each and see what to fix first. The main duties start on 13 May 2027."
      offer={{ text: "We can close these gaps for you in 7 working days, from ₹19,999.", label: "See the DPDP kit", to: "/dpdp/" }}
      explain={
        <>
          <h2>How the score works</h2>
          <p>
            Each statement maps to a duty in the Digital Personal Data Protection Act 2023 or the DPDP Rules 2025. The
            ones with the heaviest penalties, or that everything else depends on, count for more. "Partly" gets half.
          </p>
          <p>
            It is a guide to where to spend your time, not a legal opinion. The full list is in our{" "}
            <Link to="/blog/dpdp-compliance-checklist/">DPDP compliance checklist</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "Do you keep my answers?", a: "No. The score is worked out in your browser and nothing is sent to us." },
        { q: "What score do I need?", a: "The law has no pass mark. Aim to answer yes to all ten before 13 May 2027, starting with the first items on your list." },
        { q: "We are very small. Does this still apply?", a: <>Yes. The Act sets no minimum size. See <Link to="/blog/does-dpdp-act-apply-to-small-business/" className="text-link text-ink">does the DPDP Act apply to me</Link>.</> },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="no-print border-b border-ink/20">
          {QUESTIONS.map((q, i) => (
            <Question short key={q.text} number={i + 1} text={q.text} options={OPTIONS} value={answers[i]} onChange={(v) => answer(i, v)} />
          ))}
          <label className="choice mb-6">
            <input type="checkbox" checked={children} onChange={() => setChildren(!children)} />
            We hold data about people under 18
          </label>
        </div>
        <div>
          <div className="lg:sticky lg:top-24">
            <Answer>
              {done ? (
                <>
                  <Dial score={score} label="Readiness" />
                  <p className="heading-md mt-5">{verdict(score)}</p>
                  {gaps.length > 0 ? (
                    <>
                      <p className="mt-6 text-on-deep/75">Fix in this order</p>
                      <ol className="mt-2">
                        {gaps.map((g) => (
                          <li key={g.i} className="border-t border-on-deep/20 py-3">
                            <p className="font-medium">{g.fix}</p>
                            <p className="mt-0.5 text-[15px] leading-snug text-on-deep/75">{g.how}</p>
                          </li>
                        ))}
                      </ol>
                    </>
                  ) : (
                    <p className="mt-4 text-on-deep/80">You have all ten in place. Review them once a year.</p>
                  )}
                  {children && (
                    <p className="mt-3 rounded-lg bg-signal px-4 py-3 text-[15px] leading-snug text-signal-ink">
                      Under-18s: you also need a parent's verifiable consent, with narrow exceptions for clinics, schools and childcare.
                    </p>
                  )}
                  <button type="button" onClick={() => window.print()} className="btn-outline-deep no-print mt-6 w-full">
                    Print or save as PDF
                  </button>
                </>
              ) : (
                <>
                  <p className="text-6xl font-light tracking-tighter">
                    {count}
                    <span className="text-on-deep/50"> of {QUESTIONS.length}</span>
                  </p>
                  <p className="mt-3 text-on-deep/75">Answer all ten to see your score and your fix list here.</p>
                </>
              )}
            </Answer>
          </div>
        </div>
      </div>
    </ToolPage>
  );
};
export default DpdpReadiness;
