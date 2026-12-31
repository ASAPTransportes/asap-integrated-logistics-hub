import { z } from "zod";
import { quoteFormSchema } from "@/lib/quote-form";
import { supabase } from "@/integrations/supabase/client";

export const supplierFormSchema = z.object({
  NOME: z.string().trim().min(2, "Informe seu nome.").max(200),
  TELEFONE: quoteFormSchema.shape.telefone,
  EMAIL: quoteFormSchema.shape.email,
  PRODUTO: z.string().trim().min(1, "Informe o produto ou serviço oferecido.").max(500),
  email_address_check: z.string().max(0, "Não foi possível enviar. Tente novamente."),
});
export type SupplierContact = z.infer<typeof supplierFormSchema>;

export async function submitSupplier(input: SupplierContact) {
  const data = supplierFormSchema.parse(input);
  const { data: result, error } = await supabase.functions.invoke("submit-channel", { body: { kind: "supplier", data } });
  if (error || result?.success !== true) throw new Error("Não foi possível confirmar o envio. Tente novamente.");
}
