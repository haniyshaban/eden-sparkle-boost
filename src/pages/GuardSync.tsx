import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhoneShowcase, WebShowcase, type Screen } from "@/components/Showcase";
import { PatrolMap } from "@/components/demos/PatrolMap";
import { Slider } from "@/components/tools/Controls";
import { GUARD_PRICE, orderLink } from "@/lib/offers";
import { CALENDAR_LINK } from "@/lib/site";

const IMG = "/images/guardsync";

const ADMIN_SCREENS: Screen[] = [
  { title: "Command center", desc: "Guards, sites, attendance and alerts at a glance, updated live.", src: `${IMG}/admin-1.webp` },
  { title: "Live map", desc: "Every guard and site on one map, with status and movement trails.", src: `${IMG}/admin-2.webp` },
  { title: "Guard management", desc: "Search, filter and open any guard's record, shift and clock status.", src: `${IMG}/admin-3.webp` },
  { title: "Sites and geofences", desc: "Set up sites, assign guards and set the boundary they work within.", src: `${IMG}/admin-4.webp` },
];

const GUARD_SCREENS: Screen[] = [
  { title: "Home", desc: "Today's shift, hours this week and quick actions on one screen.", src: `${IMG}/mobile-1.webp` },
  { title: "Face check-in", desc: "A face scan on every clock-in, so nobody can clock in for someone else.", src: `${IMG}/mobile-3.webp` },
  { title: "Patrol mode", desc: "A route map with GPS checkpoints, and progress as each point is checked.", src: `${IMG}/mobile-6.webp` },
  { title: "Schedule", desc: "Upcoming day and night shifts, with the site for each one.", src: `${IMG}/mobile-7.webp` },
  { title: "Leave", desc: "Request leave and follow each request through to approval.", src: `${IMG}/mobile-8.webp` },
  { title: "Profile and payslips", desc: "Personal details, documents, schedule and payslips.", src: `${IMG}/mobile-2.webp` },
];

const OFFICER_SCREENS: Screen[] = [
  { title: "Dashboard", desc: "Clock in and out, a live work timer, and what is waiting for approval.", src: `${IMG}/mobile-4.webp` },
  { title: "Conveyance approvals", desc: "Review guards' requests to leave their post, and approve or deny in one tap.", src: `${IMG}/mobile-9.webp` },
  { title: "Field reports", desc: "Record a voice note or video from the site and send it to the office.", src: `${IMG}/mobile-5.webp` },
];

const PROBLEMS = [
  { before: "Did he really turn up?", after: "Face check-in at the site, or it doesn't count." },
  { before: "Is anyone awake at 3 am?", after: "Wake alerts. The guard has 120 seconds to respond." },
  { before: "Where is everyone right now?", after: "Every guard on one live map." },
  { before: "Did the patrol happen?", after: "GPS checkpoints log themselves, with the time." },
  { before: "Who do we call first?", after: "One tap sends an SOS with live location to the office." },
];

const DETAILS: { q: string; items: [string, string[]][] }[] = [
  {
    q: "Everything in the admin dashboard",
    items: [
      ["Live operations", ["Guard locations on a live map", "Clocked in, absent and compliance stats", "Average clock-in time"]],
      ["Guard records", ["Full profiles with photo, ID and contacts", "Document vault (Aadhaar, PAN and more)", "Attendance history on a map"]],
      ["Sites and shifts", ["Sites with geofence boundaries", "Patrol routes with GPS checkpoints", "Morning, general and night shifts"]],
      ["Attendance", ["Face recognition clock-in and clock-out", "Geofence compliance check", "Date filters and CSV export"]],
      ["Alerts", ["Real-time SOS feed with GPS", "Guard, site and time details", "Resolve alerts with notes"]],
      ["Leave and payroll", ["Approve or reject leave requests", "Date-filtered attendance reports", "Daily rate payroll tracking"]],
    ],
  },
  {
    q: "Everything in the guard app",
    items: [
      ["Check-in", ["Employee login", "One-time face registration", "Face check-in and check-out", "Live shift timer"]],
      ["Patrol", ["Route map with live position", "Automatic GPS checkpoints", "Progress and timestamps", "Map and list views"]],
      ["Wake alerts", ["Regular proof-of-life checks", "120 second face re-check window", "Missed checks logged for supervisors"]],
      ["Transport", ["Switch to commute or transport mode", "Submit conveyance requests", "Track approval status"]],
      ["SOS and leave", ["One-tap SOS with live GPS", "Leave requests and status", "Profile, schedule and payslips", "Basic offline support"]],
    ],
  },
  {
    q: "Everything in the officer app",
    items: [
      ["Dashboard", ["Clock in and out by shift type", "Live work timer", "Sites visited and pending"]],
      ["Approvals", ["Review guard conveyance requests", "Approve or reject in one tap"]],
      ["Field reports", ["Record audio and video in the app", "Add a title and notes", "Full submission history"]],
    ],
  },
];

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const Price = () => {
  const [guards, setGuards] = useState(80);
  return (
    <section id="pricing" className="bg-deep text-on-deep">
      <div className="page grid items-center gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className="heading-lg">₹{GUARD_PRICE} per guard a month.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-on-deep/75">
            That covers the dashboard, both apps, setup, training and support. The first 3 weeks are free, on your own sites with your own guards.
          </p>
        </div>
        <div>
          <Slider deep label="How many guards do you have?" value={guards} display={`${guards}`} min={10} max={500} step={5} onChange={setGuards} />
          <p className="mt-6 text-[clamp(3.6rem,10vw,6.5rem)] font-light leading-[0.95] tracking-[-0.055em] text-signal">{rupees(guards * GUARD_PRICE)}</p>
          <p className="mt-1 text-lg text-on-deep/75">a month, before tax</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={orderLink("guardsync-pilot", `&guards=${guards}`)} className="btn-signal">
              Start a free 3-week pilot
            </Link>
            <a href={CALENDAR_LINK} target="_blank" rel="noreferrer" className="btn-outline-deep">
              Book a demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const GuardSync = () => {
  const [shot, setShot] = useState<{ src: string; alt: string } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (src: string, alt: string) => setShot({ src, alt });

  useEffect(() => {
    if (shot) dialog.current?.showModal();
  }, [shot]);

  return (
    <div className="min-h-screen">
      <Header cta={{ label: "Free pilot", to: orderLink("guardsync-pilot") }} />

      <dialog
        ref={dialog}
        onClose={() => setShot(null)}
        onClick={() => dialog.current?.close()}
        aria-label={shot?.alt}
        className="m-auto max-h-[94vh] max-w-[96vw] bg-transparent p-0 backdrop:bg-deep/90"
      >
        {shot && <img src={shot.src} alt={shot.alt} className="max-h-[86vh] max-w-full rounded-xl object-contain" />}
        <button type="button" className="btn-paper btn-sm mx-auto mt-3 flex">
          Close
        </button>
      </dialog>

      <main id="main">
        {/* Hero */}
        <section className="page grid grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-10 pb-16 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="flex items-center gap-2.5 text-lg font-medium">
              <img src={`${IMG}/guardsync-mark.svg`} alt="" width={28} height={28} className="h-7 w-7" />
              GuardSync
            </p>
            <h1 className="heading-xl mt-5">Know where every guard is.</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-graphite">
              The guard management app for security companies. A web dashboard for the office, and Android apps for guards and field officers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={orderLink("guardsync-pilot")} className="btn-ink">
                Start a free 3-week pilot
              </Link>
              <a href="#pricing" className="btn-outline">
                ₹{GUARD_PRICE} per guard after that
              </a>
            </div>
          </div>
          <img
            src={`${IMG}/hero-mockup.webp`}
            srcSet={`${IMG}/hero-mockup-800.webp 800w, ${IMG}/hero-mockup.webp 1400w`}
            sizes="(min-width: 1024px) 40rem, 92vw"
            alt="GuardSync admin dashboard in a browser window, with the guard and officer apps on two phones"
            width={1400}
            height={1079}
            // lowercase on purpose: React 18 does not know the camelCase name
            {...{ fetchpriority: "high" }}
            className="w-full select-none"
          />
        </section>

        {/* The questions a security company asks at night */}
        <section className="bg-deep text-on-deep">
          <div className="page grid items-center gap-x-16 gap-y-12 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="heading-lg">The questions that keep you up, answered.</h2>
              <dl className="mt-9 border-b border-on-deep/20">
                {PROBLEMS.map((p) => (
                  <div key={p.before} className="border-t border-on-deep/20 py-4">
                    <dt className="text-xl font-medium leading-snug tracking-tight">{p.before}</dt>
                    <dd className="mt-1 leading-snug text-on-deep/75">{p.after}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <PatrolMap />
          </div>
        </section>

        {/* Dashboard */}
        <section className="page py-16 md:py-24">
          <h2 className="heading-lg max-w-2xl">The office sees everything, live.</h2>
          <div className="mt-9">
            <WebShowcase screens={ADMIN_SCREENS} windowTitle="GuardSync Admin" onOpen={open} />
          </div>
        </section>

        {/* Guard app */}
        <section className="bg-tint">
          <div className="page py-16 md:py-24">
            <h2 className="heading-lg max-w-2xl">Guards get one simple app.</h2>
            <div className="mt-10">
              <PhoneShowcase screens={GUARD_SCREENS} appName="Guard app" onOpen={open} />
            </div>
          </div>
        </section>

        {/* Officer app */}
        <section className="page py-16 md:py-24">
          <h2 className="heading-lg max-w-2xl">Field officers approve and report on the move.</h2>
          <div className="mt-10">
            <PhoneShowcase screens={OFFICER_SCREENS} appName="Officer app" onOpen={open} flip />
          </div>
        </section>

        <Price />

        {/* Start */}
        <section className="page py-16 md:py-24">
          <h2 className="heading-lg max-w-2xl">Running on your sites in three steps.</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {[
              ["Tell us your numbers", "Guards, sites and shifts, in one short form."],
              ["We set it up", "Your sites, routes and people, configured the way you work."],
              ["Go live with training", "We train your office, officers and guards, and stay on for support."],
            ].map(([title, desc], i) => (
              <li key={title} className="flex gap-5 sm:block">
                <span className="text-5xl font-light leading-none tracking-tighter text-sage md:text-6xl" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug sm:mt-5">{title}</h3>
                  <p className="mt-1.5 leading-snug text-graphite">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Free tool */}
        <section className="bg-signal text-signal-ink">
          <div className="page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
            <p className="heading-md max-w-2xl">How many guards does a 24/7 post really need? It isn't three.</p>
            <Link to="/tools/guard-calculator/" className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-full bg-signal-ink px-6 text-[15px] font-medium text-signal transition-opacity hover:opacity-85 md:self-auto">
              Open the calculator
            </Link>
          </div>
        </section>

        {/* Details and questions */}
        <section id="faq" className="page grid gap-x-14 gap-y-8 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
          <h2 className="heading-lg">The details</h2>
          <Faq
            items={[
              ...DETAILS.map((d) => ({
                q: d.q,
                a: (
                  <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    {d.items.map(([title, items]) => (
                      <div key={title}>
                        <p className="font-medium text-ink">{title}</p>
                        <ul className="mt-1 leading-snug">
                          {items.map((i) => (
                            <li key={i} className="py-0.5">
                              {i}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ),
              })),
              { q: "Do guards need a new phone?", a: "No, an Android phone with a camera and GPS is enough. Officers use the same kind of phone. The office only needs a web browser." },
              {
                q: "Where is our data kept?",
                a: (
                  <>
                    On cloud servers, in a location that fits your requirements. How we handle guards' data is in the{" "}
                    <Link to="/guardsync/privacy/" className="text-link text-ink">
                      GuardSync privacy policy
                    </Link>
                    .
                  </>
                ),
              },
              { q: "What happens after the pilot?", a: `If you want to keep going, it is ₹${GUARD_PRICE} per guard a month. If not, you stop and pay nothing.` },
            ]}
          />
        </section>

        <section className="bg-deep text-on-deep">
          <div className="page py-20 md:py-28">
            <h2 className="heading-xl max-w-3xl">Try it on your own sites, free for 3 weeks.</h2>
            <Link to={orderLink("guardsync-pilot")} className="btn-signal mt-9">
              Start a free 3-week pilot
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GuardSync;
