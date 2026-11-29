import { describe, expect, it } from "vitest";
import { servicePhotos } from "@/lib/service-photos";
import editedPhoto from "@/assets/transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01-editada.png.asset.json";

describe("Foto editada de cargas soltas", () => {
  it("usa a versão enviada no lugar da foto anterior", () => {
    expect(servicePhotos["cargas-soltas"]?.editorial[0]?.url).toBe(editedPhoto.url);
    expect(servicePhotos["cargas-soltas"]?.editorial[0]?.width).toBe(960);
    expect(servicePhotos["cargas-soltas"]?.editorial[0]?.height).toBe(768);
  });

  it("não referencia a versão antiga em nenhum arquivo ativo do site", () => {
    const sources = import.meta.glob<string>(["/src/**/*.{ts,tsx,css}", "!/src/test/**"], {
      query: "?raw",
      import: "default",
      eager: true,
    });
    const oldFilename = "transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.png";
    for (const source of Object.values(sources)) {
      expect(source).not.toContain(oldFilename);
      expect(source).not.toContain("aa85dba7-dc8b-4a54-8c63-5e939a32dd45");
    }
  });
});