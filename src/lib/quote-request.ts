import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { quoteFormSchema, submitQuote, quoteWhatsAppUrl, type QuoteContact } from "./quote-form";
import { t } from "./i18n";

export const operationFields = [
  ["origem", "Cidade de origem", 200], ["destino", "Cidade de destino", 200],
  ["quantidadeContainer", "Quantidade de contêineres", 20], ["tipoContainer", "Tipo de contêiner", 100],
  ["peso", "Peso dos volumes (kg)", 100], ["dimensoes", "Dimensões dos volumes (comprimento × largura × altura, em metros)", 500],
  ["mercadoria", "Mercadoria", 500], ["valorMercadoria", "Valor da mercadoria (R$)", 100],
] as const;
export const operationSchema = z.object({
  origem: z.string().trim().max(200), destino: z.string().trim().max(200),
  quantidadeContainer: z.string().trim().max(20).refine(v => !v || /^\d+$/.test(v), "Informe uma quantidade inteira de contêineres."),
  tipoContainer: z.string().trim().max(100), peso: z.string().trim().max(100),
  dimensoes: z.string().trim().max(500), mercadoria: z.string().trim().max(500), valorMercadoria: z.string().trim().max(100),
});
export const quoteRequestSchema = quoteFormSchema.merge(operationSchema);
export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
export async function submitQuoteRequest(data: QuoteRequest, trap: string, id: string, service?: string) {
  const parsed = quoteRequestSchema.parse(data);
  if (trap) throw new Error("Não foi possível enviar. Tente novamente.");
  const { data: result, error } = await supabase.functions.invoke("submit-quote", { body: { ...parsed, trap, id, service } });
  if (error || result?.success !== true) throw new Error("Não foi possível salvar a solicitação. Tente novamente.");
  await submitQuote(parsed, trap);
  return result as { success: true; notified: boolean };
}
export function requestWhatsAppUrl(data: QuoteRequest, service?: string) {
  const parsed = quoteRequestSchema.parse(data);
  const url = new URL(quoteWhatsAppUrl(parsed as QuoteContact, service));
  const details = operationFields.filter(([key]) => parsed[key]).map(([key, label]) => `${t(label)}: ${parsed[key]}`).join("\n");
  url.searchParams.set("text", `${url.searchParams.get("text")}${details ? `\n${details}` : ""}`);
  return url.toString();
}
