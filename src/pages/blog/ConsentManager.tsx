import { Link } from "react-router-dom";
import { Article } from "@/components/Article";
import { DPDP_SOURCES } from "@/pages/blog/sources";

const ConsentManager = () => (
  <Article sources={DPDP_SOURCES}>
    <h2>The short answer</h2>
    <p>
      No. Using a Consent Manager is optional. What you must have is valid consent, a record of it, and an easy way to
      withdraw it. You can do all three yourself.
    </p>

    <h2>What a Consent Manager is</h2>
    <p>
      It is a company registered with the Data Protection Board that gives people one place to see, give and withdraw
      consent across many businesses. Think of a single dashboard for every company that holds your data. It acts for
      the individual, not for you.
    </p>
    <p>
      Registration opened on 13 November 2026. To qualify, a company must be incorporated in India and have a net worth
      of at least ₹2 crore, among other conditions.
    </p>

    <h2>It is not the same as a consent tool</h2>
    <table>
      <thead>
        <tr>
          <th>Consent Manager</th>
          <th>Consent tool or banner</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Registered with the Board</td><td>Software on your own site</td></tr>
        <tr><td>Works for the individual, across businesses</td><td>Works for you, on your data</td></tr>
        <tr><td>Optional</td><td>One practical way to meet your duty</td></tr>
      </tbody>
    </table>
    <p>If a vendor says you must buy a Consent Manager to comply, ask which rule says so.</p>

    <h2>What you need instead</h2>
    <ul>
      <li>An unticked box for each purpose, next to a <Link to="/blog/dpdp-privacy-notice-what-to-include/">clear notice</Link></li>
      <li>A record of who agreed, to what wording, and when</li>
      <li>A withdrawal route as easy as the sign-up</li>
      <li>A process that stops the use, then deletes the data once you no longer have to keep it (the Rules set a minimum of one year for data and logs)</li>
    </ul>

    <h2>When it could matter later</h2>
    <p>
      If your customers start using registered Consent Managers, you may receive requests through them. Keep your
      consent records in a clean, exportable form and you will be ready.
    </p>
  </Article>
);
export default ConsentManager;
