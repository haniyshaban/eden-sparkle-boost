import { Link } from "react-router-dom";
import { LegalPage } from "@/components/LegalPage";
import { EMAIL, LEGAL_NAME, LLPIN } from "@/lib/site";

const Terms = () => (
  <LegalPage title="Terms of service" intro="The agreement between your business and ours, kept as short as we can make it." updated="23 December 2026">
    <h2>Who we are</h2>
    <p>
      Eden Labs is the trading name of {LEGAL_NAME}, a limited liability partnership registered in India (LLPIN {LLPIN}).
      Our services are for businesses. By placing an order you confirm you can act for yours.
    </p>

    <h2>Orders and prices</h2>
    <p>
      An order starts when we confirm it by email. Fixed prices are as shown on this site. Quotes are valid for 30 days.
      Prices do not include taxes, which we add to your invoice where the law requires.
    </p>

    <h2>Payment</h2>
    <p>
      One-time services are paid before we start unless your quote says otherwise. Monthly plans are paid in advance. For
      the AI receptionist, you pay setup and the first month only once you have tried your line and want to keep it. If
      a payment is late we may pause the work until it arrives.
    </p>

    <h2>What we need from you</h2>
    <p>
      Delivery times start when you have given us the details, files and access we ask for. You confirm that you have the
      right to share them with us, and that what you tell us is accurate.
    </p>

    <h2>Who owns the work</h2>
    <p>
      Once you have paid, what we make for you is yours to use and change. We keep ownership of tools, templates and code
      we use across customers, and you may use them as part of what we delivered. GuardSync and other Eden Labs products
      stay ours. You get the right to use them while your plan is active.
    </p>

    <h2>What we do not promise</h2>
    <ul>
      <li><strong>DPDP services</strong> are implementation support, not legal advice, and do not guarantee any decision by the Data Protection Board.</li>
      <li><strong>Proposals and GSA offers</strong> are prepared with care, but the buyer decides. We cannot guarantee an award.</li>
      <li><strong>AI tools</strong> can make mistakes. Check anything important before you rely on it.</li>
    </ul>

    <h2>Confidentiality</h2>
    <p>
      We keep what you share private, use it only for your work, and expect the same from you. How we handle personal data
      is in our <Link to="/privacy/">privacy notice</Link>.
    </p>

    <h2>Cancelling</h2>
    <p>
      Either of us can end a monthly plan at any time, from the end of the month already paid for. One-time work follows
      our <Link to="/refunds/">refund policy</Link>.
    </p>

    <h2>Limits on liability</h2>
    <p>
      If something goes wrong and it is our fault, the most we will pay is what you paid us for that service in the six
      months before. Neither of us is liable for lost profit or other indirect loss. Nothing here limits liability that
      the law does not allow us to limit.
    </p>

    <h2>Law and disputes</h2>
    <p>
      Indian law applies. If there is a problem, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> first and we will try to
      settle it within 30 days.
    </p>
  </LegalPage>
);
export default Terms;
