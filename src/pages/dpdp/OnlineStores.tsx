import { IndustryPage, type IndustryContent } from "@/pages/dpdp/shared";

const c: IndustryContent = {
  consent: [
    { ask: "Use my number for delivery updates", log: "Delivery updates" },
    { ask: "Send me offers on WhatsApp", log: "WhatsApp offers" },
  ],
  title: "DPDP for online stores.",
  intro: "Every order leaves a trail: name, address, phone, payment, pixel. We make each step of it lawful without slowing down your checkout.",
  spotsTitle: "Where customer data goes after they press buy",
  spots: [
    { where: "Checkout", fix: "A short notice at the point of collection, not buried in the footer." },
    { where: "WhatsApp and SMS offers", fix: "A separate, unticked box. An order is not permission to market." },
    { where: "Couriers and payment gateways", fix: "They act for you, so your contracts with them need data and security terms." },
    { where: "Meta and Google pixels", fix: "Nothing loads until the visitor agrees, and you can prove it." },
    { where: "Abandoned carts", fix: "A stated purpose and a time limit for keeping them." },
  ],
  watch: {
    title: "Pre-ticked boxes don't count.",
    body: (
      <>
        <p>Consent has to be free, specific, informed and given by a clear action. One box for everything does not meet that.</p>
        <p>Someone who signed up in one tap has to be able to leave in one tap. We build both.</p>
      </>
    ),
  },
  faqs: [
    { q: "We sell on Shopify. Does that cover us?", a: "Shopify protects its own platform. Your notices, consent, marketing lists and vendor contracts are still yours to sort out, and we set them up inside your Shopify store." },
    { q: "Can we keep old customer lists?", a: "Yes, if you tell people. For data collected with consent before the Act starts, you need to send a notice as soon as reasonably possible, and stop if they withdraw." },
    { q: "Do we have to delete customers after three years?", a: "That fixed limit is for very large platforms, with crores of users. Everyone else deletes data once its purpose is done, unless a law such as tax requires keeping it." },
  ],
  closing: "Keep the sale. Keep the trust.",
};

const OnlineStores = () => <IndustryPage c={c} />;
export default OnlineStores;
