import { supabase } from "@/integrations/supabase/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { drivingReportSchema, submitDrivingReport } from "@/lib/driving-report";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
const report = { TIPO_DE_RELATO: "3" as const, IDENTIFICACAO_DO_VEICULO: "Caminhão ASAP ABC1D23", DATA_DA_OCORRENCIA: "2026-12-09", HORARIO_APROXIMADO: "20:00", LOCAL_DA_OCORRENCIA: "Santos/SP", O_QUE_ACONTECEU: "Relato de teste", DESEJA_RECEBER_UM_RETORNO: "1" as const, NOME: "Teste QA", SMS: "11900000000", EMAIL: "qa@example.com", email_address_check: "" };
beforeEach(() => {
  vi.mocked(supabase.functions.invoke).mockReset().mockResolvedValue({data:{success:true},error:null} as never);
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  Object.defineProperty(AbortSignal, "timeout", { configurable: true, value: () => new AbortController().signal });
});
afterEach(() => vi.unstubAllGlobals());
describe("formulário privado de condução", () => {
  it("saves the fields in Cloud without external delivery", async () => {
    await submitDrivingReport(report);
    expect(supabase.functions.invoke).toHaveBeenCalledWith("submit-channel", {body:{kind:"driving",data:report}});
    expect(fetch).not.toHaveBeenCalled();
  });
  it("accepts only the supplied report choices: praise 1, complaint 3, suggestion 2", () => {
    for (const TIPO_DE_RELATO of ["1", "3", "2"]) expect(drivingReportSchema.safeParse({ ...report, TIPO_DE_RELATO }).success).toBe(true);
    expect(drivingReportSchema.safeParse({ ...report, TIPO_DE_RELATO: "4" }).success).toBe(false);
  });
  it("requires the return choice even when no return is requested", () => {
    expect(drivingReportSchema.safeParse({ ...report, DESEJA_RECEBER_UM_RETORNO: "2" }).success).toBe(true);
    expect(drivingReportSchema.safeParse({ ...report, DESEJA_RECEBER_UM_RETORNO: "" }).success).toBe(false);
  });
  it("keeps all supplied required fields mandatory", () => {
    for (const field of Object.keys(report).filter(field => field !== "email_address_check")) expect(drivingReportSchema.safeParse({ ...report, [field]: "" }).success).toBe(false);
  });
  it("rejects invalid dates, overlong descriptions and filled spam traps before sending", async () => {
    for (const changes of [{ DATA_DA_OCORRENCIA: "2026-02-30" }, { O_QUE_ACONTECEU: "a".repeat(501) }, { IDENTIFICACAO_DO_VEICULO: "a".repeat(501) }, { email_address_check: "spam" }]) await expect(submitDrivingReport({ ...report, ...changes })).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });
  it("does not confirm success when storage fails, even with a successful HTTP response", async () => {
    for (const response of [{data:{success:false},error:null},{data:null,error:new Error("failed")}]) {
      vi.mocked(supabase.functions.invoke).mockResolvedValueOnce(response as never);
      await expect(submitDrivingReport(report)).rejects.toThrow();
    }
  });
});
