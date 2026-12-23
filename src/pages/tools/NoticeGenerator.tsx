import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ToolPage } from "@/components/tools/ToolPage";
import { track } from "@/lib/consent";

const DATA = [
  { key: "name", label: "Name and phone number", why: "to identify you and contact you about your order or appointment" },
  { key: "email", label: "Email address", why: "to send you confirmations and receipts" },
  { key: "address", label: "Address", why: "to deliver what you ordered" },
  { key: "payment", label: "Payment details", why: "to take payment and give refunds" },
  { key: "dob", label: "Date of birth", why: "to confirm your age" },
  { key: "id", label: "ID numbers, such as PAN or Aadhaar", why: "to verify your identity where the law requires it" },
  { key: "health", label: "Health information", why: "to provide your treatment" },
  { key: "photo", label: "Photos or video", why: "to keep a record of the service" },
  { key: "location", label: "Location", why: "to find you or your nearest branch" },
  { key: "device", label: "Device and cookie data", why: "to count visits and improve our website" },
];
const SHARE = ["Payment companies", "Delivery companies", "Cloud hosting and software providers", "Marketing tools", "Labs or insurers", "Accountants and auditors"];

const NoticeGenerator = () => {
  const [f, setF] = useState({ business: "", email: "", contact: "", link: "", service: "", keep: "3 years after your last order, or longer if a law requires it" });
  const [data, setData] = useState<Record<string, string>>({ name: DATA[0].why, email: DATA[1].why });
  const [share, setShare] = useState<string[]>([SHARE[0], SHARE[2]]);
  const [children, setChildren] = useState(false);
  const [noSale, setNoSale] = useState(false);
  const [deletes, setDeletes] = useState(false);
  const [copied, setCopied] = useState(false);

  const notice = useMemo(() => {
    const tidy = (text: string) => text.trim().replace(/[.\s]+$/, "");
    const name = f.business.trim() || "[Your business name]";
    const email = f.email.trim() || "[your email address]";
    const lines = [
      `How ${name} uses your personal data`,
      "",
      `This notice explains what personal data ${name} collects, why, and the choices you have under India's Digital Personal Data Protection Act, 2023.`,
      "",
      "What we collect and why",
      ...(Object.keys(data).length ? [] : ["[Tick at least one kind of data]"]),
      ...DATA.filter((d) => d.key in data).map((d) => `- ${d.label}: ${tidy(data[d.key]) || "[say why]"}.`),
      "",
      "What this lets us provide",
      `${tidy(f.service) || "[Describe the product or service, for example: online orders and home delivery]"}.`,
      "",
      "Who we share it with",
      share.length ? `We share only what is needed with: ${share.map((s) => s.toLowerCase()).join(", ")}.${noSale ? " We do not sell your personal data." : ""}` : `We do not share your personal data with other companies.${noSale ? " We do not sell it." : ""}`,
      "",
      "How long we keep it",
      `${tidy(f.keep) || "[How long]"}.${deletes ? " After that we delete it, unless a law requires us to keep it." : ""}`,
      ...(children ? ["", "Children", "We collect data about a person under 18 only with the verifiable consent of a parent or lawful guardian, unless the law allows otherwise."] : []),
      "",
      "Your choices",
      `Withdraw your consent, make a request or complain on this page: ${f.link.trim() || "[link to your privacy page]"}. You can also email ${email}.`,
      "Withdrawing is as easy as giving consent, and does not affect what we did before.",
      "You can ask us for a summary of your personal data, ask us to correct, update or delete it, name someone to act for you if you die or cannot act yourself, and raise a complaint.",
      `Contact: ${f.contact.trim() || "[name or role of the contact person]"}, ${email}. We reply within 90 days at most.`,
      "",
      "Complaints to the Board",
      "Tell us first and we will try to put it right. If we do not, you can complain to the Data Protection Board of India. The page above explains how.",
    ];
    return lines.join("\n");
  }, [f, data, share, children, noSale, deletes]);
  const missing = [...new Set(notice.match(/\[[^\]]+\]/g) ?? [])].map((m) => m.slice(1, -1).toLowerCase());

  const download = () => {
    const url = URL.createObjectURL(new Blob([notice], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "privacy-notice.txt" });
    a.click();
    URL.revokeObjectURL(url);
    track("tool_complete", { tool: "notice-generator" });
  };

  const copy = async () => {
    const ok = await navigator.clipboard.writeText(notice).then(() => true, () => false);
    if (!ok) return download();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
    track("tool_complete", { tool: "notice-generator" });
  };

  const field = (key: keyof typeof f, label: string, placeholder: string) => (
    <label className="block">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input className="field" value={f[key]} placeholder={placeholder} onChange={(e) => setF({ ...f, [key]: e.target.value })} />
    </label>
  );

  return (
    <ToolPage
      slug="privacy-notice-generator"
      title="A DPDP privacy notice in three minutes."
      intro="Tick what you collect, say why, and copy the notice. It covers what Rule 3 asks for, in words your customers can read."
      offer={{ text: "The notice is one of six things in the DPDP kit. From ₹19,999.", label: "See the other five", to: "/dpdp/" }}
      explain={
        <>
          <h2>What the law asks for</h2>
          <p>
            Rule 3 of the DPDP Rules 2025 says the notice must stand on its own, use clear and plain language, and
            include an itemised description of the data, the specific purpose, and the goods or services it makes
            possible. It must also link to a page on your site or app where people can withdraw consent, use their rights
            and find out how to complain to the Data Protection Board.
          </p>
          <p>
            Show it before or at the moment you collect the data. More detail in{" "}
            <Link to="/blog/dpdp-privacy-notice-what-to-include/">what a DPDP notice must include</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "Can I use this as it is?", a: "Treat it as a strong first draft. Read it against what you really do, fill any square brackets, and have a lawyer check it if you handle sensitive data." },
        { q: "Is a notice the same as a privacy policy?", a: "No. A notice is short and shown when you collect the data. A policy is the longer page behind it. You can have both." },
        { q: "Does it need to be in other languages?", a: "People must be able to read it in English or any of the 22 languages in the Eighth Schedule to the Constitution, so plan for translations of the languages your customers use." },
        { q: "Do you store what I type?", a: "No. The notice is written in your browser and nothing is sent to us." },
      ]}
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2">
        <div className="no-print space-y-9">
          <div className="grid gap-4 sm:grid-cols-2">
            {field("business", "Business name", "Asha Dental Care")}
            {field("service", "What you provide", "Dental care and appointment reminders")}
            {field("contact", "Contact person", "Clinic manager")}
            {field("email", "Contact email", "privacy@example.in")}
            {field("link", "Link to your privacy page", "https://example.in/privacy")}
            {field("keep", "How long you keep data", "3 years after your last order")}
          </div>
          <fieldset>
            <legend className="mb-3 text-lg font-medium">What do you collect, and why?</legend>
            <div className="space-y-2">
              {DATA.map((d) => {
                const on = d.key in data;
                return (
                  <div key={d.key}>
                    <label className="choice">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => {
                          const next = { ...data };
                          if (on) delete next[d.key];
                          else next[d.key] = d.why;
                          setData(next);
                        }}
                      />
                      {d.label}
                    </label>
                    {on && (
                      <input
                        className="field mt-1 text-[15px]"
                        aria-label={`Why you collect: ${d.label}`}
                        value={data[d.key]}
                        onChange={(e) => setData({ ...data, [d.key]: e.target.value })}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-lg font-medium">Who do you share it with?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {SHARE.map((s) => (
                <label key={s} className="choice text-[15px]">
                  <input type="checkbox" checked={share.includes(s)} onChange={() => setShare(share.includes(s) ? share.filter((x) => x !== s) : [...share, s])} />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-lg font-medium">Tick only what is true</legend>
            <div className="space-y-2">
              {(
                [
                  ["We never sell personal data", noSale, setNoSale],
                  ["We delete data when that time is up", deletes, setDeletes],
                  ["We hold data about people under 18", children, setChildren],
                ] as const
              ).map(([label, on, set]) => (
                <label key={label} className="choice">
                  <input type="checkbox" checked={on} onChange={() => set(!on)} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div>
          <div className="lg:sticky lg:top-24">
            <div className="max-h-none overflow-y-auto rounded-[4px] bg-surface p-6 shadow-[0_24px_60px_-30px_hsl(var(--deep)/0.5)] sm:p-9 lg:max-h-[68vh]" tabIndex={0} aria-label="Your notice">
              {notice.split("\n\n").map((block, i) => {
                const [first, ...rest] = block.split("\n");
                return (
                  <div key={i} className={i ? "mt-5" : ""}>
                    {i === 0 ? <p className="heading-md">{first}</p> : rest.length ? <p className="font-medium">{first}</p> : <p className="leading-relaxed text-graphite">{first}</p>}
                    {rest.map((line) => (
                      <p key={line} className={`mt-1 leading-relaxed text-graphite ${line.startsWith("- ") ? "pl-4 -indent-4" : ""}`}>
                        {line.startsWith("- ") ? `•  ${line.slice(2)}` : line}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
            {missing.length > 0 && (
              <p className="no-print mt-5 rounded-lg bg-signal px-4 py-3 text-[15px] leading-snug text-signal-ink">Still to fill in: {missing.join("; ")}.</p>
            )}
            <div className="no-print mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={copy} disabled={missing.length > 0} className="btn-ink disabled:opacity-40">
                {copied ? "Copied" : "Copy the notice"}
              </button>
              <button type="button" onClick={download} disabled={missing.length > 0} className="btn-outline disabled:opacity-40">
                Download as text
              </button>
            </div>
            <p className="no-print mt-4 text-sm text-graphite">A draft to review, not legal advice.</p>
          </div>
        </div>
      </div>
    </ToolPage>
  );
};
export default NoticeGenerator;
