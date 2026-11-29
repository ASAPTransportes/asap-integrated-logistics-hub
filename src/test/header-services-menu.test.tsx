import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

describe("menu de serviços", () => {
  it("abre o painel sem sair da página", () => {
    window.history.pushState({}, "", "/");
    render(<App />);

    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    const trigger = within(nav).getByRole("button", { name: "Serviços" });

    expect(within(nav).queryByRole("link", { name: "Serviços" })).toBeNull();

    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog");
    const allServices = within(dialog).getByRole("link", { name: /Todos os serviços/ });
    expect(allServices).toHaveAttribute("href", "/servicos");
    expect(window.location.pathname).toBe("/");
  });
});
