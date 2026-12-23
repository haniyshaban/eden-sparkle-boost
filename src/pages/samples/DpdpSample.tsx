import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { DocTable, Sheet } from "@/components/samples/Sheet";

const Box = ({ children }: { children: React.ReactNode }) => (
  <p className="flex items-start gap-3">
    <span className="mt-0.5 h-5 w-5 shrink-0 rounded-[3px] border-[1.5px] border-black/70" />
    <span>{children}</span>
  </p>
);
const Line = ({ label }: { label: string }) => (
  <p className="flex items-end gap-3">
    <span className="whitespace-nowrap">{label}</span>
    <span className="h-5 flex-1 border-b border-black/40" />
  </p>
);

const DpdpSample = () => (
  <div className="min-h-screen">
    <Header cta={{ label: "See prices", to: "/dpdp/#pricing" }} />
    <main id="main">
      <section className="page pb-12 pt-28 md:pt-36">
        <h1 className="heading-xl max-w-3xl">The finished DPDP pack.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">
          Six documents, the way you would get them. Asha Dental Care is a made-up clinic, and so is everyone in it.
        </p>
      </section>

      <section className="bg-tint">
        <div className="page grid grid-cols-[minmax(0,1fr)] gap-6 py-10 md:py-16 lg:grid-cols-2">
          <Sheet title="1. Data map" className="lg:col-span-2">
            <DocTable
              head={["What", "Why", "Where it is kept", "Who sees it", "How long"]}
              rows={[
                ["Name, phone", "Appointments and reminders", "Clinic software, WhatsApp Business", "Front desk, dentists", "3 years after the last visit"],
                ["Health notes, scans", "Treatment", "Clinic software", "Dentists only", "As medical record rules require"],
                ["Payment status", "Billing", "UPI app, accounts file", "Front desk, accountant", "As tax law requires"],
                ["Phone, for offers", "Check-up offers, only if the patient ticked the box", "Offers list", "Front desk", "Until they say stop, then the record of it for at least 1 year"],
              ]}
            />
            <p className="font-medium">Found along the way</p>
            <p>The old enquiry form asks for date of birth and marital status. Neither is used. Both removed.</p>
          </Sheet>

          <Sheet title="2. Privacy notice">
            <p className="font-medium">How Asha Dental Care uses your personal data</p>
            <p>We collect your name and phone number to book and confirm your appointments, and your health details to treat you safely.</p>
            <p>We share only what is needed with the dental lab that makes your crowns, and with our payment and software providers. We do not sell your data.</p>
            <p>To see, correct or delete your data, stop messages, or complain, use ashadental.example/my-data or ask at the front desk. We answer within 90 days at most.</p>
            <p>If we do not put it right, you can complain to the Data Protection Board of India. The page above explains how.</p>
            <p className="font-medium">Contact: Clinic manager, privacy@ashadental.example</p>
          </Sheet>

          <Sheet title="3. Consent on the registration form">
            <Line label="Name" />
            <Line label="Phone" />
            <div className="space-y-3 pt-2">
              <Box>Use my number to confirm and remind me about appointments.</Box>
              <Box>Send me check-up offers on WhatsApp. I can stop at any time by replying STOP.</Box>
              <Box>Use a photo of my smile, without my name, on the clinic's Instagram.</Box>
            </div>
            <p className="pt-1">I have read the privacy notice on the back of this form.</p>
            <Line label="Signed" />
            <p className="pt-1 text-black/65">Patient under 18? A parent or guardian signs here, and we note how we checked they are an adult.</p>
          </Sheet>

          <Sheet title="4. Consent record">
            <DocTable
              head={["When", "Who", "For", "Answer"]}
              rows={[
                ["12 Jan 2027, 10:04", "Patient 0412", "Reminders", "Yes, on paper form v2"],
                ["12 Jan 2027, 10:04", "Patient 0412", "Offers", "No"],
                ["13 Jan 2027, 17:31", "Patient 0398", "Offers", "Yes, on website form v2"],
                ["2 Feb 2027, 09:15", "Patient 0398", "Offers", "Stopped by WhatsApp reply"],
              ]}
            />
            <p>Form versions are kept, so you can show the exact words each person agreed to.</p>
          </Sheet>

          <Sheet title="5. Request form">
            <Line label="Your name and phone" />
            <p className="pt-1 font-medium">What would you like?</p>
            <Box>See what data you hold about me</Box>
            <Box>Correct something</Box>
            <Box>Delete my data</Box>
            <Box>Stop using my data for one purpose</Box>
            <Box>Name someone to act for me</Box>
            <Box>Make a complaint</Box>
            <p className="border-t border-black/15 pt-3 text-black/65">For the clinic: received on, answer due by, answered by, what was done.</p>
          </Sheet>

          <Sheet title="6. Breach plan" className="lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="font-medium">First hour</p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                  <li>Clinic manager takes charge. Backup: senior dentist.</li>
                  <li>Change the passwords. Disconnect the affected computer, but do not wipe it.</li>
                  <li>Write down what happened and when you found out.</li>
                </ol>
              </div>
              <div>
                <p className="font-medium">Same day</p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                  <li>Tell every affected patient: what leaked, what it could mean, what you are doing, what they can do. Message ready on page 2.</li>
                  <li>Send a first report to the Data Protection Board.</li>
                  <li>Check with IT whether CERT-In must be told too. Its limit is 6 hours.</li>
                </ol>
              </div>
              <div>
                <p className="font-medium">Within 72 hours</p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                  <li>Send the Board the full report: cause, people affected, steps taken.</li>
                  <li>Fix the cause and note it.</li>
                  <li>Keep every record for at least a year.</li>
                </ol>
              </div>
            </div>
          </Sheet>
        </div>
      </section>

      <section className="bg-deep text-on-deep">
        <div className="page py-16 md:py-24">
          <h2 className="heading-lg max-w-2xl">Yours would be built from your own forms, apps and chats.</h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/dpdp/#pricing" className="btn-signal">
              See prices
            </Link>
            <Link to="/tools/dpdp-readiness-check/" className="text-link">
              Check your readiness first
            </Link>
          </div>
          <p className="mt-10 text-sm text-on-deep/70">The samples show the format. They are not legal advice.</p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
export default DpdpSample;
