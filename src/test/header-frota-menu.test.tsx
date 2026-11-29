import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

describe("item Frota e Estrutura no menu", () => {
  it("aparece no lugar de Infraestrutura e leva à página", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    const link = within(nav).getByRole("link", { name: "Frota e Estrutura" });
    expect(link).toHaveAttribute("href", "/infraestrutura");
    expect(within(nav).queryByRole("link", { name: "Infraestrutura" })).not.toBeInTheDocument();
  });
});
