import { render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { companyPillars } from "@/lib/company";

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.history.pushState({}, "", "/");
});

describe("pilares Missão, Visão e Valores", () => {
  it("guarda a redação exata enviada pelo cliente", () => {
    expect(companyPillars.map(pillar => pillar.title)).toEqual(["Missão", "Visão", "Valores"]);
    expect(companyPillars[0].paragraphs).toEqual([
      "Ser a solução logística na região em que atuamos. Desenvolver alianças com o mercado e fortalecer a relação com clientes e colaboradores.",
      "Oferecer uma logística integrada, eficaz, com qualidade e participar ativamente do desenvolvimento econômico do nosso país.",
    ]);
    expect(companyPillars[1].paragraphs).toEqual([
      "Superar expectativas de nossos clientes diferenciando-se pela qualidade de nossa frota, prestação dos nossos serviços e relações estabelecidas.",
      "Nossa marca almeja sempre o trabalho sério garantindo eficácia nos procedimentos logísticos.",
    ]);
    expect(companyPillars[2].paragraphs).toEqual([
      "Temos como aspectos primordiais a qualidade, confiabilidade e cumprimento de prazos para um bom atendimento e satisfação do cliente.",
      "Somos uma empresa ética e valorizamos e respeitamos o potencial humano, o meio ambiente e a responsabilidade social.",
    ]);
  });

  it("aparece na página A Empresa com os três títulos e o texto", async () => {
    window.history.pushState({}, "", "/a-empresa");
    render(<App />);
    for (const title of ["Missão", "Visão", "Valores"]) {
      expect(await screen.findByRole("heading", { name: title, level: 3 })).toBeInTheDocument();
    }
    expect(screen.getByText(/Ser a solução logística na região/)).toBeInTheDocument();
    expect(screen.getByText(/Superar expectativas de nossos clientes/)).toBeInTheDocument();
    expect(screen.getByText(/Somos uma empresa ética/)).toBeInTheDocument();
  });
});
