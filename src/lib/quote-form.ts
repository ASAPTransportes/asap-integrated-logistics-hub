import { z } from "zod";
import { company } from "@/lib/company";
import { getLanguage, submissionLocale } from "@/lib/i18n";

// Public submission URL provided in the owner's Brevo embed; not an API credential.
export const brevoFormUrl = "https://41fbc700.sibforms.com/serve/MUIFABrj-es-nqpOVokf709rXq7IQ31GDqbi8FwTPjkib7NziNrj-iOuWzTV7Cu9KKHUnQFBnwKuy4tJiHbulZRoO6DgIE25niak2Td_282IWnmkiFACkL2w7dFzuPD16B3Qu8HlbtkzkjiRLm2Cx2BDobMCntruAZjDenhkTR_n5xg6LhxjC1rsfD0-4YhpxQU2OxIJVa_vypbJ";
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

export async function submitQuote(contact: QuoteContact, honeypot = "") {
  const data = quoteFormSchema.parse(contact);
  if (honeypot) throw new Error("Não foi possível enviar. Tente novamente.");
  const body = new FormData();
  body.set("_DETECTED_POSTALCODE", data.nome);
  body.set("_DETECTED_CITY", data.empresa);
  body.set("EMAIL", data.email);
  body.set("SMS", `55${data.telefone}`);
  body.set("SMS__COUNTRY_CODE", "+55");
  body.set("email_address_check", "");
  body.set("locale", submissionLocale());
  const response = await fetch(`${brevoFormUrl}?isAjax=1`, {
    method: "POST", body, signal: AbortSignal.timeout(20000),
  });
  const result = await response.json().catch(() => { throw new Error("Não foi possível confirmar o envio. Tente novamente em instantes."); });
  if (!response.ok || result?.success !== true) {
    const errors = result.errors && typeof result.errors === "object" ? Object.values(result.errors).filter(value => typeof value === "string").join(" ") : "";
    throw new Error(errors || (typeof result.message === "string" ? result.message : "Não foi possível confirmar o envio. Confira os dados e tente novamente."));
  }
}