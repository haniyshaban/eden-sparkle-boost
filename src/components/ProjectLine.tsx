import { threadPath } from "@/lib/eden";

/** The four stages of a project, hung on one thread that starts knotted and ends straight. */

const STEPS = [
  { title: "Understand", time: "1-2 weeks", text: "We learn how you work and agree what to build first." },
  { title: "Design", time: "2-3 weeks", text: "You click through real screens before any code is written." },
  { title: "Build", time: "4-12 weeks", text: "Working software early, then in short steps." },
  { title: "Launch and support", time: "Ongoing", text: "We train your team, then stay to fix and improve." },
];

const thread = threadPath(1200, 150);

export const ProjectLine = () => (
  <div className="mt-10 md:mt-14">
    <svg viewBox="0 0 1200 150" className="hidden w-full overflow-visible md:block" aria-hidden="true" fill="none">
      <path d={thread} stroke="hsl(var(--sage))" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="1200" cy="75" r="9" fill="hsl(var(--signal))" stroke="hsl(var(--ink))" strokeWidth="2" />
    </svg>
    <svg viewBox="0 0 390 90" className="w-full overflow-visible md:hidden" aria-hidden="true" fill="none">
      <path d={threadPath(390, 90, 300)} stroke="hsl(var(--sage))" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="388" cy="45" r="7" fill="hsl(var(--signal))" stroke="hsl(var(--ink))" strokeWidth="2" />
    </svg>
    <ol className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
      {STEPS.map((s) => (
        <li key={s.title}>
          <h3 className="text-xl font-medium">{s.title}</h3>
          <p className="text-sage">{s.time}</p>
          <p className="mt-2 leading-snug text-graphite">{s.text}</p>
        </li>
      ))}
    </ol>
  </div>
);
