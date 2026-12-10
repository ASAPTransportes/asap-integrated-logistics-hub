import { describe, expect, it } from "vitest";
import { company, terminalServices, createWhatsAppUrl } from "@/lib/company";

describe("company service coverage", () => {
  it("serves only Santos port", () => expect(company.ports).toEqual(["Santos"]));
  it("serves only VCP and GRU airports", () => expect(company.airports).toEqual(["Viracopos (VCP)", "Guarulhos (GRU)"]));
  it("keeps road transport nationwide", () => expect(company.roadCoverage).toBe("Todo o território nacional"));
  it("offers the three terminal operations, without Redex", () => {
    expect(terminalServices.map(item => item.value)).toEqual(["estufagem-desova", "armazenagem-container", "peacao-paletizacao"]);
  });
  it("uses the updated office location", () => {
    expect(company.address).toBe("Av. Presidente Wilson, 151 | Sala 152");
    expect(company.addressDetail).toBe("José Menino, Santos-SP | CEP: 11065-201");
  });
  it("uses the supplied social profiles", () => {
    expect(company.instagram).toBe("https://www.instagram.com/asaptransportes/");
    expect(company.facebook).toBe("https://www.facebook.com/asaptransportes");
    expect(company.linkedin).toBe("https://www.linkedin.com/company/asaptransporte");
  });
  it("sends name, surname, email, company and multiple services to WhatsApp", () => {
    const url = new URL(createWhatsAppUrl({ nome: "Eduardo", sobrenome: "Mascena", empresa: "Empresa Teste", email: "contato@example.com", servicos: ["armazenagem-container", "container-fcl"] }));
    expect(url.pathname).toBe("/5513997878569");
    const message = url.searchParams.get("text");
    for (const value of ["Eduardo Mascena", "Empresa Teste", "contato@example.com", "Armazenagem de container cheio e vazio", "Container (FCL)"]) {
      expect(message).toContain(value);
    }
    expect(message).not.toMatch(/CNPJ|Telefone|Origem|Destino|Observações/);
  });
});