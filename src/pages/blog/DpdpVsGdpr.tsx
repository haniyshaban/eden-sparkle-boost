import { Article } from "@/components/Article";
import { DPDP_SOURCES } from "@/pages/blog/sources";

const ROWS: [string, string, string][] = [
  ["What it covers", "Digital personal data only", "Digital data and organised paper files"],
  ["Legal grounds", "Consent, or a short list of legitimate uses", "Six grounds, including legitimate interests"],
  ["Sensitive data", "No separate category", "Extra rules for health, religion and more"],
  ["Age of a child", "Under 18", "Under 16, or as low as 13 in some countries"],
  ["Breaches", "Tell the Board and everyone affected, every time. Full report in 72 hours", "Tell the regulator within 72 hours if there is a risk. Tell people if the risk is high"],
  ["Answering requests", "Within 90 days at most", "Within one month, usually"],
  ["Sending data abroad", "Allowed unless the government restricts a country", "Allowed only with set safeguards"],
  ["Data Protection Officer", "Only for Significant Data Fiduciaries", "Required for some organisations of any size"],
  ["Highest fine", "₹250 crore", "€20 million or 4% of worldwide turnover"],
];

const DpdpVsGdpr = () => (
  <Article sources={<>{DPDP_SOURCES} GDPR points are from the text of the General Data Protection Regulation.</>}>
    <h2>Side by side</h2>
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label="Comparison table">
      <table className="min-w-[36rem]">
        <thead>
          <tr>
            <th>Topic</th>
            <th>DPDP (India)</th>
            <th>GDPR (EU and UK)</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([a, b, c]) => (
            <tr key={a}>
              <td className="font-medium text-ink">{a}</td>
              <td>{b}</td>
              <td>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>If you already meet GDPR, check these five</h2>
    <ol>
      <li><strong>Legitimate interests.</strong> India has no such general ground. Anything you run on it needs consent, or has to fit the Act's own list.</li>
      <li><strong>Your notice.</strong> Rule 3 wants an itemised, stand-alone notice with a link to withdraw and to complain to the Board.</li>
      <li><strong>Languages.</strong> People must be able to read the notice in English or any of 22 Indian languages.</li>
      <li><strong>Under-18s.</strong> A 16-year-old is a child in India, and needs a parent's verifiable consent.</li>
      <li><strong>Breach plan.</strong> Remove the "is it risky enough to report?" step for people in India.</li>
    </ol>

    <h2>One right only India has</h2>
    <p>
      People can nominate someone to use their data rights if they die or can no longer act for themselves. Your
      request form should have a place for it.
    </p>

    <h2>If you only have Indian customers</h2>
    <p>
      Ignore GDPR and set up DPDP properly. It is shorter and, for a small business, mostly paperwork: a data list, a
      notice, consent, a request form and a breach plan.
    </p>
  </Article>
);
export default DpdpVsGdpr;
