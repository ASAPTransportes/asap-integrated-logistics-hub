import { render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { insuranceLogos } from "@/lib/infrastructure-photos";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

describe("bloco Seguro e Rastreio", () => {
  it("reúne os três parceiros mapeados", () => {
    expect(Object.keys(insuranceLogos)).toEqual(["mapfre", "upperseg", "sascar"]);
    for (const logo of Object.values(insuranceLogos)) {
      expect(logo.url).toMatch(/^\/__l5e\/assets-v1\//);
      expect(logo.alt.length).toBeGreaterThan(5);
    }
  });

  it("mostra o bloco com as três marcas na página de infraestrutura", async () => {
    window.history.pushState({}, "", "/infraestrutura");
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "Seguro e Rastreio", level: 2 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Logotipo da Mapfre Seguros" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Logotipo da Upperseg" })).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Logotipo da Sascar, empresa do grupo Michelin" }),
    ).toBeInTheDocument();
  });
});
