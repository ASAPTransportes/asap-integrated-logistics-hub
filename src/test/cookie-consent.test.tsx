import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { readChoice } from "@/lib/consent";

const consentWindow = window as Window & { consentAskEverywhere?: boolean };

function renderConsent() {
  return render(<MemoryRouter><CookieConsent /></MemoryRouter>);
}

beforeEach(() => {
  localStorage.clear();
  consentWindow.consentAskEverywhere = true;
});

describe("aviso de privacidade", () => {
  it("oferece acesso à política e guarda a autorização de análise", async () => {
    renderConsent();
    await screen.findByRole("region", { name: "Preferências de privacidade" });
    expect(screen.getByRole("link", { name: "Política de privacidade" })).toHaveAttribute("href", "/politica-de-privacidade");

    fireEvent.click(screen.getByRole("button", { name: "Aceitar" }));

    await waitFor(() => expect(readChoice("analytics")).toBe("granted"));
    expect(screen.queryByRole("region", { name: "Preferências de privacidade" })).not.toBeInTheDocument();
  });

  it("guarda a recusa sem autorizar análise", async () => {
    renderConsent();
    fireEvent.click(await screen.findByRole("button", { name: "Recusar" }));

    await waitFor(() => expect(readChoice("analytics")).toBe("denied"));
    expect(screen.queryByRole("region", { name: "Preferências de privacidade" })).not.toBeInTheDocument();
  });

  it("abre as configurações pelo rodapé e salva uma nova escolha", async () => {
    localStorage.setItem("cookie_consent_analytics", JSON.stringify({ choice: "denied", at: Date.now() }));
    render(<MemoryRouter><CookieConsent /><Footer /></MemoryRouter>);

    fireEvent.click(screen.getByRole("button", { name: "Configurações de cookies" }));
    const analyticsSwitch = await screen.findByRole("switch", { name: "Permitir análise fornecida pela Lovable e pelo Google Analytics" });
    expect(analyticsSwitch).toHaveAttribute("aria-checked", "false");
    expect(screen.getByText("Necessários")).toBeInTheDocument();

    fireEvent.click(analyticsSwitch);
    fireEvent.click(screen.getByRole("button", { name: "Salvar escolhas" }));

    await waitFor(() => expect(readChoice("analytics")).toBe("granted"));
  });
});
