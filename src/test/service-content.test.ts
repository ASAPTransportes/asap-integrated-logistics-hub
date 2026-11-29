import { describe, expect, it } from "vitest";
import { serviceContent, terminalServicePaths } from "@/lib/service-content";
import { company, terminalServices } from "@/lib/company";

describe("service destinations", () => {
  it("uses the production host confirmed by the user", () => {
    expect(company.siteUrl).toBe("https://www.asaptransportes.com.br");
  });
  it("preserves all seven established transport addresses", () => {
    expect(serviceContent.filter(service => !service.terminal).map(service => service.path).sort()).toEqual([
      "/servicos/transporte-rodoviario", "/servicos/container-fcl", "/servicos/cargas-soltas", "/servicos/veiculo-dedicado", "/servicos/cargas-projeto", "/servicos/dta", "/servicos/quimicos-classificados",
    ].sort());
  });
  it("connects all three terminal services to independent pages", () => {
    const destinations = terminalServices.map(service => terminalServicePaths[service.value]);
    expect(destinations).toEqual(["/servicos/estufagem-desova-container", "/servicos/armazenagem-container-cheio-vazio", "/servicos/peacao-paletizacao-cargas"]);
    expect(destinations.every(path => serviceContent.some(service => service.terminal && service.path === path))).toBe(true);
  });
  it("resolves every related service to an existing destination", () => {
    const names = serviceContent.flatMap(service => service.blocks[7].find(entry => entry.type === "list")?.items ?? []);
    expect(names.length).toBeGreaterThan(30);
    expect(names.filter(name => !serviceContent.some(service => service.name === name))).toEqual([]);
  });
});