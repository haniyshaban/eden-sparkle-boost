import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { OFFERS, orderLink, type OfferKey } from "@/lib/offers";

export type PlanRow = { what: string; detail?: string; first: boolean; second: boolean };

const Tick = ({ on, plan }: { on: boolean; plan: string }) => (
  <td className="w-[5.2rem] py-3.5 text-center align-top sm:w-36">
    {on ? (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sage text-paper">
        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">Included in {plan}</span>
      </span>
    ) : (
      <span className="text-graphite">
        <span aria-hidden="true">No</span>
        <span className="sr-only">Not in {plan}</span>
      </span>
    )}
  </td>
);

/** Two plans side by side, with what is left out said as plainly as what is included */
export const PlanTable = ({
  plans,
  rows,
  cta,
  notIncluded,
  children,
}: {
  plans: [OfferKey, OfferKey];
  rows: PlanRow[];
  cta: [string, string];
  notIncluded?: { title: string; items: string[] };
  /** Add-ons and small print */
  children?: ReactNode;
}) => {
  const [a, b] = plans.map((k) => OFFERS[k]);
  return (
    <div className="mt-10">
      <div className="grid gap-4 sm:grid-cols-2">
        {[a, b].map((o, i) => (
          <div key={o.plan} className={`rounded-[2rem] p-7 sm:p-9 ${i ? "bg-deep text-on-deep" : "bg-surface"}`}>
            <h3 className="text-xl font-medium">{o.plan}</h3>
            <p className="mt-3 text-[clamp(2.6rem,6vw,3.6rem)] font-light leading-none tracking-[-0.045em]">{o.price}</p>
            <p className={`mt-2 ${i ? "text-on-deep/75" : "text-graphite"}`}>{o.unit}</p>
            <Link to={orderLink(plans[i])} className={`${i ? "btn-signal" : "btn-ink"} mt-7 w-full`}>
              {cta[i]}
            </Link>
          </div>
        ))}
      </div>
      <table className="mt-8 w-full">
        <thead>
          <tr className="border-b border-ink text-left">
            <th className="py-3 font-medium">What you get</th>
            <th className="py-3 text-center font-medium">{a.plan}</th>
            <th className="py-3 text-center font-medium">{b.plan}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.what} className="border-b border-ink/15">
              <th scope="row" className="py-3.5 pr-4 text-left font-normal leading-snug">
                <span className="font-medium">{r.what}</span>
                {r.detail && <span className="block text-[15px] text-graphite"> {r.detail}</span>}
              </th>
              <Tick on={r.first} plan={a.plan} />
              <Tick on={r.second} plan={b.plan} />
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-8 grid gap-x-14 gap-y-7 md:grid-cols-2">
        {children && <div className="leading-relaxed">{children}</div>}
        {notIncluded && (
          <div>
            <p className="font-medium">{notIncluded.title}</p>
            <ul className="mt-2 leading-snug text-graphite">
              {notIncluded.items.map((i) => (
                <li key={i} className="border-t border-ink/15 py-2">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
