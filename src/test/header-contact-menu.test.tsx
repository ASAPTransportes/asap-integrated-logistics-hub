import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";

beforeAll(() => { window.scrollTo = vi.fn() as unknown as typeof window.scrollTo; });

describe("menu Fale Conosco", () => {
  it("abre opções de Carreiras e Contato sem navegar", () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    fireEvent.click(within(nav).getByRole("button", { name: "Fale Conosco" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("link", { name: /Carreiras/ })).toHaveAttribute("href", "/carreiras");
    expect(within(dialog).getByRole("link", { name: /Contato/ })).toHaveAttribute("href", "/contato");
    expect(window.location.pathname).toBe("/");
  });
});