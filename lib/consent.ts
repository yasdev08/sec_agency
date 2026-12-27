import { sendGAEvent } from "@next/third-parties/google";

export type Consent = "granted" | "denied";

const KEY = "cookie-consent";
// The visitor is asked again after six months
const MAX_AGE = 182 * 24 * 60 * 60 * 1000;

export const OPEN_COOKIES_EVENT = "open-cookie-settings";

export function readConsent(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved || Date.now() - saved.at > MAX_AGE) return null;
    return saved.value === "granted" ? "granted" : "denied";
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
  } catch {
    // Storage is blocked: the choice only lasts for this page
  }
}

export function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_g")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain && `; domain=${domain}`}`;
    }
  }
}

/** Counts a sent form in Google Analytics. No personal data is included. */
export function trackLead(form: "devis" | "contact") {
  if (readConsent() !== "granted") return;
  sendGAEvent("event", "generate_lead", { form_name: form });
}
