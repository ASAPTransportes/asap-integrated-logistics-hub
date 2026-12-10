import { z } from "zod";
import { quoteFormSchema } from "@/lib/quote-form";
import { submissionLocale } from "@/lib/i18n";

// Public form destination from the supplied Brevo embed, not a private credential.
export const supplierFormUrl = "https://41fbc700.sibforms.com/serve/MUIFAPvmq5sT6r8KT5CjBkVaioe5yY5n_1H4CU7VUxbdhZkH54MEMwiN_7pTryOcLxEGOS-knLvQ-MiKvHb7j9ZSPgSK7U9-eQca1mN8QGap0NhxbHD1TsacIx9Z_txgPcY31cRj81wfa2GsNUGdJqAuAPNY1_ttDrme-iEPcwglZ5TxE2jtelbl8AxoGYUxAJEJnRNn3BKJGeft";
export const supplierFormSchema = z.object({
  NOME: z.string().trim().min(1, "Informe seu nome.").max(200),
  TELEFONE: quoteFormSchema.shape.telefone,
  EMAIL: quoteFormSchema.shape.email,
  PRODUTO: z.string().trim().min(1, "Informe o produto ou serviço oferecido.").max(500),
  email_address_check: z.string().max(0, "Não foi possível enviar. Tente novamente."),
});
export type SupplierContact = z.infer<typeof supplierFormSchema>;

export async function submitSupplier(input: SupplierContact) {
  const data = supplierFormSchema.parse(input);
  const body = new FormData();
  for (const [field, value] of Object.entries(data)) body.set(field, value);
  body.set("locale", submissionLocale());
  const response = await fetch(`${supplierFormUrl}?isAjax=1`, { method: "POST", body, signal: AbortSignal.timeout(20000) });
  const result = await response.json().catch(() => { throw new Error("Não foi possível confirmar o envio. Tente novamente em instantes."); });
  if (!response.ok || result?.success !== true) {
    const errors = result?.errors && typeof result.errors === "object" ? Object.values(result.errors).filter(value => typeof value === "string").join(" ") : "";
    throw new Error(errors || (typeof result?.message === "string" ? result.message : "Não foi possível confirmar o envio. Confira os dados e tente novamente."));
  }
}
