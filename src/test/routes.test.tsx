import { render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

const menuDestinations = [
  { path: "/servicos", heading: "Serviços" },
  { path: "/infraestrutura", heading: "Frota e Estrutura" },
  { path: "/noticias", heading: /Notícias sobre/ },
  { path: "/noticias/transporte-de-container-fcl", heading: /Container FCL/ },
  { path: "/politica-de-privacidade", heading: "Política de Privacidade" },
  { path: "/servicos/dta", heading: "Transporte em DTA – Trânsito Aduaneiro" },
];

describe("menu destinations", () => {
  it.each(menuDestinations)("opens $path from the address bar", async ({ path, heading }) => {
    window.history.pushState({}, "", path);
    render(<App />);
    expect(await screen.findByRole("heading", { name: heading, level: 1 })).toBeInTheDocument();
  });
});
