import { fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";

beforeAll(() => { window.scrollTo = vi.fn() as unknown as typeof window.scrollTo; });

describe("navegação no celular", () => {
  it("abre serviços sem navegar e fecha o menu ao escolher Todos os serviços", async () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const nav = screen.getByRole("navigation", { name: "Navegação no celular" });
    fireEvent.click(within(nav).getByRole("button", { name: /^Serviços$/ }));
    expect(window.location.pathname).toBe("/");
    fireEvent.click(within(nav).getByRole("link", { name: /Todos os serviços/ }));
    await waitFor(() => expect(window.location.pathname).toBe("/servicos"));
    expect(screen.queryByRole("navigation", { name: "Navegação no celular" })).toBeNull();
  });
});