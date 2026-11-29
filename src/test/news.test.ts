import { describe, it, expect } from "vitest";
import { articles, filterArticles } from "@/lib/news";

describe("blog discovery", () => {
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
});
