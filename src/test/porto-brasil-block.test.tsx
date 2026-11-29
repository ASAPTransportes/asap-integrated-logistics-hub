import { render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { PORTO_BLOCK_ALT } from "@/components/PortoBrasilBlock";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

describe("bloco Do Porto de Santos para todo o Brasil", () => {
  it("aparece na home logo após o contador e antes do roller", async () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    const portoRegion = await screen.findByRole("region", { name: "Do Porto de Santos para todo o Brasil" });
    const statsRegion = screen.getByRole("region", { name: "Frota e Estrutura" });
    const rollerRegion = screen.getByRole("region", { name: "Certificações, seguro e rastreio" });

    expect(screen.getByRole("img", { name: PORTO_BLOCK_ALT })).toBeInTheDocument();
    expect(statsRegion.compareDocumentPosition(portoRegion) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(portoRegion.compareDocumentPosition(rollerRegion) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("aparece na página Frota e Estrutura, cujo título principal é o nome do bloco", async () => {
    window.history.pushState({}, "", "/infraestrutura");
    render(<App />);
    expect(await screen.findByRole("heading", { name: "Frota e Estrutura", level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Do Porto de Santos para todo o Brasil" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: PORTO_BLOCK_ALT })).toBeInTheDocument();
  });
});
