import { supabase } from "@/integrations/supabase/client";
import { company } from "@/lib/company";
import { contactSubmissionSchema, type ContactSubmission } from "../../supabase/functions/_shared/contact-schema";
export { contactSubmissionSchema, type ContactSubmission };
export async function submitContact(input: ContactSubmission) {
  const validated = contactSubmissionSchema.parse(input);
  const { data, error } = await supabase.functions.invoke("submit-contact", { body: validated });
  if (error || data?.success !== true) {
    let message = data?.error ?? "Não foi possível registrar. Tente novamente.";
    if (error && "context" in error && error.context instanceof Response) {
      const result = await error.context.json().catch(() => null);
      message = result?.error ?? message;
    }
    throw new Error(message);
  }
  return data as { success: true; id: string; emailSent: boolean };
}
export function contactEmailUrl(data: ContactSubmission, id: string) {
  const valid = contactSubmissionSchema.parse(data);
  const subject = valid.kind === "driving" ? "Como estou dirigindo — ASAP Transportes" : "Proposta de fornecedor — ASAP Transportes";
  const details = valid.kind === "driving" ? `Placa: ${valid.plate}\nLocal: ${valid.location}\nData/hora: ${valid.occurredAt}` : `Empresa: ${valid.company}\nProdutos/serviços: ${valid.category}`;
  const body = `Registro: ${id}\nNome: ${valid.name}\nE-mail: ${valid.email}\nTelefone: ${valid.phone}\n${details}\n\n${valid.message}`;
  return `mailto:${company.contactFormsEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
