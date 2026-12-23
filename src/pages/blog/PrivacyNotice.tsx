import { Link } from "react-router-dom";
import { Article } from "@/components/Article";
import { DPDP_SOURCES } from "@/pages/blog/sources";

const PrivacyNotice = () => (
  <Article sources={DPDP_SOURCES}>
    <h2>The five things it must say</h2>
    <p>Rule 3 of the DPDP Rules sets the minimum. Your notice has to include:</p>
    <ol>
      <li><strong>What data you collect,</strong> item by item. "Your information" is not enough.</li>
      <li><strong>Why,</strong> as a specific purpose for that data.</li>
      <li><strong>What it makes possible,</strong> meaning the product, service or use the person gets.</li>
      <li><strong>How to withdraw consent and use their rights,</strong> with a direct link to your site or app.</li>
      <li><strong>How to complain to the Data Protection Board.</strong></li>
    </ol>
    <p>
      It has to make sense on its own, in clear and plain language. People must also be able to read it in English or
      in any of the 22 languages in the Eighth Schedule to the Constitution.
    </p>

    <h2>Weak wording and better wording</h2>
    <table>
      <thead>
        <tr>
          <th>Weak</th>
          <th>Better</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>We may collect certain information to improve your experience.</td><td>We collect your name and phone number to confirm your appointment.</td></tr>
        <tr><td>By using this site you agree to our policy.</td><td>Tick here if you want offers on WhatsApp. You can stop at any time.</td></tr>
        <tr><td>Contact us for privacy queries.</td><td>To see, correct or delete your data, use this form or email our clinic manager.</td></tr>
      </tbody>
    </table>

    <h2>Where to put it</h2>
    <p>
      Show it before or at the moment you collect the data: beside the form, in the first WhatsApp message, at the
      reception desk. A link in the website footer is useful, but on its own it does not do the job.
    </p>

    <h2>Customers you already have</h2>
    <p>
      If people gave you their data with consent before the duties start, you do not need to begin again. You need to
      send them a notice as soon as reasonably possible, and you may carry on until they withdraw.
    </p>

    <h2>Write yours now</h2>
    <p>
      Our <Link to="/tools/privacy-notice-generator/">free notice generator</Link> covers all five points. Tick what
      you collect, say why, and copy the result.
    </p>
  </Article>
);
export default PrivacyNotice;
