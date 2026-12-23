import { IndustryPage, Phone, Tickbox, type IndustryContent } from "@/pages/dpdp/shared";

const Checkout = () => (
  <Phone name="A checkout page with a short notice and an unticked marketing box">
    <div className="px-5 py-6">
      <p className="text-xl font-medium tracking-tight">Delivery details</p>
      {["Name", "Phone", "Address"].map((l) => (
        <div key={l} className="mt-3.5">
          <p className="text-sm text-graphite">{l}</p>
          <span className="mt-1 block h-10 rounded-lg border border-ink/25 bg-surface" />
        </div>
      ))}
      <p className="mt-4 rounded-lg bg-signal px-3.5 py-2.5 text-sm text-signal-ink">We use these to deliver your order and share them with our courier. See or delete them any time.</p>
      <div className="mt-4">
        <Tickbox>Send me offers on WhatsApp</Tickbox>
      </div>
      <p className="mt-5 rounded-full bg-ink py-3 text-center font-medium text-paper">Pay ₹1,240</p>
    </div>
  </Phone>
);

const c: IndustryContent = {
  title: "DPDP for online stores.",
  intro: "Every order leaves a trail: name, address, phone, payment, pixel. We make each step lawful without slowing down your checkout.",
  picture: <Checkout />,
  spotsTitle: "Where customer data goes after they press buy",
  spots: [
    { where: "Checkout", fix: "A short notice at the point of collection, not buried in the footer.", plan: "Starter" },
    { where: "WhatsApp and SMS offers", fix: "A separate, unticked box. An order is not permission to market.", plan: "Starter" },
    { where: "Meta and Google pixels", fix: "Nothing loads until the visitor agrees, and you can prove it.", plan: "Starter" },
    { where: "Couriers and payment gateways", fix: "They act for you, so your contracts with them need data and security terms.", plan: "Growth" },
    { where: "CRM and abandoned carts", fix: "A stated purpose and a time limit for keeping them.", plan: "Growth" },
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
    { q: "Can we keep old customer lists?", a: "Yes, if you tell people. For data collected with consent before the duties start, you need to send a notice as soon as reasonably possible, and stop if they withdraw." },
    { q: "Do we have to delete customers after three years?", a: "That fixed limit is for very large platforms, with crores of users. Everyone else deletes data once its purpose is done, but not in the first year: the Rules ask you to keep personal data, traffic data and processing logs for at least one year. Tax and other laws may require longer." },
  ],
  closing: "Keep the sale. Keep the trust.",
};

const OnlineStores = () => <IndustryPage c={c} />;
export default OnlineStores;
