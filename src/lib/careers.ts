import { company } from "@/lib/company";

export const careerOpenings = [
  {
    id: "estagio-operacoes",
    title: "Estagiário(a) de Operações",
    category: "Operações · Estágio",
    location: "Santos/SP",
    description: "Sua carreira pode começar aqui, na ASAP Transportes! Venha aprender, crescer e construir sua trajetória profissional com a gente.",
    requirements: ["Cursando o Ensino Superior", "Boa comunicação", "Organização", "Vontade de aprender"],
    activities: ["Logística", "Atendimento ao cliente", "Agendamento de carregamentos", "Rotinas operacionais"],
    benefits: ["Bolsa-auxílio", "Seguro de Vida CIEE", "TotalPass", "Vale-transporte"],
  },
];

export function careerApplicationUrl(title: string) {
  return `mailto:${company.recruitmentEmail}?subject=${encodeURIComponent(`Candidatura — ${title}`)}`;
}