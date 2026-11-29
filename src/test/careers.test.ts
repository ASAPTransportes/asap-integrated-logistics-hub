import { describe, expect, it } from "vitest";
import { careerOpenings, careerApplicationUrl } from "@/lib/careers";

describe("oportunidades de trabalho", () => {
  it("disponibiliza vaga de motorista categoria D", () => {
    expect(careerOpenings.find(job => job.id === "motorista-d")?.license).toBe("D");
  });
  it("disponibiliza vaga de motorista categoria E", () => {
    expect(careerOpenings.find(job => job.id === "motorista-e")?.license).toBe("E");
  });
  it("disponibiliza vaga de analista de transportes", () => {
    expect(careerOpenings.some(job => job.id === "analista-transportes")).toBe(true);
  });
  it("envia candidaturas ao endereço de recrutamento com a vaga no assunto", () => {
    const url = new URL(careerApplicationUrl("Motorista — Categoria D"));
    expect(url.pathname).toBe("recrutamento@asaptransportes.com.br");
    expect(url.searchParams.get("subject")).toBe("Candidatura — Motorista — Categoria D");
  });
});