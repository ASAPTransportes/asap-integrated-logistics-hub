import { fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";

beforeAll(() => { window.scrollTo = vi.fn() as unknown as typeof window.scrollTo; });

const LOGIN_URL = "https://sistema.asaptransportes.com.br/login";

const loginLink = (container: HTMLElement) =>
  within(container).getAllByRole("link", { name: /Área do cliente/ }).find(link => link.getAttribute("href") === LOGIN_URL);

describe("botão Área do cliente no cabeçalho", () => {
  it("fica ao lado do orçamento e abre o login do sistema", () => {
    window.history.pushState({}, "", "/");
    const view = render(<App />);
    const header = screen.getByRole("banner");
    const area = loginLink(header);
    expect(area).toBeDefined();
    expect(area).toHaveAttribute("target", "_blank");
    const quote = within(header).getByRole("link", { name: /Faça um Orçamento/ });
    expect(area!.parentElement).toBe(quote.parentElement);
    view.unmount();
  });

  it("aparece ao lado do orçamento também no menu do celular", async () => {
    window.history.pushState({}, "", "/");
    const view = render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const sheet = await waitFor(() => screen.getByRole("dialog"));
    const area = loginLink(sheet);
    expect(area).toBeDefined();
    expect(area).toHaveAttribute("target", "_blank");
    const quote = within(sheet).getByRole("link", { name: /Faça um Orçamento/ });
    expect(area!.parentElement).toBe(quote.parentElement);
    view.unmount();
  });
});
