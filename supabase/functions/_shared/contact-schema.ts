import { z } from "zod";
const base = {
  name: z.string().trim().min(2, "Informe seu nome.").max(100),
  email: z.string().trim().email("Informe um e-mail válido.").max(254),
  phone: z.string().max(25).transform(value => value.replace(/\D/g, "")).refine(value => /^\d{10,13}$/.test(value), "Informe um telefone com DDD."),
  message: z.string().trim().min(10, "Descreva sua mensagem com pelo menos 10 caracteres.").max(3000),
  website: z.string().max(0, "Não foi possível enviar."),
};
export const contactSubmissionSchema = z.discriminatedUnion("kind", [
  z.object({ ...base, kind: z.literal("driving"), plate: z.string().trim().toUpperCase().regex(/^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/, "Informe uma placa válida."), location: z.string().trim().min(2, "Informe o local.").max(200), occurredAt: z.string().max(30).refine(value => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) && Number.isFinite(Date.parse(value)), "Informe a data e o horário.") }),
  z.object({ ...base, kind: z.literal("supplier"), company: z.string().trim().min(2, "Informe sua empresa.").max(200), category: z.string().trim().min(2, "Informe os produtos ou serviços.").max(200) }),
]);
export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
