/*
 * Every price and plan on the site lives here.
 * When a payment page exists for a plan, paste its address into `pay` and the order page
 * shows a "Pay now" button for it. Nothing else needs to change.
 */

export type FormKind = "dpdp" | "receptionist" | "proposal" | "guardsync" | "gsa" | "custom";

export type Offer = {
  product: string;
  plan: string;
  price: string;
  unit: string;
  form: FormKind;
  page: string;
  /** Payment page address (Razorpay or Paddle) */
  pay?: string;
};

export const OFFERS = {
  "dpdp-starter": { product: "DPDP kit", plan: "Starter", price: "₹19,999", unit: "one-time, before tax", form: "dpdp", page: "/dpdp/" },
  "dpdp-growth": { product: "DPDP kit", plan: "Growth", price: "₹49,999", unit: "one-time, before tax", form: "dpdp", page: "/dpdp/" },
  "guardsync-pilot": { product: "GuardSync", plan: "3-week pilot", price: "Free", unit: "then ₹25 per guard a month, before tax", form: "guardsync", page: "/guardsync/" },
  "bid-review": { product: "Proposal writing", plan: "Bid review", price: "$350", unit: "per solicitation", form: "proposal", page: "/proposal-writing/" },
  "full-proposal": { product: "Proposal writing", plan: "Full proposal", price: "from $3,500", unit: "fixed quote first", form: "proposal", page: "/proposal-writing/" },
  "receptionist-starter": { product: "AI receptionist", plan: "Starter", price: "£249", unit: "a month, plus £495 setup, before tax", form: "receptionist", page: "/ai-receptionist/" },
  "receptionist-pro": { product: "AI receptionist", plan: "Pro", price: "£399", unit: "a month, plus £495 setup, before tax", form: "receptionist", page: "/ai-receptionist/" },
  gsa: { product: "GSA Schedule", plan: "Offer support", price: "Quote", unit: "based on your scope", form: "gsa", page: "/gsa-consulting/" },
  custom: { product: "Custom project", plan: "Software, AI or advice", price: "Quote", unit: "before any work starts", form: "custom", page: "/" },
} satisfies Record<string, Offer>;

export type OfferKey = keyof typeof OFFERS;

export const isOffer = (key: string | null): key is OfferKey => !!key && key in OFFERS;

/** Link to the order page with this plan already chosen */
export const orderLink = (key: OfferKey, extra = "") => `/start/?plan=${key}${extra}`;

export const GUARD_PRICE = 25;

/** Optional add-on for either DPDP plan */
export const CARE_PLAN = { price: "₹1,499", unit: "a month, before tax" };

/** AI receptionist, for the calculator: 12 months of Starter plus setup */
export const RECEPTIONIST_FIRST_YEAR = 12 * 249 + 495;
