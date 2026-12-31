import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import QuoteDialog from "@/components/QuoteDialog";
import QuoteLink from "@/components/QuoteLink";
import { brevoFormUrl, quoteFormSchema, quoteWhatsAppUrl, submitQuote } from "@/lib/quote-form";
import { company } from "@/lib/company";
import { supabase } from "@/integrations/supabase/client";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn().mockResolvedValue({ data: { success: true, notified: true }, error: null }) } } }));

const contact = { nome: "Teste Integração", empresa: "Empresa Teste", email: "teste@example.com", telefone: "11900000000" };

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  Object.defineProperty(AbortSignal, "timeout", { configurable: true, value: () => new AbortController().signal });
});
afterEach(() => vi.unstubAllGlobals());

describe("Brevo quote delivery", () => {
  it("sends the exact field mapping from the owner's form", async () => {
    await submitQuote(contact);
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe(`${brevoFormUrl}?isAjax=1`);
    expect(options?.method).toBe("POST");
    const body = options?.body as FormData;
    expect(body.get("_DETECTED_POSTALCODE")).toBe(contact.nome);
    expect(body.get("_DETECTED_CITY")).toBe(contact.empresa);
    expect(body.get("EMAIL")).toBe(contact.email);
    expect(body.get("SMS")).toBe("11900000000");
    expect(body.get("SMS__COUNTRY_CODE")).toBe("+55");
    expect(body.get("locale")).toBe("pt");
  });
  it("does not treat a rejected lead as sent, even with HTTP 200", async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: false, message: "Brevo rejected submission" }) } as Response);
    await expect(submitQuote(contact)).rejects.toThrow("Brevo rejected submission");
  });
  it("preserves the provider's validation error for HTTP 400", async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: false, json: async () => ({ success: false, errors: { SMS: "Invalid phone" } }) } as Response);
    await expect(submitQuote(contact)).rejects.toThrow("Invalid phone");
  });
  it("does not treat an unreadable response as sent", async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => { throw new SyntaxError(); } } as unknown as Response);
    await expect(submitQuote(contact)).rejects.toThrow();
  });
  it("does not treat a null response as sent", async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => null } as Response);
    await expect(submitQuote(contact)).rejects.toThrow("Não foi possível confirmar o envio.");
  });
  it("sends a prefixed input with its country code separated exactly once", async () => {
    await submitQuote({ ...contact, telefone: "+55 (13) 99999-9999" });
    const body = vi.mocked(fetch).mock.calls[0][1]?.body as FormData;
    expect(body.get("SMS")).toBe("13999999999");
    expect(body.get("SMS__COUNTRY_CODE")).toBe("+55");
  });
  it("rejects invalid input before sending it externally", async () => {
    await expect(submitQuote({ ...contact, email: "invalid" })).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
    expect(quoteFormSchema.safeParse({ ...contact, telefone: "123" }).success).toBe(false);
  });
  it("accepts the same phone with or without the Brazilian country code", () => {
    expect(quoteFormSchema.parse({ ...contact, telefone: "+55 (11) 90000-0000" }).telefone).toBe("11900000000");
    expect(quoteFormSchema.parse({ ...contact, telefone: "(11) 90000-0000" }).telefone).toBe("11900000000");
  });
  it("blocks filled spam traps before sending", async () => {
    await expect(submitQuote(contact, "bot")).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });
  it("opens the official WhatsApp with encoded contact and service data", () => {
    const url = new URL(quoteWhatsAppUrl(contact, "Container FCL"));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe(`/${company.whatsapp}`);
    expect(url.searchParams.get("text")).toContain(contact.nome);
    expect(url.searchParams.get("text")).toContain(contact.empresa);
    expect(url.searchParams.get("text")).toContain("Container FCL");
  });
  it("sends once before allowing WhatsApp or waiting, without resubmitting", async () => {
    render(<BrowserRouter><QuoteLink>Orçamento</QuoteLink><QuoteDialog /></BrowserRouter>);
    fireEvent.click(screen.getByRole("link", { name: "Orçamento" }));
    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: contact.nome } });
    fireEvent.change(screen.getByLabelText("Empresa"), { target: { value: contact.empresa } });
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: contact.email } });
    fireEvent.change(screen.getByLabelText("WhatsApp"), { target: { value: contact.telefone } });
    if (screen.queryByRole("button", { name: "Continuar" })) fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    if (!(screen.getByText("Enviar solicitação") as HTMLButtonElement).hidden) fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    const link = await screen.findByRole("link", { name: "Ir para WhatsApp" });
    expect(new URL(link.getAttribute("href") ?? "").pathname).toBe(`/${company.whatsapp}`);
    fireEvent.click(screen.getByRole("button", { name: "Aguardar contato" }));
    await waitFor(() => expect(supabase.functions.invoke).toHaveBeenCalled());
    expect(fetch).not.toHaveBeenCalled();
  });
  it("blocks empty required fields and focuses the first invalid field", () => {
    render(<BrowserRouter><QuoteLink>Orçamento</QuoteLink><QuoteDialog /></BrowserRouter>);
    fireEvent.click(screen.getByRole("link", { name: "Orçamento" }));
    if (screen.queryByRole("button", { name: "Continuar" })) fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    if (!(screen.getByText("Enviar solicitação") as HTMLButtonElement).hidden) fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    for (const label of ["Nome", "Empresa", "E-mail", "WhatsApp"]) expect(screen.getByLabelText(label)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Nome")).toHaveFocus();
    expect(fetch).not.toHaveBeenCalled();
  });
  it("blocks an invalid email and lets corrected data be retried after provider rejection", async () => {
    render(<BrowserRouter><QuoteLink>Orçamento</QuoteLink><QuoteDialog /></BrowserRouter>);
    fireEvent.click(screen.getByRole("link", { name: "Orçamento" }));
    for (const [label, value] of [["Nome", contact.nome], ["Empresa", contact.empresa], ["E-mail", "invalid"], ["WhatsApp", contact.telefone]]) fireEvent.change(screen.getByLabelText(label), { target: { value } });
    if (screen.queryByRole("button", { name: "Continuar" })) fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    if (!(screen.getByText("Enviar solicitação") as HTMLButtonElement).hidden) fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    expect(screen.getByLabelText("E-mail")).toHaveAttribute("aria-invalid", "true");
    expect(fetch).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: contact.email } });
    vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({ data: { success: false }, error: null } as never);
    if (screen.queryByRole("button", { name: "Continuar" })) fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    if (!(screen.getByText("Enviar solicitação") as HTMLButtonElement).hidden) fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    await screen.findByRole("alert");
    expect(screen.queryByRole("link", { name: "Ir para WhatsApp" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toHaveValue(contact.email);
    if (screen.queryByRole("button", { name: "Continuar" })) fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    if (!(screen.getByText("Enviar solicitação") as HTMLButtonElement).hidden) fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    await screen.findByRole("link", { name: "Ir para WhatsApp" });
    expect(fetch).not.toHaveBeenCalled();
  });
});