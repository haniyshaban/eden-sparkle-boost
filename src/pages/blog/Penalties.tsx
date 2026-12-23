import { Link } from "react-router-dom";
import { Article } from "@/components/Article";
import { DPDP_SOURCES } from "@/pages/blog/sources";

const BARS: [string, number][] = [
  ["Poor security that leads to a data breach", 250],
  ["Not telling the Board and affected people about a breach", 200],
  ["Breaking the rules on children's data", 200],
  ["Missing the extra duties of a Significant Data Fiduciary", 150],
  ["Any other breach of the Act or Rules", 50],
];

const Penalties = () => (
  <Article sources={DPDP_SOURCES}>
    <h2>The maximum fines</h2>
    <div role="img" aria-label="Bar chart of maximum fines, from 250 crore rupees for poor security down to 50 crore for other breaches" className="space-y-4">
      {BARS.map(([label, amount], i) => (
        <div key={label}>
          <p className="text-base leading-snug text-ink">{label}</p>
          <div className="mt-1.5 flex items-center gap-3">
            <span className={`h-7 ${i === 0 ? "bg-signal" : "bg-sage"}`} style={{ width: `${amount / 3.4}%` }} />
            <span className="whitespace-nowrap text-base font-medium tabular-nums text-ink">₹{amount} crore</span>
          </div>
        </div>
      ))}
    </div>
    <p>
      These are ceilings, not price tags. No small clinic should expect a ₹250 crore bill. But the Act does not set a
      lower ceiling for small businesses either.
    </p>

    <h2>How the Board decides the amount</h2>
    <p>The Data Protection Board has to weigh:</p>
    <ul>
      <li>how serious the breach was and how long it went on</li>
      <li>what kind of data was involved</li>
      <li>whether it has happened before</li>
      <li>whether you gained, or avoided a loss, because of it</li>
      <li>what you did to limit the damage, and how quickly</li>
      <li>whether the fine is proportionate, and what it would do to you</li>
    </ul>
    <p>Two of those are in your hands on any given day: having safeguards in place, and moving fast when something goes wrong.</p>

    <h2>Who gets the money</h2>
    <p>
      The government does. Fines go to the Consolidated Fund of India, not to the people affected. You can appeal a
      Board order to the Appellate Tribunal within 60 days.
    </p>

    <h2>What lowers your risk most</h2>
    <ol>
      <li><strong>Security basics:</strong> separate logins, access by role, backups, and logs kept for at least a year. This is where the largest fine sits.</li>
      <li><strong>A written breach plan:</strong> tell affected people and the Board without delay, with the full report within 72 hours.</li>
      <li><strong>Parent consent</strong> if you hold data about anyone under 18.</li>
      <li><strong>Proof:</strong> consent records and a log of requests, so you can show what you did.</li>
    </ol>
    <p>
      The <Link to="/tools/dpdp-readiness-check/">readiness check</Link> weighs these the same way and tells you which
      to fix first.
    </p>
  </Article>
);
export default Penalties;
