import { z } from "zod";
import { company } from "@/lib/company";
import { getLanguage } from "@/lib/i18n";

export const quoteOpenEvent = "asap:open-quote";

export const quoteFormSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome.").max(200),
  empresa: z.string().trim().min(2, "Informe sua empresa.").max(200),
  email: z.string().trim().email("Informe um e-mail válido.").max(254),
  telefone: z.string().max(25).transform(value => value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "")).refine(value => /^[1-9]{2}\d{8,9}$/.test(value), "Informe o DDD e um telefone válido."),
});
export type QuoteContact = z.infer<typeof quoteFormSchema>;

export function quoteWhatsAppUrl(contact: QuoteContact, service?: string) {
  const data = quoteFormSchema.parse(contact);
  const message = getLanguage() === "en-US"
    ? `Hello! I'd like to contact ASAP Transportes.\nName: ${data.nome}\nCompany: ${data.empresa}\nEmail: ${data.email}\nWhatsApp: +55 ${data.telefone}${service ? `\nService: ${service.slice(0, 200)}` : ""}`
    : `Olá! Gostaria de falar com a ASAP Transportes.\nNome: ${data.nome}\nEmpresa: ${data.empresa}\nE-mail: ${data.email}\nWhatsApp: +55 ${data.telefone}${service ? `\nServiço: ${service.slice(0, 200)}` : ""}`;
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

