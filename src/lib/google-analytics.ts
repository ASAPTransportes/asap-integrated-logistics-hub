import { canTrack, onConsentChange } from "@/lib/consent";
import { company } from "@/lib/company";

export function isOfficialAnalyticsHost(hostname: string): boolean {
  const officialHost = new URL(company.siteUrl).hostname.toLowerCase();
  const apexHost = officialHost.replace(/^www\./, "");
  return [apexHost, `www.${apexHost}`].includes(hostname.toLowerCase());
}

/** Uses the existing consent queue; GA4 enhanced measurement owns route page views. */
export function initGoogleAnalytics(
  measurementId = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY,
  hostname = window.location.hostname,
) {
  if (!isOfficialAnalyticsHost(hostname)) return () => {};
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId)) return () => {};

  let active = true;
  const start = async () => {
    if (!(await canTrack("analytics")) || !active || document.getElementById("asap-google-analytics")) return;
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (!gtag) return;

    gtag("set", "developer_id.dZjgwMW", true);
    gtag("js", new Date());
    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement("script");
    script.id = "asap-google-analytics";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  };

  void start();
  const unsubscribe = onConsentChange(() => { void start(); });
  return () => { active = false; unsubscribe(); };
}