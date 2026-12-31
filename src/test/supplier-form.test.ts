import { supabase } from "@/integrations/supabase/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitSupplier, supplierFormSchema } from "@/lib/supplier-form";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
const contact = { NOME: "Teste QA", TELEFONE: "(13) 90000-0000", EMAIL: "qa@example.com", PRODUTO: "Pneus para caminhões", email_address_check: "" };
beforeEach(() => {
  vi.mocked(supabase.functions.invoke).mockReset().mockResolvedValue({data:{success:true},error:null} as never);
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  Object.defineProperty(AbortSignal, "timeout", { configurable: true, value: () => new AbortController().signal });
});
afterEach(() => vi.unstubAllGlobals());
describe("formulário privado de fornecedores", () => {
  it("saves the fields in Cloud without external delivery", async () => {
    await submitSupplier(contact);
    expect(supabase.functions.invoke).toHaveBeenCalledWith("submit-channel", {body:{kind:"supplier",data:{...contact,TELEFONE:"13900000000"}}});
    expect(fetch).not.toHaveBeenCalled();
  });
  it("keeps all supplied fields mandatory", () => {
    for (const field of ["NOME", "TELEFONE", "EMAIL", "PRODUTO"]) expect(supplierFormSchema.safeParse({ ...contact, [field]: "" }).success).toBe(false);
  });
  it("rejects overlong products and filled spam traps before sending", async () => {
    for (const changes of [{ PRODUTO: "a".repeat(501) }, { email_address_check: "spam" }]) await expect(submitSupplier({ ...contact, ...changes })).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });
  it("does not confirm success when storage fails, even with a successful HTTP response", async () => {
    for (const response of [{data:{success:false},error:null},{data:null,error:new Error("failed")}]) {
      vi.mocked(supabase.functions.invoke).mockResolvedValueOnce(response as never);
      await expect(submitSupplier(contact)).rejects.toThrow();
    }
  });
});
