import { describe, it, expect } from "vitest";
import { articles, filterArticles } from "@/lib/news";

describe("blog discovery", () => {
  it("includes at least fifty distinct anniversary photos and preserves the chosen cover", () => {
    const article = articles.find(item => item.slug === "festa-20-anos-asap-transportes");
    expect(article?.gallery?.length).toBeGreaterThanOrEqual(50);
    expect(new Set(article?.gallery?.map(photo => photo.image)).size).toBe(article?.gallery?.length);
    expect(article?.image).toContain("asap-festa-20-anos-capa.jpg");
  });
  it("filters publications by category", () => {
    expect(filterArticles("", "Terminal").map(article => article.slug)).toEqual(["servicos-de-terminal"]);
  });
  it("searches without accents or case restrictions", () => {
    expect(filterArticles("OPERACOES FORA", "Todos").map(article => article.slug)).toEqual(["cuidados-com-cargas-projeto"]);
  });
  it("combines search and category and handles no matches", () => {
    expect(filterArticles("container", "Operações especiais")).toEqual([]);
    expect(filterArticles("", "Todos")).toHaveLength(articles.length);
  });
  it("gives each article a unique address", () => {
    expect(new Set(articles.map(article => article.slug)).size).toBe(articles.length);
  });
  it("finds the Guarulhos update through search and category", () => {
    expect(filterArticles("guarulhos", "Atualizações").map(article => article.slug)).toEqual(["guarulhos-restricao-temporaria-cargas"]);
  });
  it("keeps the supplied restriction start at December 7, 00:00 UTC", () => {
    const article = articles.find(item => item.slug === "guarulhos-restricao-temporaria-cargas");
    expect(article?.restrictionPeriod?.startUtc).toBe("2026-12-07T00:00:00Z");
    expect(new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }).format(new Date(article?.restrictionPeriod?.startUtc ?? "invalid"))).toBe("2026-12-06 21:00");
  });
  it("keeps the supplied restriction end at December 11, 23:59 UTC", () => {
    const article = articles.find(item => item.slug === "guarulhos-restricao-temporaria-cargas");
    expect(article?.restrictionPeriod?.endUtc).toBe("2026-12-11T23:59:00Z");
    expect(new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }).format(new Date(article?.restrictionPeriod?.endUtc ?? "invalid"))).toBe("2026-12-11 20:59");
  });
  it("keeps December 12 as the supplied expected resumption date", () => {
    expect(articles.find(item => item.slug === "guarulhos-restricao-temporaria-cargas")?.restrictionPeriod?.expectedResumptionDate).toBe("2026-12-12");
  });
});
