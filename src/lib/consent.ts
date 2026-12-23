import { ANALYTICS_ID } from "@/lib/site";

/*
 * Google Analytics loads only after the visitor allows it, and never before.
 * We sell consent setup, so our own site has to do it properly.
 */

type Choice = "allowed" | "refused";
const KEY = "eden-analytics";
export const OPEN_CHOICES = "eden:open-choices";

type Win = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export const readChoice = (): Choice | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "allowed" || v === "refused" ? v : null;
  } catch {
    return null;
  }
};

export const loadAnalytics = () => {
  const w = window as Win;
  if (w.gtag || import.meta.env.MODE !== "production") return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // gtag needs the real arguments object, not an array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", ANALYTICS_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
  document.head.appendChild(s);
};

export const saveChoice = (choice: Choice) => {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Private browsing: the choice lasts for this page only
  }
  if (choice === "allowed") {
    loadAnalytics();
    return;
  }
  // Clear Google's cookies if an earlier choice had set them
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.edenlabs.app`;
    }
  });
};

/** Counts an action, only if the visitor allowed analytics. Never pass personal details. */
export const track = (event: string, details?: Record<string, string | number>) => {
  (window as Win).gtag?.("event", event, details);
};
