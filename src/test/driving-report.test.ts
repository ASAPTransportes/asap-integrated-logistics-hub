import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { drivingReportSchema, drivingReportUrl, submitDrivingReport } from "@/lib/driving-report";

const report = { TIPO_DE_RELATO: "3" as const, IDENTIFICACAO_DO_VEICULO: "Caminhão ASAP ABC1D23", DATA_DA_OCORRENCIA: "2026-12-09", HORARIO_APROXIMADO: "20:00", LOCAL_DA_OCORRENCIA: "Santos/SP", O_QUE_ACONTECEU: "Relato de teste", DESEJA_RECEBER_UM_RETORNO: "1" as const, NOME: "Teste QA", SMS: "11900000000", EMAIL: "qa@example.com", email_address_check: "" };
beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  Object.defineProperty(AbortSignal, "timeout", { configurable: true, value: () => new AbortController().signal });
});
afterEach(() => vi.unstubAllGlobals());
describe("formulário Brevo de condução", () => {
  it("sends the supplied fields to the driving form, with dd-mm-yyyy and country code", async () => {
    await submitDrivingReport(report);
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe(`${drivingReportUrl}?isAjax=1`);
    expect(options?.method).toBe("POST");
    const body = options?.body as FormData;
    for (const field of ["TIPO_DE_RELATO", "IDENTIFICACAO_DO_VEICULO", "HORARIO_APROXIMADO", "LOCAL_DA_OCORRENCIA", "O_QUE_ACONTECEU", "DESEJA_RECEBER_UM_RETORNO", "NOME", "EMAIL", "email_address_check"] as const) expect(body.get(field)).toBe(report[field]);
    expect(body.get("DATA_DA_OCORRENCIA")).toBe("09-12-2026");
    expect(body.get("SMS")).toBe("5511900000000");
    expect(body.get("SMS__COUNTRY_CODE")).toBe("+55");
    expect(body.get("locale")).toBe("pt");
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
  it("does not confirm success when Brevo rejects the submission", async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: false, json: async () => ({ success: false, errors: { SMS: "Telefone inválido" } }) } as Response);
    await expect(submitDrivingReport(report)).rejects.toThrow("Telefone inválido");
    vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: false }) } as Response);
    await expect(submitDrivingReport(report)).rejects.toThrow();
  });
});