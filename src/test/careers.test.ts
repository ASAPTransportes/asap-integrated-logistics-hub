import { describe, expect, it } from "vitest";
import { careerOpenings, careerApplicationUrl } from "@/lib/careers";

describe("oportunidades de trabalho", () => {
  it("substitui todas as vagas anteriores por uma única oportunidade de estágio", () => {
    expect(careerOpenings.map(job => job.title)).toEqual(["Estagiário(a) de Operações"]);
  });
  it("oferece a oportunidade na unidade de Santos/SP", () => {
    expect(careerOpenings[0]?.location).toBe("Santos/SP");
  });
  it("exige Ensino Superior em andamento e o perfil informado", () => {
    expect(careerOpenings[0]?.requirements).toEqual(["Cursando o Ensino Superior", "Boa comunicação", "Organização", "Vontade de aprender"]);
  });
  it("inclui as quatro áreas de aprendizado informadas", () => {
    expect(careerOpenings[0]?.activities).toEqual(["Logística", "Atendimento ao cliente", "Agendamento de carregamentos", "Rotinas operacionais"]);
  });
  it("inclui os quatro benefícios informados", () => {
    expect(careerOpenings[0]?.benefits).toEqual(["Bolsa-auxílio", "Seguro de Vida CIEE", "TotalPass", "Vale-transporte"]);
  });
  it("envia candidaturas ao endereço de recrutamento com a vaga no assunto", () => {
    const url = new URL(careerApplicationUrl("Estagiário(a) de Operações"));
    expect(url.pathname).toBe("recrutamento@asaptransportes.com.br");
    expect(url.searchParams.get("subject")).toBe("Candidatura — Estagiário(a) de Operações");
  });
});