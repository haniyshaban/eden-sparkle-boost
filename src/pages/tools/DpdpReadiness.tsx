import { useState } from "react";
import { Link } from "react-router-dom";
import { Answer, Dial, PrintAnswers, PrintHeading, Question } from "@/components/tools/Controls";
import { ToolPage } from "@/components/tools/ToolPage";
import { track } from "@/lib/consent";

type Item = { text: string; weight: number; fix: string; how: string; kit: boolean; critical?: boolean };

/* Weights follow the maximum penalties in the Schedule to the Act: security 250 crore, breach reporting and
   children 200 crore, everything else 50 crore. `kit` says whether the DPDP kit covers it. */
const QUESTIONS: Item[] = [
  { text: "We have a written list of the personal data we hold and where it is kept.", weight: 8, kit: true, fix: "Map your data", how: "List each place data comes in, what you collect, why, where it is stored and who can see it." },
  { text: "We only ask for details we actually use.", weight: 4, kit: true, fix: "Drop fields you don't use", how: "If you can't say what a field is for, remove it from the form." },
  { text: "People see a plain-language notice before or when they give us their data.", weight: 12, kit: true, fix: "Write a privacy notice", how: "Say what you collect, why, how to withdraw consent, how to use their rights and how to complain to the Board." },
  { text: "They agree by a clear action, such as ticking an empty box.", weight: 12, kit: true, fix: "Ask for consent properly", how: "Use unticked boxes, one for each purpose. Being a customer is not agreement to marketing." },
  { text: "We can prove who agreed, to what and when.", weight: 8, kit: true, fix: "Keep consent records", how: "Store the person, the purpose, the wording they saw and the time." },
  { text: "Someone can withdraw consent as easily as they gave it.", weight: 6, kit: true, fix: "Make leaving easy", how: "If joining took one tap, leaving should take one tap." },
  { text: "People can ask to see, correct or delete their data, and we answer within 90 days.", weight: 7, kit: true, fix: "Add a request form", how: "One form, one person responsible, and a date to answer by." },
  { text: "Access is limited by role, and we keep backups and activity logs.", weight: 22, kit: false, critical: true, fix: "Tighten security", how: "Separate logins, access by role, encryption or masking, backups, and logs kept for at least a year. This carries the largest penalty." },
  { text: "We know what to do if data leaks, including telling people and the Board.", weight: 16, kit: true, critical: true, fix: "Write a breach plan", how: "Tell affected people and the Data Protection Board without delay, with a full report within 72 hours." },
  { text: "Contracts with companies that handle our data cover security.", weight: 5, kit: false, fix: "Update vendor contracts", how: "Couriers, payment gateways, CRMs, agencies and cloud hosts all need security terms. Growth includes a checklist." },
];
const CHILDREN: Item = { text: "For anyone under 18, we get a parent's verifiable consent first.", weight: 16, kit: true, critical: true, fix: "Get parents' consent", how: "Check that the person agreeing is an identifiable adult. Clinics, schools and childcare have narrow exceptions." };
const OPTIONS = ["Yes", "Partly", "Not yet"];

const verdict = (score: number, critical: string[]) => {
  if (critical.length) return `Not ready while this is open: ${critical.join(", ").toLowerCase()}.`;
  return score >= 85 ? "Nearly there." : score >= 55 ? "A good start, with real gaps." : score >= 25 ? "Early days. There is time to fix this." : "Start now. Most of this is still to do.";
};

const DpdpReadiness = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [children, setChildren] = useState(false);
  const items = children ? [...QUESTIONS, CHILDREN] : QUESTIONS;
  const count = items.filter((_, i) => i in answers).length;
  const done = count === items.length;
  const total = items.reduce((sum, q) => sum + q.weight, 0);
  const score = Math.round((100 * items.reduce((sum, q, i) => sum + (answers[i] === 0 ? q.weight : answers[i] === 1 ? q.weight / 2 : 0), 0)) / total);
  const gaps = items.map((q, i) => ({ ...q, i, a: answers[i] }))
    .filter((q) => q.a > 0)
    .sort((x, y) => y.weight * y.a - x.weight * x.a);
  const critical = gaps.filter((g) => g.critical && g.a === 2).map((g) => g.fix);

  const answer = (i: number, value: number) => {
    const next = { ...answers, [i]: value };
    if (!done && items.every((_, k) => k in next)) track("tool_complete", { tool: "dpdp-readiness" });
    setAnswers(next);
  };

  return (
    <ToolPage
      slug="dpdp-readiness-check"
      title="How ready are you for the DPDP Act?"
      intro="Ten statements. Pick the honest answer for each and see what to fix first. The main duties start on 13 May 2027."
      offer={{ text: "The DPDP kit covers the notice, consent, records, request form and breach plan. From ₹19,999.", label: "See what is included", to: "/dpdp/" }}
      explain={
        <>
          <h2>How the score works</h2>
          <p>
            Each statement maps to a duty in the Digital Personal Data Protection Act 2023 or the DPDP Rules 2025. Weights
            follow the maximum fines, so security counts most, then breach reporting and children's data. "Partly" gets
            half. If one of those three is missing altogether, no score makes you ready.
          </p>
          <p>
            It is a guide to where to spend your time, not a legal opinion. The full list is in our{" "}
            <Link to="/blog/dpdp-compliance-checklist/">DPDP compliance checklist</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "Do you keep my answers?", a: "No. The score is worked out in your browser and nothing is sent to us." },
        { q: "What score do I need?", a: "The law has no pass mark. Aim to answer yes to everything before 13 May 2027, starting with the first items on your list." },
        { q: "We are very small. Does this still apply?", a: <>Yes. The Act sets no minimum size. See <Link to="/blog/does-dpdp-act-apply-to-small-business/" className="text-link text-ink">does the DPDP Act apply to me</Link>.</> },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="no-print border-b border-ink/20">
          <label className="choice mb-6">
            <input type="checkbox" checked={children} onChange={() => setChildren(!children)} />
            We hold data about people under 18
          </label>
          {items.map((q, i) => (
            <Question short key={q.text} number={i + 1} text={q.text} options={OPTIONS} value={answers[i]} onChange={(v) => answer(i, v)} />
          ))}

        </div>
        <div>
          <div className="lg:sticky lg:top-24">
            <Answer>
              {done ? (
                <>
                  <PrintHeading title="DPDP readiness check" />
                  <Dial score={score} label="Readiness" />
                  <p className="heading-md mt-5">{verdict(score, critical)}</p>
                  {gaps.length > 0 ? (
                    <>
                      <p className="mt-6 text-on-deep/75">Fix in this order</p>
                      <ol className="mt-2">
                        {gaps.map((g) => (
                          <li key={g.i} className="border-t border-on-deep/20 py-3">
                            <p className="flex flex-wrap items-baseline justify-between gap-x-3 font-medium">
                              {g.fix}
                              <span className={`text-sm font-normal ${g.kit ? "text-signal" : "text-on-deep/70"}`}>{g.kit ? "In the DPDP kit" : "Yours to do"}</span>
                            </p>
                            <p className="mt-0.5 text-[15px] leading-snug text-on-deep/75">{g.how}</p>
                          </li>
                        ))}
                      </ol>
                    </>
                  ) : (
                    <p className="mt-4 text-on-deep/80">You have everything on this list in place. Review them once a year.</p>
                  )}
                  <PrintAnswers rows={items.map((q, k) => [q.text, OPTIONS[answers[k]]])} />
                  <button type="button" onClick={() => window.print()} className="btn-outline-deep no-print mt-6 w-full">
                    Print or save as PDF
                  </button>
                </>
              ) : (
                <>
                  <p className="text-6xl font-light tracking-tighter">
                    {count}
                    <span className="text-on-deep/50"> of {items.length}</span>
                  </p>
                  <p className="mt-3 text-on-deep/75">Answer them all to see your score and your fix list here.</p>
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
