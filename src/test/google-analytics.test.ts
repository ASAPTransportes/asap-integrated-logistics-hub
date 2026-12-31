import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { waitFor } from "@testing-library/react";
import { initGoogleAnalytics, isOfficialAnalyticsHost } from "@/lib/google-analytics";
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
    stop = initGoogleAnalytics("G-SY05BKMYVJ", "www.asaptransportes.com.br");
    await flush();
    expect(document.getElementById("asap-google-analytics")).toBeNull();
    saveChoices({ analytics: "denied" });
    await flush();
    expect(document.getElementById("asap-google-analytics")).toBeNull();
    expect(gtag).not.toHaveBeenCalledWith("config", expect.anything(), expect.anything());
  });
  it("carrega uma única tag depois de aceitar e transmite a revogação", async () => {
    stop = initGoogleAnalytics("G-SY05BKMYVJ", "www.asaptransportes.com.br");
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
    stop = initGoogleAnalytics("G-SY05BKMYVJ", "www.asaptransportes.com.br");
    await flush();
    expect(document.getElementById("asap-google-analytics")).toBeNull();
  });
});

describe("domínio autorizado para análise", () => {
  it.each(["asaptransportes.com.br", "www.asaptransportes.com.br"])("permite somente o site oficial: %s", (host) => {
    expect(isOfficialAnalyticsHost(host)).toBe(true);
  });
  it.each([
    "localhost", "127.0.0.1", "asap-integrated-logistics-hub.lovable.app",
    "id-preview--f5a4f8b1-65e4-4176-8239-9305bf7724cc.lovable.app",
    "id-preview-6--f5a4f8b1-65e4-4176-8239-9305bf7724cc.lovable.app",
    "preview-abc123--asap.lovable.app", "asaptransportes.web2116.uni5.net",
    "www.asaptransportes.com.br.example.com", "outro.asaptransportes.com.br",
  ])("não carrega nem configura a tag fora do site oficial: %s", async (host) => {
    saveChoices({ analytics: "granted" });
    stop = initGoogleAnalytics("G-TEST123", host);
    await flush();
    expect(isOfficialAnalyticsHost(host)).toBe(false);
    expect(document.getElementById("asap-google-analytics")).toBeNull();
    expect(gtag.mock.calls.filter(call => call[0] === "config")).toHaveLength(0);
  });
});
