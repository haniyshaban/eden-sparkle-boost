import { Suspense, type ComponentType } from "react";
import { normalise } from "@/site/pages";

/*
 * Which component draws which address. Each page is its own small download, fetched when needed.
 * The build loads them all up front (see entry-server.tsx) to write each page's HTML.
 */

type Module = { default: ComponentType };

const loaders: Record<string, () => Promise<Module>> = {
  "/": () => import("@/pages/Index"),
  "/custom-software/": () => import("@/pages/CustomSoftware"),
  "/guardsync/": () => import("@/pages/GuardSync"),
  "/guardsync/privacy/": () => import("@/pages/GuardSyncPrivacy"),
  "/gsa-consulting/": () => import("@/pages/GsaConsulting"),
  "/dpdp/": () => import("@/pages/dpdp/DpdpCompliance"),
  "/dpdp/clinics/": () => import("@/pages/dpdp/Clinics"),
  "/dpdp/schools/": () => import("@/pages/dpdp/Schools"),
  "/dpdp/online-stores/": () => import("@/pages/dpdp/OnlineStores"),
  "/dpdp/saas/": () => import("@/pages/dpdp/Saas"),
  "/dpdp/sample/": () => import("@/pages/samples/DpdpSample"),
  "/proposal-writing/sample-review/": () => import("@/pages/samples/BidReviewSample"),
  "/proposal-writing/": () => import("@/pages/ProposalWriting"),
  "/ai-receptionist/": () => import("@/pages/AiReceptionist"),
  "/tools/": () => import("@/pages/tools/Tools"),
  "/tools/dpdp-readiness-check/": () => import("@/pages/tools/DpdpReadiness"),
  "/tools/privacy-notice-generator/": () => import("@/pages/tools/NoticeGenerator"),
  "/tools/missed-call-calculator/": () => import("@/pages/tools/MissedCalls"),
  "/tools/bid-no-bid/": () => import("@/pages/tools/BidNoBid"),
  "/tools/guard-calculator/": () => import("@/pages/tools/GuardStaffing"),
  "/blog/": () => import("@/pages/blog/Blog"),
  "/blog/dpdp-compliance-checklist/": () => import("@/pages/blog/DpdpChecklist"),
  "/blog/does-dpdp-act-apply-to-small-business/": () => import("@/pages/blog/DoesDpdpApply"),
  "/blog/dpdp-privacy-notice-what-to-include/": () => import("@/pages/blog/PrivacyNotice"),
  "/blog/dpdp-penalties-explained/": () => import("@/pages/blog/Penalties"),
  "/blog/dpdp-vs-gdpr/": () => import("@/pages/blog/DpdpVsGdpr"),
  "/blog/do-i-need-a-consent-manager/": () => import("@/pages/blog/ConsentManager"),
  "/blog/rfp-compliance-matrix/": () => import("@/pages/blog/ComplianceMatrix"),
  "/blog/cost-of-missed-calls-uk/": () => import("@/pages/blog/MissedCallsUk"),
  "/start/": () => import("@/pages/Start"),
  "/contact/": () => import("@/pages/Contact"),
  "/privacy/": () => import("@/pages/legal/Privacy"),
  "/terms/": () => import("@/pages/legal/Terms"),
  "/refunds/": () => import("@/pages/legal/Refunds"),
  "404": () => import("@/pages/NotFound"),
};

export const routes = Object.keys(loaders).filter((r) => r !== "404");
export const routeFor = (path: string) => (normalise(path) in loaders ? normalise(path) : "404");

const ready = new Map<string, ComponentType>();
const pending = new Map<string, Promise<void>>();

export const preload = (route: string) => {
  if (ready.has(route)) return Promise.resolve();
  let p = pending.get(route);
  if (!p) {
    p = loaders[route]().then((m) => void ready.set(route, m.default));
    pending.set(route, p);
  }
  return p;
};

const Loaded = ({ route }: { route: string }) => {
  const Page = ready.get(route);
  if (!Page) throw preload(route); // Suspense waits for this, then draws the page
  return <Page />;
};

export const RoutePage = ({ route }: { route: string }) => (
  <Suspense fallback={<div className="min-h-screen bg-paper" />}>
    <Loaded route={route} />
  </Suspense>
);
