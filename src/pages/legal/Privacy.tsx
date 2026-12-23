import { Link } from "react-router-dom";
import { LegalPage } from "@/components/LegalPage";
import { EMAIL, LEGAL_NAME } from "@/lib/site";

const Privacy = () => (
  <LegalPage title="Privacy notice" intro="What we collect, why, and how to make us stop." updated="23 December 2026">
    <p>
      Eden Labs is the trading name of {LEGAL_NAME}. We decide how the personal data described here is used. The
      GuardSync apps have <Link to="/guardsync/privacy/">their own policy</Link>.
    </p>

    <h2>What we collect and why</h2>
    <table>
      <thead>
        <tr>
          <th>Data</th>
          <th>Why</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Name, work email, phone number, business name, website and what you tell us in the order form or by email</td><td>To reply, give you a price and deliver what you order</td></tr>
        <tr><td>Phone number and chosen time, if you book a call</td><td>To hold the call</td></tr>
        <tr><td>Billing details and payment status</td><td>To invoice you and keep the records the law requires. We never see or store card numbers</td></tr>
        <tr><td>Pages visited, rough location and device type, only if you allow analytics</td><td>To count visits and improve the site</td></tr>
        <tr><td>Files and data you share during a project</td><td>To do the work, and for nothing else</td></tr>
      </tbody>
    </table>
    <p>The free tools work out their answers in your browser. What you type into them is not sent to us. A half-finished
      order form is kept in your own browser until you close the tab.</p>

    <h2>Analytics is your choice</h2>
    <p>
      Google Analytics loads only if you say yes. You can change your mind with the "Analytics choice" link at the foot
      of every page, and we delete its cookies from your browser.
    </p>

    <h2>Who else handles it</h2>
    <ul>
      <li>Google, for email, calendar bookings and, if you allow it, analytics</li>
      <li>GitHub, which hosts this website and may log your IP address for security</li>
      <li>Payment companies, when you pay an invoice</li>
      <li>Accountants and authorities, where the law requires it</li>
    </ul>
    <p>Some of them store data outside your country. We do not sell personal data.</p>

    <h2>How long we keep it</h2>
    <p>
      Enquiries that go nowhere: up to 12 months. Orders and invoices: as long as tax and company law require. Project
      files: until the work and any support period end, or earlier if you ask.
    </p>

    <h2>Your choices</h2>
    <p>
      You can ask to see your data, have it corrected or deleted, withdraw your consent, or name someone to act for you.
      Email <a href={`mailto:${EMAIL}?subject=My data`}>{EMAIL}</a> and we will answer within 30 days. If you are not
      happy with our answer, you can complain to the Data Protection Board of India, or to the data protection authority
      where you live.
    </p>
  </LegalPage>
);
export default Privacy;
