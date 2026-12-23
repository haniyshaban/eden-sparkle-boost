import { LegalPage } from "@/components/LegalPage";
import { EMAIL } from "@/lib/site";

const Refunds = () => (
  <LegalPage title="Cancellation and refunds" intro="Change your mind before we start and you get all of it back." updated="23 December 2026">
    <table>
      <thead>
        <tr>
          <th>When</th>
          <th>What you get back</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Before we start work</td><td>All of it</td></tr>
        <tr><td>After we start one-time work</td><td>The part for work not yet done</td></tr>
        <tr><td>We cannot deliver what you ordered</td><td>All of it</td></tr>
        <tr><td>Monthly plans</td><td>Cancel at any time. It runs to the end of the month you have paid for, and we do not charge you again</td></tr>
        <tr><td>AI receptionist test line</td><td>Nothing to refund. You pay only after you have tried it and want to keep it</td></tr>
        <tr><td>GuardSync pilot</td><td>Nothing to refund. The first 3 weeks are free</td></tr>
      </tbody>
    </table>

    <h2>How to cancel</h2>
    <p>
      Email <a href={`mailto:${EMAIL}?subject=Cancel my order`}>{EMAIL}</a> with your business name and order. We confirm
      within one working day.
    </p>

    <h2>How long refunds take</h2>
    <p>
      We send approved refunds to the original payment method within 7 working days. Your bank may take a few more days to
      show it.
    </p>

    <h2>If something is not right</h2>
    <p>Tell us within 14 days of delivery and we will fix it first, at no charge.</p>
  </LegalPage>
);
export default Refunds;
