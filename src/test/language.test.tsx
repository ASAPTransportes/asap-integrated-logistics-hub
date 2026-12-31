import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { articles } from "@/lib/news";
import { getLanguage, LANGUAGE_STORAGE_KEY, readSavedLanguage, setLanguage, submissionLocale } from "@/lib/i18n";
import { submitQuoteRequest } from "@/lib/quote-request";
import { supabase } from "@/integrations/supabase/client";
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
import { submitSupplier } from "@/lib/supplier-form";
import { submitDrivingReport } from "@/lib/driving-report";

beforeEach(() => { localStorage.clear(); setLanguage("pt-BR"); vi.stubGlobal("scrollTo", vi.fn()); window.history.replaceState(null, "", "/"); });
afterEach(() => { cleanup(); setLanguage("pt-BR"); localStorage.clear(); vi.unstubAllGlobals(); });
const contact = { nome: "Language Test", empresa: "Test Company", email: "language@example.com", telefone: "11900000000" };
function stubDelivery() {
  vi.mocked(supabase.functions.invoke).mockReset().mockResolvedValue({data:{success:true},error:null} as never);
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  Object.defineProperty(AbortSignal, "timeout", { configurable: true, value: () => new AbortController().signal });
}
function deliveredBody() { return vi.mocked(supabase.functions.invoke).mock.calls[0][1]?.body as { data: Record<string,string> }; }

describe("site language preference", () => {
  it("defaults to Brazilian Portuguese and stores US English", () => {
    expect(readSavedLanguage()).toBe("pt-BR");
    setLanguage("en-US");
    expect(getLanguage()).toBe("en-US");
    expect(readSavedLanguage()).toBe("en-US");
    expect(document.documentElement.lang).toBe("en-US");
    expect(submissionLocale()).toBe("en");
  });
  it("restores the saved choice and lets the header switch back without navigation", async () => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, "en-US");
    render(<App />);
    const selector = await screen.findByLabelText("Website language");
    expect(selector).toHaveValue("en-US");
    fireEvent.change(selector, { target: { value: "pt-BR" } });
    expect(getLanguage()).toBe("pt-BR");
    expect(readSavedLanguage()).toBe("pt-BR");
    expect(window.location.pathname).toBe("/");
  });
  it("never mutates blog articles when switching language", () => {
    const original = JSON.stringify(articles);
    setLanguage("en-US");
    expect(JSON.stringify(articles)).toBe(original);
    setLanguage("pt-BR");
    expect(JSON.stringify(articles)).toBe(original);
  });
});

describe("English form deliveries preserve provider field values", () => {
  it("preserves data in English for quotes without changing names or the Brazilian phone mapping", async () => {
    stubDelivery(); setLanguage("en-US"); await submitQuoteRequest({...contact,origem:"Santos",destino:"",quantidadeContainer:"",tipoContainer:"",peso:"",dimensoes:"",mercadoria:"",valorMercadoria:""},"",crypto.randomUUID());
    expect(supabase.functions.invoke).toHaveBeenCalledWith("submit-quote",expect.objectContaining({body:expect.objectContaining(contact)}));
  });
  it("preserves data in English for suppliers without changing the product text", async () => {
    stubDelivery(); setLanguage("en-US");
    await submitSupplier({ NOME: "Language Test", EMAIL: contact.email, TELEFONE: contact.telefone, PRODUTO: "Embalagens", email_address_check: "" });
    expect(deliveredBody().data.PRODUTO).toBe("Embalagens");
  });
  it("preserves numeric report choices and ISO date format in English", async () => {
    stubDelivery(); setLanguage("en-US");
    await submitDrivingReport({ TIPO_DE_RELATO: "3", IDENTIFICACAO_DO_VEICULO: "ABC1D23", DATA_DA_OCORRENCIA: "2026-12-09", HORARIO_APROXIMADO: "10:30", LOCAL_DA_OCORRENCIA: "Santos", O_QUE_ACONTECEU: "Test report", DESEJA_RECEBER_UM_RETORNO: "1", NOME: "Language Test", SMS: contact.telefone, EMAIL: contact.email, email_address_check: "" });
    expect(deliveredBody().data.TIPO_DE_RELATO).toBe("3");
    expect(deliveredBody().data.DESEJA_RECEBER_UM_RETORNO).toBe("1");
    expect(deliveredBody().data.DATA_DA_OCORRENCIA).toBe("2026-12-09");
  });
});
