import { z } from "zod";
import { quoteFormSchema } from "@/lib/quote-form";
import { submissionLocale } from "@/lib/i18n";

// Public form destination from the supplied Brevo embed, not a private credential.
export const drivingReportUrl = "https://41fbc700.sibforms.com/serve/MUIFADhVOoqDBt8tut3sEnlVkATn_ro9aAXgEBP4889mgoPiu80b8zUNGuxRe8LwQ_M4vJ9apo4JIo17czWKl5V63Vc86gTpne6AJWMsTwtvjfsANjbpleYoI-zjMLLRzM2QcDo8ugnwA727kK9m_F8Bq67OXcU7u7BhHBq9wjySaKEzWMMoMQNwpYQ_ScGJ5cItzxPLm_4_aF_q";
export const reportTypes = [{ value: "1", label: "Elogio" }, { value: "3", label: "Reclamação" }, { value: "2", label: "Sugestão" }] as const;
export const drivingReportSchema = z.object({
  TIPO_DE_RELATO: z.enum(["1", "3", "2"], { message: "Escolha o tipo de relato." }),
  IDENTIFICACAO_DO_VEICULO: z.string().trim().min(1, "Informe a identificação do veículo.").max(500),
  DATA_DA_OCORRENCIA: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Informe a data da ocorrência.").refine(value => {
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Informe uma data válida."),
  HORARIO_APROXIMADO: z.string().trim().min(1, "Informe o horário aproximado.").max(200),
  LOCAL_DA_OCORRENCIA: z.string().trim().min(1, "Informe o local da ocorrência.").max(200),
  O_QUE_ACONTECEU: z.string().trim().min(1, "Descreva o que aconteceu.").max(500),
  DESEJA_RECEBER_UM_RETORNO: z.enum(["1", "2"], { message: "Informe se deseja receber um retorno." }),
  NOME: z.string().trim().min(1, "Informe seu nome.").max(200),
  SMS: quoteFormSchema.shape.telefone,
  EMAIL: quoteFormSchema.shape.email,
  email_address_check: z.string().max(0, "Não foi possível enviar. Tente novamente."),
});
export type DrivingReport = z.infer<typeof drivingReportSchema>;

export async function submitDrivingReport(input: DrivingReport) {
  const data = drivingReportSchema.parse(input);
  const body = new FormData();
  for (const [field, value] of Object.entries(data)) body.set(field, value);
  body.set("DATA_DA_OCORRENCIA", data.DATA_DA_OCORRENCIA.split("-").reverse().join("-"));
  body.set("SMS", `55${data.SMS}`);
  body.set("SMS__COUNTRY_CODE", "+55");
  body.set("locale", submissionLocale());
  const response = await fetch(`${drivingReportUrl}?isAjax=1`, { method: "POST", body, signal: AbortSignal.timeout(20000) });
  const result = await response.json().catch(() => { throw new Error("Não foi possível confirmar o envio. Tente novamente em instantes."); });
  if (!response.ok || result?.success !== true) {
    const errors = result?.errors && typeof result.errors === "object" ? Object.values(result.errors).filter(value => typeof value === "string").join(" ") : "";
    throw new Error(errors || (typeof result?.message === "string" ? result.message : "Não foi possível confirmar o envio. Confira os dados e tente novamente."));
  }
}