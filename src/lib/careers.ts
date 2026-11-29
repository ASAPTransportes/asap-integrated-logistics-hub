import { company } from "@/lib/company";

export const careerOpenings = [
  { id: "motorista-d", title: "Motorista — Categoria D", category: "Operação", license: "D", description: "Atuação no transporte rodoviário de cargas, com cuidado na condução e no acompanhamento das operações." },
  { id: "motorista-e", title: "Motorista — Categoria E", category: "Operação", license: "E", description: "Atuação na condução de veículos articulados para transporte de cargas e contêineres." },
  { id: "analista-transportes", title: "Analista de Transportes", category: "Planejamento", description: "Atuação no planejamento e acompanhamento de transportes, com organização das informações e apoio às operações." },
];

export function careerApplicationUrl(title: string) {
  return `mailto:${company.recruitmentEmail}?subject=${encodeURIComponent(`Candidatura — ${title}`)}`;
}