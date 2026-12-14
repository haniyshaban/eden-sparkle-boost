import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OfferPage, mailto, type OfferContent } from "@/components/OfferPage";
import { usePageTitle } from "@/lib/site";

/* Swap each mailto for its online checkout link (e.g. a Razorpay payment page) when ready */
const CHECKOUT = {
  starter: mailto("DPDP Starter plan", "I'd like to sign up for the DPDP Starter plan.\n\nBusiness name:\nWebsite:"),
  growth: mailto("DPDP Growth plan", "I'd like to sign up for the DPDP Growth plan.\n\nBusiness name:\nWebsite:"),
  care: mailto("DPDP Care plan", "I'd like to add the DPDP Care plan.\n\nBusiness name:\nWebsite:"),
};

const DEADLINE = new Date("2027-05-13T00:00:00+05:30").getTime();

/** Days left until enforcement. Worked out in the browser so the pre-built page never shows a stale number. */
const DaysLeft = () => {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(Math.max(0, Math.ceil((DEADLINE - Date.now()) / 86400000))), []);
  return days === null ? null : <p className="mt-2 text-paper/70">{days} days to go</p>;
};

const content: OfferContent = {
  kicker: "DPDP Act 2023 | Fully enforceable from 13 May 2027",
  title: "Get your business DPDP-ready in 7 days.",
  intro:
    "India's data protection rules take full effect on 13 May 2027, with penalties of up to ₹250 crore. We set up what a small business needs: privacy notice, consent banner, consent records and a breach plan. Sign up and pay online, no calls needed.",
  primaryCta: "Get started from ₹19,999",
  secondary: { label: "How it works", href: "#how" },
  heroCard: (
    <>
      <p className="text-sm text-paper/70">Full enforcement</p>
      <p className="mt-2 text-5xl font-light tracking-tight">13 May 2027</p>
      <DaysLeft />
      <p className="mt-8 border-t border-paper/15 pt-6 text-[15px] leading-relaxed text-paper/80">
        Notice, consent, security safeguards, breach reporting and customer rights all apply from this date.
      </p>
    </>
  ),
  audience: {
    title: "Collect names, phone numbers or emails? This law covers you.",
    intro: "We work with small businesses that hold customer data but don't have a legal or compliance team.",
    items: [
      "Clinics and diagnostic centres",
      "Schools, coaching and tuition centres",
      "D2C and e-commerce brands",
      "Startups and SaaS products",
      "Hotels, gyms and salons",
      "Real estate and agencies",
    ],
  },
  features: {
    id: "includes",
    title: "What we set up for you",
    items: [
      { title: "Data audit", desc: "We map what personal data your website, app, forms and WhatsApp collect, and where it goes." },
      { title: "Privacy notice", desc: "A clear notice in plain language that tells customers what you collect and why." },
      { title: "Consent banner and forms", desc: "Clear consent on your site and sign-up forms, with an easy way to withdraw it." },
      { title: "Consent records", desc: "A timestamped log of who agreed to what, ready if you are ever asked to show it." },
      { title: "Customer request form", desc: "A simple way for customers to ask to see, correct or delete their data." },
      { title: "Breach plan", desc: "A step-by-step plan for a data leak, plus a one-page guide for your staff." },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      { title: "Sign up and pay", desc: "Pick a plan and pay online. It takes two minutes." },
      { title: "Tell us about your data", desc: "A short online form: your website, forms, apps and what customer data you collect." },
      { title: "We set it up in 7 days", desc: "We email you progress as we work. You review and approve each piece." },
      { title: "Stay compliant", desc: "Your consent records and request inbox keep running, and we update you when rules change." },
    ],
  },
  pricing: {
    title: "Simple, fixed pricing",
    intro: "One-time setup, then an optional care plan.",
    plans: [
      {
        name: "Starter",
        tagline: "For a website with a few forms",
        price: "₹19,999",
        unit: "one-time",
        desc: "Data audit, privacy notice, consent banner, consent records, request form and breach plan for one website.",
        cta: { label: "Get Starter", href: CHECKOUT.starter },
      },
      {
        name: "Growth",
        tagline: "For a website plus an app or CRM",
        price: "₹49,999",
        unit: "one-time",
        desc: "Everything in Starter, plus app and CRM data, a vendor contract checklist and a staff training session.",
        cta: { label: "Get Growth", href: CHECKOUT.growth },
        featured: true,
      },
      {
        name: "Care plan",
        tagline: "Keep it running after setup",
        price: "₹1,499",
        unit: "per month",
        desc: "Hosted consent records, customer request inbox, rule-change updates and a yearly review.",
        cta: { label: "Add Care plan", href: CHECKOUT.care },
      },
    ],
  },
  faqs: [
    {
      q: "Does the DPDP Act apply to my small business?",
      a: (
        <>
          In most cases, yes. It covers businesses that collect personal data of people in India in digital form. We
          confirm your position when we review your onboarding form. See our{" "}
          <Link to="/blog/dpdp-compliance-checklist" className="text-link text-ink">
            DPDP compliance checklist
          </Link>{" "}
          for the 10 steps.
        </>
      ),
    },
    {
      q: "What changes on 13 May 2027?",
      a: "The main duties become enforceable: notice, consent, security safeguards, breach reporting, and customers' rights to access, correct and erase their data.",
    },
    {
      q: "Do I need to register a Consent Manager?",
      a: "No. Consent Managers are optional registered intermediaries. Most businesses only need their own consent setup, which we build.",
    },
    { q: "How long does setup take?", a: "Seven working days from when you complete the onboarding form." },
  ],
  closing: {
    title: "Be DPDP-ready before 13 May 2027",
    text: "Sign up online today and we start on your setup straight away.",
    cta: "Choose your plan",
  },
  footnote: "Eden Labs provides implementation support, not legal advice.",
};

const DpdpCompliance = () => {
  usePageTitle("DPDP compliance for small businesses: ready in 7 days | Eden Labs");
  return <OfferPage content={content} />;
};

export default DpdpCompliance;
