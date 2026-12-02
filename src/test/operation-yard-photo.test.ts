import { describe, expect, it } from "vitest";
import { operationYardPhoto } from "@/lib/infrastructure-photos";
import { articles } from "@/lib/news";
import uploadedPhoto from "@/assets/caminhao-asap-guindaste-patio.png.asset.json";

describe("Substituição da foto de caminhão e guindaste", () => {
  it("compartilha a foto enviada com o artigo de cargas projeto", () => {
    expect(operationYardPhoto.url).toBe(uploadedPhoto.url);
    expect(articles.find(article => article.slug === "cuidados-com-cargas-projeto")?.image).toBe(uploadedPhoto.url);
  });

  it("não usa a foto anterior em nenhum arquivo ativo do site", () => {
    const sources = import.meta.glob<string>(["/src/**/*.{ts,tsx,css}", "!/src/test/**"], {
      query: "?raw", import: "default", eager: true,
    });
    for (const source of Object.values(sources)) {
      expect(source).not.toContain("truck-project.jpg");
    }
  });
});