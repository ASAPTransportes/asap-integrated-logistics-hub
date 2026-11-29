import { render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { fleetStats } from "@/lib/company";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

describe("bloco Frota e Estrutura", () => {
  it("reúne os quatro contadores informados pelo cliente", () => {
    expect(fleetStats.map((stat) => stat.value)).toEqual([3000, 50, 4, 100]);
    expect(fleetStats.map((stat) => stat.label)).toEqual([
      "de armazenagem",
      "caminhões",
      "utilitários",
      "equipamentos de movimentação",
    ]);
  });

  it("mostra o bloco com os números na página de infraestrutura", async () => {
    window.history.pushState({}, "", "/infraestrutura");
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "Frota e Estrutura", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Estrutura que acompanha a sua operação", level: 2 })).toBeInTheDocument();
    expect(screen.getByText("3.000 m²")).toBeInTheDocument();
    expect(screen.getByText("50")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("equipamentos de movimentação")).toBeInTheDocument();
  });
});
