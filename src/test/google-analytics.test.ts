import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { waitFor } from "@testing-library/react";
import { initGoogleAnalytics } from "@/lib/google-analytics";
import { saveChoices } from "@/lib/consent";

let stop = () => {};
const gtag = vi.fn();
beforeEach(() => {
  localStorage.clear();
  Object.assign(window, { consentAskEverywhere: true, gtag });
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
  gtag.mockClear();
});
afterEach(() => {
  stop();
  document.getElementById("asap-google-analytics")?.remove();
});
const flush = () => new Promise<void>(resolve => queueMicrotask(resolve));

describe("Google Analytics com autorização", () => {
  it("não carrega antes da escolha nem após recusa", async () => {
    stop = initGoogleAnalytics("G-SY05BKMYVJ");
    await flush();
    expect(document.getElementById("asap-google-analytics")).toBeNull();
    saveChoices({ analytics: "denied" });
    await flush();
    expect(document.getElementById("asap-google-analytics")).toBeNull();
    expect(gtag).not.toHaveBeenCalledWith("config", expect.anything(), expect.anything());
  });
  it("carrega uma única tag depois de aceitar e transmite a revogação", async () => {
    stop = initGoogleAnalytics("G-SY05BKMYVJ");
    saveChoices({ analytics: "granted" });
    await waitFor(() => expect(document.getElementById("asap-google-analytics")).not.toBeNull());
    expect(document.getElementById("asap-google-analytics")).toHaveAttribute("src", "https://www.googletagmanager.com/gtag/js?id=G-SY05BKMYVJ");
    saveChoices({ analytics: "granted" });
    await flush();
    expect(gtag.mock.calls.filter(call => call[0] === "config")).toHaveLength(1);
    saveChoices({ analytics: "denied" });
    expect(gtag).toHaveBeenLastCalledWith("consent", "update", { analytics_storage: "denied" });
  });
  it("respeita o sinal de privacidade mesmo com autorização salva", async () => {
    saveChoices({ analytics: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    stop = initGoogleAnalytics("G-SY05BKMYVJ");
    await flush();
    expect(document.getElementById("asap-google-analytics")).toBeNull();
  });
});