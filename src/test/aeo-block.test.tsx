import { render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { AEO_MARK_ALT } from "@/components/AeoBlock";
import { credentialRollerLogos } from "@/components/LogoMarquee";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

describe("bloco Operador AEO", () => {
  it("aparece na página de infraestrutura com a marca e a categoria", async () => {
    window.history.pushState({}, "", "/infraestrutura");
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "Operador AEO", level: 2 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: AEO_MARK_ALT })).toBeInTheDocument();
    expect(screen.getByText(/categoria Qualificado/)).toBeInTheDocument();
  });

  it("aparece na home logo após o primeiro bloco, junto do contador e do roller de logos", async () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    const aeoHeading = await screen.findByRole("heading", { name: "Operador AEO", level: 2 });
    const aboutHeading = screen.getByRole("heading", { name: /Mais de 20 anos de excelência/i, level: 2 });
    const statsRegion = screen.getByRole("region", { name: "Frota e Estrutura" });
    const rollerRegion = screen.getByRole("region", { name: "Certificações, seguro e rastreio" });

    expect(aeoHeading).toBeInTheDocument();
    expect(screen.getByRole("img", { name: AEO_MARK_ALT })).toBeInTheDocument();
    expect(screen.getByText("3.000 m²")).toBeInTheDocument();
    expect(screen.getByText("50")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(credentialRollerLogos).toHaveLength(10);
    expect(screen.getByRole("img", { name: "Logotipo da Mapfre Seguros" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Logotipo da Anvisa" })).toBeInTheDocument();

    expect(aeoHeading.compareDocumentPosition(statsRegion) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(statsRegion.compareDocumentPosition(rollerRegion) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(rollerRegion.compareDocumentPosition(aboutHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
