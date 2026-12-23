import { useState } from "react";

/** A small sign-up form wired to a consent log, so you can see the record being written. */

export type Purpose = { ask: string; log: string };
type Row = { id: number; time: string; what: string; given: boolean };

const clock = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

const DEFAULT: [Purpose, Purpose] = [
  { ask: "Use my number for order updates", log: "Order updates" },
  { ask: "Send me offers on WhatsApp", log: "WhatsApp offers" },
];

export const ConsentDemo = ({ purposes = DEFAULT }: { purposes?: [Purpose, Purpose] }) => {
  const [first, second] = purposes;
  const [ticks, setTicks] = useState({ orders: true, offers: false });
  const [log, setLog] = useState<Row[]>([
    { id: 2, time: "09:44:52", what: second.log, given: false },
    { id: 1, time: "09:41:30", what: second.log, given: true },
    { id: 0, time: "09:41:07", what: first.log, given: true },
  ]);

  const toggle = (key: "orders" | "offers", what: string) => {
    const given = !ticks[key];
    setTicks({ ...ticks, [key]: given });
    setLog((rows) => [{ id: (rows[0]?.id ?? 0) + 1, time: clock(), what, given }, ...rows].slice(0, 4));
  };

  return (
    <div className="text-[15px] leading-snug text-ink">
      <p className="font-medium">Try it: tick or untick a box</p>
      <div className="mt-3 space-y-2">
        <label className="choice">
          <input type="checkbox" checked={ticks.orders} onChange={() => toggle("orders", first.log)} />
          {first.ask}
        </label>
        <label className="choice">
          <input type="checkbox" checked={ticks.offers} onChange={() => toggle("offers", second.log)} />
          {second.ask}
        </label>
      </div>
      <div className="mt-5 rounded-lg bg-deep px-4 py-3 text-on-deep">
        <p className="text-on-deep/70">Consent record</p>
        <ul aria-live="polite" className="mt-1 min-h-[9rem]">
          {log.map((r) => (
            <li key={r.id} className="flex items-baseline justify-between gap-3 border-t border-on-deep/15 py-1.5">
              <span className="tabular-nums text-on-deep/70">{r.time}</span>
              <span className="flex-1">{r.what}</span>
              <span className={r.given ? "text-mint" : "text-signal"}>{r.given ? "Given" : "Withdrawn"}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
