import { useState } from "react";
import { Answer, Slider } from "@/components/tools/Controls";
import { ToolPage } from "@/components/tools/ToolPage";

const GuardStaffing = () => {
  const [posts, setPosts] = useState(2);
  const [hours, setHours] = useState(24);
  const [days, setDays] = useState(7);
  const [shift, setShift] = useState(8);
  const [work, setWork] = useState(6);
  const [leave, setLeave] = useState(24);

  // Guards are rostered in whole shifts: a 4-hour post still takes one guard's day
  const shiftsADay = Math.ceil(hours / shift);
  const needed = posts * shiftsADay * days * 52;
  const perGuard = work * 52 - leave;
  const exact = needed / perGuard;
  const guards = Math.max(posts * shiftsADay, Math.ceil(exact - 0.001));
  const each = exact / posts;

  return (
    <ToolPage
      slug="guard-calculator"
      title="How many guards does a post really need?"
      intro="One guard at the gate around the clock is not one guard. Weekly offs, leave and sick days all need cover. Set your numbers and see the real headcount."
      offer={{ text: "GuardSync shows who is on post right now, for ₹25 per guard a month.", label: "See GuardSync", to: "/guardsync/" }}
      explain={
        <>
          <h2>How it is worked out</h2>
          <p>
            Shifts to cover in a year, divided by the shifts one guard can really work in a year. A post covered around
            the clock in 8-hour shifts needs 1,092. A guard working 6 days a week, with 24 days of leave and absence,
            works 288. So each 24/7 post needs 3.8 guards on the rolls, not 3.
          </p>
          <p>
            A part shift counts as a whole one, because it still takes a guard's day.
          </p>
          <p>
            The number of guards needed for each post is often called the relief factor. Leave it out of a quote and the
            shortfall comes out of overtime or your margin.
          </p>
        </>
      }
      faqs={[
        { q: "Why not just use 12-hour shifts?", a: "It cuts the headcount, but long shifts tire people, and working-hour and overtime rules apply. Check the rules in your state before you price a contract on them." },
        { q: "What should I put for leave and absence?", a: "Add paid leave, public holidays you give, and the sick days and no-shows you actually see. 20 to 30 days a year is a sensible start if you don't track it." },
        { q: "Do I round up for each site?", a: "Yes, if guards don't move between sites. If they do, work out all your posts together: you need fewer people to cover the gaps." },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2 lg:items-center">
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <Slider label="Guards on duty at once" value={posts} display={`${posts}`} min={1} max={40} onChange={setPosts} />
          <Slider label="Hours covered a day" value={hours} display={`${hours}`} min={4} max={24} onChange={setHours} />
          <Slider label="Days covered a week" value={days} display={`${days}`} min={1} max={7} onChange={setDays} />
          <Slider label="Shift length, in hours" value={shift} display={`${shift}`} min={6} max={12} onChange={setShift} />
          <Slider label="Days each guard works a week" value={work} display={`${work}`} min={4} max={6} onChange={setWork} />
          <Slider label="Leave and absence, days a year" value={leave} display={`${leave}`} min={0} max={60} onChange={setLeave} />
        </div>
        <Answer>
          <p className="text-on-deep/75">You need</p>
          <p className="mt-1 text-[clamp(5rem,16vw,9rem)] font-light leading-[0.9] tracking-[-0.06em] text-signal">{guards}</p>
          <p className="text-xl">guards on the rolls</p>
          <svg viewBox={`0 0 ${Math.min(guards, 20) * 20} ${Math.ceil(Math.min(guards, 200) / 20) * 30}`} className="mt-6 w-full" style={{ maxWidth: `${Math.min(guards, 20) * 1.6}rem` }} aria-hidden="true">
            {Array.from({ length: Math.min(guards, 200) }, (_, i) => (
              <g key={i} transform={`translate(${(i % 20) * 20 + 10} ${Math.floor(i / 20) * 30})`} fill={i < posts ? "hsl(var(--signal))" : "hsl(var(--mint) / 0.65)"}>
                <circle cy="7" r="4.5" />
                <path d="M-7 25 V20 a7 7 0 0 1 14 0 V25Z" />
              </g>
            ))}
          </svg>
          <p className="mt-3 text-[15px] text-on-deep/75">Yellow is who is on duty. The rest make that possible.</p>
          <p className="mt-6 border-t border-on-deep/20 pt-4 text-on-deep/85">
            {each.toFixed(1)} guards for every post, once offs and leave are covered.
          </p>
        </Answer>
      </div>
    </ToolPage>
  );
};
export default GuardStaffing;
