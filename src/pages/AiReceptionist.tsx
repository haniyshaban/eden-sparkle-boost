import { OfferPage, Steps, type OfferContent } from "@/components/OfferPage";
import { PlanTable } from "@/components/PlanTable";
import { CallDemo } from "@/components/demos/CallDemo";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A whole week, hour by hour: open 8 to 6 on weekdays is 50 of 168 hours */
const Week = () => (
  <section className="bg-deep text-on-deep">
    <div className="page grid gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:items-center">
      <div>
        <h2 className="heading-lg">Open 50 hours a week. Reachable for all 168.</h2>
        <p className="mt-6 max-w-md leading-relaxed text-on-deep/80">
          The yellow is a business open 8 to 6 on weekdays. In a 2026 BT survey, 67% of small and medium UK firms said they miss at least one call on an average day that they believe loses them business.
        </p>
        <p className="mt-3 text-[15px] text-on-deep/70">
          <a
            href="https://newsroom.bt.com/ai-from-bt-launched-to-help-uk-firms-adopt-ai-with-confidence-targeting-37-billion-lost-through-missed-calls/"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            BT Business and Censuswide
          </a>
          , 1,500 decision makers. BT sells its own AI receptionist.
        </p>
      </div>
      <div role="img" aria-label="Grid of the 168 hours in a week. The 50 weekday hours from 8 am to 6 pm are lit. The other 118 are dark.">
        {DAYS.map((d, day) => (
          <div key={d} className="flex items-center gap-2 sm:gap-3">
            <span className="w-8 text-sm text-on-deep/70">{d}</span>
            <div className="grid flex-1 grid-cols-[repeat(24,minmax(0,1fr))] gap-[2px] py-[2px] sm:gap-1 sm:py-0.5">
              {Array.from({ length: 24 }, (_, h) => (
                <span key={h} className={`h-6 rounded-[2px] sm:h-9 ${day < 5 && h >= 8 && h < 18 ? "bg-signal" : "bg-deep-raised"}`} />
              ))}
            </div>
          </div>
        ))}
        <p className="mt-3 flex justify-between pl-10 text-sm text-on-deep/70 sm:pl-11">
          <span>Midnight</span>
          <span>Noon</span>
          <span>Midnight</span>
        </p>
      </div>
    </div>
  </section>
);

const content: OfferContent = {
  title: "Someone always picks up.",
  intro: "An AI receptionist for UK trades and local businesses. It answers when you can't, asks the right questions and texts you who rang and why. You ring yours before you pay for it.",
  primaryCta: "From £249 a month",
  secondary: { label: "How it works", to: "#how" },
  demo: <CallDemo />,
  demoClass: "bg-mint/50",
  sections: (
    <>
      <Week />
      <Steps
        title="Ring it before you pay for it."
        note="This is a new service and we are taking on the first few businesses now, one at a time."
        items={[
          { title: "Tell us how you answer", desc: "Hours, prices and what callers ask, in one form." },
          { title: "We build yours", desc: "With your business name and your answers." },
          { title: "Ring your test number", desc: "Be an awkward customer. Tell us what to change." },
          { title: "Decide", desc: "Happy? Pay, and forward your calls. Not happy? Owe nothing." },
        ]}
      />
    </>
  ),
  pricing: (
    <>
      <h2 className="heading-lg max-w-2xl">Two plans, month to month.</h2>
      <PlanTable
        plans={["receptionist-starter", "receptionist-pro"]}
        cta={["Ask for a Starter test line", "Ask for a Pro test line"]}
        rows={[
          { what: "Answers day and night", first: true, second: true },
          { what: "Handles common questions", detail: "Prices, hours, location, parking", first: true, second: true },
          { what: "Takes a message", first: true, second: true },
          { what: "Texts or emails you a summary", first: true, second: true },
          { what: "Keeps your number", detail: "You forward calls to it", first: true, second: true },
          { what: "Books into your calendar", first: false, second: true },
          { what: "Transfers urgent calls", first: false, second: true },
          { what: "Updates your CRM", first: false, second: true },
        ]}
      >
        <p className="font-medium">First year, all in</p>
        <p className="mt-2 text-graphite">Starter comes to £3,483 and Pro to £5,283, setup included, before tax. It is worth it if the profit on the jobs you save is more than that.</p>
      </PlanTable>
    </>
  ),
  faqs: [
    { q: "Will callers know it's AI?", a: "Yes. It introduces itself as your virtual assistant." },
    { q: "What if it can't help?", a: "It takes a message and you get the details straight away. On Pro it can also put the caller through to you." },
    { q: "Are calls recorded, and who can hear them?", a: "We agree that with you in writing before your line goes live: what is kept, for how long, where, and what callers are told." },
    { q: "Is there a limit on calls?", a: "We confirm the monthly call allowance for your line before you pay, based on how many calls you get now." },
    { q: "Can I cancel?", a: "Yes. Plans are month to month." },
  ],
  tool: { text: "Would it pay for itself? Four sliders will tell you, even if the answer is no.", label: "Do the sum", to: "/tools/missed-call-calculator/" },
  closing: { title: "Ring yours, then decide.", label: "Ask for a test line", to: "/start/?plan=receptionist-starter" },
};

const AiReceptionist = () => <OfferPage content={content} />;
export default AiReceptionist;
