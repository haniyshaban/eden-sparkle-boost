import { Link } from "react-router-dom";
import { Article } from "@/components/Article";
import { MatrixDemo } from "@/components/demos/MatrixDemo";

const ComplianceMatrix = () => (
  <Article sources="Written from hands-on work on federal, state and local bids.">
    <h2>What it is</h2>
    <p>
      A compliance matrix is a table that lists every requirement in the solicitation and shows where your proposal
      answers it. Evaluators often work from a checklist of their own. Yours should match it before they open the file.
    </p>
    <div className="not-prose rounded-[2rem] bg-tint p-6 sm:p-8">
      <MatrixDemo />
    </div>

    <h2>Build it in six steps</h2>
    <ol>
      <li><strong>Collect every document.</strong> The solicitation, all amendments, attachments and the Q&amp;A. Requirements hide in all of them.</li>
      <li><strong>Mark the trigger words.</strong> Search for shall, must, will, required, submit and include. Each one is probably a row.</li>
      <li><strong>Give each requirement its own row.</strong> Split sentences that ask for two things. "Submit a resume and three references" is two rows.</li>
      <li><strong>Add the scoring.</strong> Note which evaluation factor each row belongs to and what it is worth, so effort goes where the points are.</li>
      <li><strong>Assign it.</strong> A proposal section, a page number, an owner and a status.</li>
      <li><strong>Check it twice.</strong> Once when the draft is done, and again on the final PDF with real page numbers.</li>
    </ol>

    <h2>The columns to use</h2>
    <table>
      <thead>
        <tr>
          <th>Column</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Reference</td><td>Section 4.2, page 17</td></tr>
        <tr><td>Requirement, word for word</td><td>Contractor shall respond to outages within one hour</td></tr>
        <tr><td>Evaluation factor</td><td>Technical approach, 40 points</td></tr>
        <tr><td>Where we answer it</td><td>Volume 1, Section 3.4, page 12</td></tr>
        <tr><td>Owner</td><td>Service delivery lead</td></tr>
        <tr><td>Status</td><td>Drafted, reviewed or final</td></tr>
      </tbody>
    </table>

    <h2>Where to look in a federal solicitation</h2>
    <p>
      Many federal solicitations still follow the lettered format. Section C is the work, Section L is how to prepare
      the proposal, and Section M is how it will be scored. Read M first, then L, then C. State and local bids use
      their own headings, so look for "submission requirements", "scope of work" and "evaluation criteria".
    </p>

    <h2>Mistakes that sink bids</h2>
    <ul>
      <li>Missing an amendment that changed a date or a form</li>
      <li>Rewriting the requirement in your own words and losing half of it</li>
      <li>Treating page limits, fonts and file names as optional</li>
      <li>Answering "we comply" without saying how</li>
    </ul>
    <p>
      Our <Link to="/proposal-writing/">bid review</Link> includes a finished matrix you can use whether or not we
      write the proposal.
    </p>
  </Article>
);
export default ComplianceMatrix;
