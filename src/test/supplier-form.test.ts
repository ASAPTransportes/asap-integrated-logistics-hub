import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitSupplier, supplierFormSchema, supplierFormUrl } from "@/lib/supplier-form";

const contact = { NOME: "Teste QA", TELEFONE: "(13) 90000-0000", EMAIL: "qa@example.com", PRODUTO: "Pneus para caminhões", email_address_check: "" };
beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  Object.defineProperty(AbortSignal, "timeout", { configurable: true, value: () => new AbortController().signal });
});
afterEach(() => vi.unstubAllGlobals());
describe("formulário Brevo de fornecedores", () => {
  it("sends the supplied Brevo fields to the supplier form", async () => {
    await submitSupplier(contact);
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe(`${supplierFormUrl}?isAjax=1`);
    const body = options?.body as FormData;
    expect(body.get("NOME")).toBe("Teste QA");
    expect(body.get("TELEFONE")).toBe("13900000000");
    expect(body.get("EMAIL")).toBe("qa@example.com");
    expect(body.get("PRODUTO")).toBe("Pneus para caminhões");
    expect(body.get("email_address_check")).toBe("");
    expect(body.get("locale")).toBe("pt");
  });
  it("keeps all supplied fields mandatory", () => {
    for (const field of ["NOME", "TELEFONE", "EMAIL", "PRODUTO"]) expect(supplierFormSchema.safeParse({ ...contact, [field]: "" }).success).toBe(false);
  });
  it("rejects overlong products and filled spam traps before sending", async () => {
    for (const changes of [{ PRODUTO: "a".repeat(501) }, { email_address_check: "spam" }]) await expect(submitSupplier({ ...contact, ...changes })).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });
  it("does not confirm success when Brevo rejects the submission", async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: false, json: async () => ({ success: false, errors: { TELEFONE: "Telefone inválido" } }) } as Response);
    await expect(submitSupplier(contact)).rejects.toThrow("Telefone inválido");
  });
});
