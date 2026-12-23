import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { track } from "@/lib/consent";
import { CARE_PLAN, OFFERS, isOffer, type FormKind, type Offer, type OfferKey } from "@/lib/offers";
import { EMAIL, FORM_ENDPOINT, WHATSAPP, whatsappLink } from "@/lib/site";

type Field = { key: string; label: string; type?: "text" | "email" | "tel" | "url" | "date" | "number" | "area" | "select" | "checks"; options?: string[]; required?: boolean; hint?: string };

const COMMON: Field[] = [
  { key: "name", label: "Your name", required: true },
  { key: "email", label: "Work email", type: "email", required: true },
  { key: "phone", label: "Phone or WhatsApp number", type: "tel" },
  { key: "business", label: "Business name", required: true },
];

const FIELDS: Record<FormKind, Field[]> = {
  dpdp: [
    { key: "website", label: "Website" },
    { key: "industry", label: "What kind of business?", type: "select", options: ["Clinic or lab", "School or coaching", "Online store", "SaaS or startup", "Agency", "Something else"], required: true },
    { key: "care", label: `Add the care plan, ${CARE_PLAN.price} ${CARE_PLAN.unit}?`, type: "select", options: ["Yes", "No", "Tell me more"] },
    { key: "notes", label: "Anything we should know?", type: "area" },
  ],
  receptionist: [
    { key: "trade", label: "What does your business do?", required: true },
    { key: "missed", label: "Roughly how many calls do you get a week?", type: "number" },
    { key: "calendar", label: "Where do you keep bookings?", type: "select", options: ["Google Calendar", "Outlook", "A booking system", "Paper", "We don't take bookings"] },
    { key: "notes", label: "Anything we should know?", type: "area" },
  ],
  proposal: [
    { key: "solicitation", label: "Solicitation number or link", required: true },
    { key: "agency", label: "Agency and state" },
    { key: "due", label: "Due date", type: "date" },
    { key: "role", label: "How are you bidding?", type: "select", options: ["Prime", "Subcontractor", "Not decided"] },
    { key: "notes", label: "Anything that worries you about this bid?", type: "area" },
  ],
  guardsync: [
    { key: "guards", label: "How many guards do you have?", type: "number", required: true },
    { key: "sites", label: "How many sites?", type: "number" },
    { key: "today", label: "How do you track attendance today?", type: "select", options: ["Paper register", "WhatsApp", "Spreadsheet", "Another app", "We don't"] },
    { key: "notes", label: "What do you most want to fix?", type: "area" },
  ],
  gsa: [
    { key: "sell", label: "What do you sell?", required: true },
    { key: "years", label: "Years in business", type: "select", options: ["Under 2", "2 to 5", "Over 5"] },
    { key: "sam", label: "Registered in SAM.gov?", type: "select", options: ["Yes, active", "Expired", "No", "Not sure"] },
    { key: "notes", label: "Anything else?", type: "area" },
  ],
  custom: [
    { key: "about", label: "What sounds most like you?", type: "select", options: ["Everything lives in spreadsheets", "Someone retypes documents all day", "Our tools don't talk to each other", "We still run on paper", "We don't know where to start", "Something else"], required: true },
    { key: "problem", label: "Tell us about it", type: "area", required: true, hint: "Two lines is plenty. What takes too long, and who does it today?" },
    { key: "people", label: "How many people would use it?", type: "select", options: ["1 to 5", "6 to 20", "21 to 100", "Over 100"] },
    { key: "when", label: "When do you need it?", type: "select", options: ["As soon as possible", "In 1 to 3 months", "This year", "Just looking"] },
  ],
};

const ABOUT: Record<string, string> = {
  spreadsheets: FIELDS.custom[0].options![0],
  documents: FIELDS.custom[0].options![1],
  connections: FIELDS.custom[0].options![2],
  paper: FIELDS.custom[0].options![3],
  unsure: FIELDS.custom[0].options![4],
};

const ORDER_GROUPS: [string, OfferKey[]][] = [
  ["Something built for you", ["custom"]],
  ["DPDP kit", ["dpdp-starter", "dpdp-growth"]],
  ["GuardSync", ["guardsync-pilot"]],
  ["Proposal writing", ["bid-review", "full-proposal"]],
  ["AI receptionist", ["receptionist-starter", "receptionist-pro"]],
  ["GSA Schedule", ["gsa"]],
];

const NEXT: Record<FormKind, string> = {
  dpdp: "We reply within one working day with your invoice and a short onboarding form. The 7 working days start when that form is back.",
  receptionist: "We reply within one working day with a few questions about how you answer the phone. Then we build your line and send you a number to ring. You pay only if you want to keep it.",
  proposal: "We reply within one working day with your invoice or a fixed quote, and a checklist of what we need. A review takes 48 hours from when we have your documents.",
  guardsync: "We reply within one working day to agree a start date and set up your sites and guards. No payment for the first 3 weeks.",
  gsa: "We reply within one working day with a first view on eligibility and a quote.",
  custom: "We reply within one working day with questions if we have any, then what we would do, how long it takes and what it costs.",
};

const TITLE: Record<FormKind, string> = {
  dpdp: "Order your DPDP kit.",
  receptionist: "Ask for your test line.",
  proposal: "Send us your bid.",
  guardsync: "Start your free pilot.",
  gsa: "Get a GSA quote.",
  custom: "Tell us what you need.",
};

const DRAFT = "eden-order";

const Start = () => {
  // Unknown until the link has been read, so the pre-built page never shows the wrong product
  const [plan, setPlan] = useState<OfferKey | null>(null);
  const [values, setValues] = useState<Record<string, string | string[]>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<"" | "email" | "posted" | "failed">("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  // The plan arrives in the link, for example /start/?plan=dpdp-starter
  const { search } = useLocation();
  useEffect(() => {
    const q = new URLSearchParams(search);
    let draft: { plan?: string; search?: string; values?: Record<string, string | string[]> } = {};
    try {
      draft = JSON.parse(sessionStorage.getItem(DRAFT) ?? "{}");
    } catch {
      // No storage: start with an empty form
    }
    // After a reload the draft wins. After a new link, the link wins but what was typed stays.
    const asked = draft.search === search && draft.plan ? draft.plan : q.get("plan");
    setPlan(isOffer(asked) ? asked : "custom");
    const about = ABOUT[q.get("about") ?? ""];
    const guards = q.get("guards");
    setValues((v) => ({ ...draft.values, ...v, ...(about && { about }), ...(guards && /^\d{1,5}$/.test(guards) && { guards }) }));
  }, [search]);

  useEffect(() => {
    if (!plan) return;
    try {
      sessionStorage.setItem(DRAFT, JSON.stringify({ plan, search, values }));
    } catch {
      // Private browsing: the draft lasts until the page closes
    }
  }, [plan, search, values]);

  const offer: Offer = OFFERS[plan ?? "custom"];
  const fields = useMemo(() => [...COMMON, ...FIELDS[offer.form]], [offer.form]);

  const summary = useMemo(() => {
    const lines = [`${offer.product}: ${offer.plan} (${offer.price}, ${offer.unit})`, ""];
    fields.forEach((f) => {
      const v = values[f.key];
      const value = Array.isArray(v) ? v.join(", ") : v;
      if (value) lines.push(`${f.label.replace(/\?$/, "")}: ${value}`);
    });
    return lines.join("\n");
  }, [offer, fields, values]);

  const subject = `${offer.product}: ${offer.plan}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found: Record<string, string> = {};
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    fields.forEach((f) => {
      const v = values[f.key];
      if (f.required && !(typeof v === "string" && v.trim())) found[f.key] = f.type === "select" ? "Choose one" : "Fill this in";
      else if (f.type === "number" && v && !(Number(v) >= 1)) found[f.key] = "Enter 1 or more";
      else if (f.type === "date" && typeof v === "string" && v && v < today) found[f.key] = "This date has passed";
      else if (f.type === "email" && typeof v === "string" && !/^\S+@\S+\.\S+$/.test(v.trim())) found[f.key] = "Check this email address";
    });
    setErrors(found);
    const first = fields.find((f) => found[f.key]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first.key}"]`)?.focus();
      return;
    }

    if (!FORM_ENDPOINT) {
      // Only an attempt: we cannot see whether the email was sent
      track("order_email_opened", { plan: plan ?? "custom" });
      window.location.href = mailto;
      setSent("email");
    } else {
      setBusy(true);
      const ok = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ subject, plan, ...values }),
      })
        .then((r) => r.ok)
        .catch(() => false);
      setBusy(false);
      if (ok) track("generate_lead", { plan: plan ?? "custom" });
      setSent(ok ? "posted" : "failed");
    }
    window.setTimeout(() => done.current?.focus(), 50);
  };

  const set = (key: string, value: string | string[]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: "" }));
  };

  return (
    <div className="min-h-screen">
      <Header cta={{ label: "Contact", to: "/contact/" }} />
      <main id="main" className="page grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 pb-24 pt-28 md:pt-36 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          {sent ? (
            <div>
              <h1 ref={done} tabIndex={-1} className="heading-xl outline-none">
                {sent === "posted" ? "Got it. Thank you." : sent === "failed" ? "That didn't go through." : "Now press send."}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">
                {sent === "posted"
                  ? NEXT[offer.form]
                  : sent === "failed"
                    ? `Your answers are safe below. Copy them and email them to ${EMAIL}.`
                    : `We don't have your order until you send the email that just opened.${offer.form === "proposal" ? " Attach the solicitation files if you have them." : ""}`}
              </p>
              {offer.pay && sent === "posted" && (
                <a href={offer.pay} className="btn-signal mt-7">
                  Pay now
                </a>
              )}
              {sent !== "posted" && (
                <>
                  <p className="mt-9 text-lg font-medium">Nothing opened? Send it another way.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {WHATSAPP && (
                      <a href={whatsappLink(`${subject}\n\n${summary}`)} target="_blank" rel="noreferrer" className="btn-ink">
                        WhatsApp
                      </a>
                    )}
                    <a href={gmail} target="_blank" rel="noreferrer" className="btn-ink">
                      Open in Gmail
                    </a>
                    <a href={mailto} className="btn-outline">
                      Try my email app again
                    </a>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={async () => {
                        const ok = await navigator.clipboard?.writeText(`${subject}\n\n${summary}`).then(() => true, () => false);
                        setCopied(ok ? "yes" : "no");
                      }}
                    >
                      {copied === "yes" ? "Copied" : "Copy my answers"}
                    </button>
                  </div>
                  <p className="mt-3 text-[15px] text-graphite" aria-live="polite">
                    {copied === "no" ? "Your browser blocked copying. Press and hold the text below to select it." : `If you copy it, send it to ${EMAIL}.`}
                  </p>
                  <pre className="mt-5 whitespace-pre-wrap rounded-lg bg-surface p-5 font-sans text-[15px] leading-relaxed text-graphite [overflow-wrap:anywhere]">{summary}</pre>
                </>
              )}
              <p className="mt-8">
                <button type="button" onClick={() => setSent("")} className="text-link">
                  Change something
                </button>
              </p>
            </div>
          ) : (
            <>
              <h1 className="heading-xl">{plan ? TITLE[offer.form] : "Tell us what you need."}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite">
                Two minutes. We reply within one working day.
              </p>

              <form ref={form} onSubmit={submit} noValidate className="mt-10 max-w-2xl space-y-6">
                <label className="block">
                  <span className="mb-1.5 block font-medium">What would you like?</span>
                  <select className="field" value={plan ?? "custom"} onChange={(e) => setPlan(e.target.value as OfferKey)}>
                    {ORDER_GROUPS.map(([group, keys]) => (
                      <optgroup key={group} label={group}>
                        {keys.map((k) => (
                          <option key={k} value={k}>
                            {k === "custom" ? "A custom project" : `${OFFERS[k].plan}, ${OFFERS[k].price}`}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>

                <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                  {fields.map((f) => {
                    const error = errors[f.key];
                    const value = values[f.key] ?? "";
                    const wide = f.type === "area" || f.type === "checks" || f.key === "about";
                    const props = {
                      name: f.key,
                      className: "field",
                      value: value as string,
                      "aria-invalid": !!error,
                      "aria-describedby": error ? `${f.key}-error` : f.hint ? `${f.key}-hint` : undefined,
                    };
                    if (f.type === "checks") {
                      const picked = (values[f.key] as string[]) ?? [];
                      return (
                        <fieldset key={f.key} className="sm:col-span-2">
                          <legend className="mb-2 font-medium">{f.label}</legend>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {f.options!.map((o) => (
                              <label key={o} className="choice text-[15px]">
                                <input type="checkbox" checked={picked.includes(o)} onChange={() => set(f.key, picked.includes(o) ? picked.filter((x) => x !== o) : [...picked, o])} />
                                {o}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      );
                    }
                    return (
                      <label key={f.key} className={`block ${wide ? "sm:col-span-2" : ""}`}>
                        <span className="mb-1.5 block font-medium">
                          {f.label}
                          {!f.required && <span className="font-normal text-graphite"> (optional)</span>}
                        </span>
                        {f.type === "area" ? (
                          <textarea {...props} rows={4} onChange={(e) => set(f.key, e.target.value)} />
                        ) : f.type === "select" ? (
                          <select {...props} onChange={(e) => set(f.key, e.target.value)}>
                            <option value="">Choose one</option>
                            {f.options!.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            {...props}
                            type={f.type ?? "text"}
                            min={f.type === "number" ? 1 : undefined}
                            autoComplete={{ name: "name", email: "email", phone: "tel", business: "organization", website: "url" }[f.key]}
                            onChange={(e) => set(f.key, e.target.value)}
                          />
                        )}
                        {f.hint && !error && (
                          <span id={`${f.key}-hint`} className="mt-1.5 block text-sm text-graphite">
                            {f.hint}
                          </span>
                        )}
                        {error && (
                          <span id={`${f.key}-error`} className="mt-1.5 block text-sm font-medium text-[hsl(0_60%_42%)]">
                            {error}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-tint p-5 leading-relaxed lg:hidden">
                  <p className="font-medium">What happens next</p>
                  <p className="mt-1 text-graphite">{NEXT[offer.form]} Nothing is charged until you have seen the invoice.</p>
                </div>

                <div>
                  <button type="submit" disabled={busy} className="btn-ink w-full sm:w-auto">
                    {busy ? "Sending" : FORM_ENDPOINT ? "Send" : "Send by email"}
                  </button>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-graphite">
                    We use these answers only to reply and deliver your order. See the{" "}
                    <Link to="/privacy/" className="text-link">
                      privacy notice
                    </Link>{" "}
                    and{" "}
                    <Link to="/terms/" className="text-link">
                      terms
                    </Link>
                    .
                  </p>
                </div>
              </form>
            </>
          )}
        </div>

        <aside className={`order-first lg:order-none ${!plan || offer.form === "custom" ? "hidden lg:block" : ""}`}>
          <div className={`rounded-[1.5rem] bg-deep p-5 text-on-deep lg:sticky lg:top-24 lg:rounded-[2rem] lg:p-9 ${plan ? "" : "invisible"}`}>
            <p className="text-on-deep/75 lg:text-lg">
              {offer.product}, {offer.plan}
            </p>
            <p className="mt-1 text-4xl font-light tracking-[-0.045em] text-signal lg:mt-5 lg:text-5xl">{offer.price}</p>
            <p className="mt-1 text-on-deep/75">{offer.unit}</p>
            <div className="mt-7 hidden border-t border-on-deep/20 pt-5 lg:block">
              <p className="font-medium">What happens next</p>
              <p className="mt-1.5 leading-relaxed text-on-deep/80">{NEXT[offer.form]}</p>
              <p className="mt-3 leading-relaxed text-on-deep/80">Nothing is charged until you have seen the invoice.</p>
            </div>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
};
export default Start;
