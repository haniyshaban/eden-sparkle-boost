import { Link } from "react-router-dom";
import { Article } from "@/components/Article";
import { DPDP_SOURCES } from "@/pages/blog/sources";

const DoesDpdpApply = () => (
  <Article sources={DPDP_SOURCES}>
    <h2>Three questions settle it</h2>
    <ol>
      <li>
        <strong>Do you hold information about people that could identify them?</strong> A name with a phone number is
        enough. So is a work email with someone's name in it.
      </li>
      <li>
        <strong>Is it digital at any point?</strong> A website form, a WhatsApp chat, a spreadsheet, or a paper form
        you later type in all count.
      </li>
      <li>
        <strong>Are you in India, or selling to people in India?</strong> The Act also covers businesses abroad that
        offer goods or services to people here.
      </li>
    </ol>
    <p>
      Three yeses and the Act applies to you. The main duties start on <strong>13 May 2027</strong>.
    </p>

    <h2>"But we are tiny"</h2>
    <p>
      The Act has no minimum number of staff, customers or rupees. A five-person clinic has the same core duties as a
      hospital chain. What changes with size is the risk and the extra duties: only businesses the government names as
      "Significant Data Fiduciaries" must appoint a Data Protection Officer in India and run yearly audits.
    </p>
    <p>
      The government can exempt some kinds of business, including startups, from some duties. Unless a notification
      covers you, plan as if it does not.
    </p>

    <h2>When it does not apply</h2>
    <ul>
      <li>Personal use, such as the contacts on your own phone.</li>
      <li>Paper records that are never put into a computer.</li>
      <li>Details a person has made public themselves, or that a law requires to be public.</li>
    </ul>

    <h2>Everyday examples</h2>
    <table>
      <thead>
        <tr>
          <th>You are</th>
          <th>You hold</th>
          <th>Covered?</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>A salon</td><td>Bookings on WhatsApp</td><td>Yes</td></tr>
        <tr><td>A coaching centre</td><td>Student and parent numbers</td><td>Yes, with extra rules for under-18s</td></tr>
        <tr><td>A freelancer</td><td>Client contacts in a spreadsheet</td><td>Yes</td></tr>
        <tr><td>A shop</td><td>Cash sales, no customer details</td><td>No, but staff records are</td></tr>
      </tbody>
    </table>
    <p>That last row catches people out. Your employees are people too, and their records are personal data.</p>

    <h2>What to do now</h2>
    <p>
      Start with a list of what you hold and where. Everything else builds on it. Our{" "}
      <Link to="/blog/dpdp-compliance-checklist/">10-step checklist</Link> takes it from there.
    </p>
  </Article>
);
export default DoesDpdpApply;
