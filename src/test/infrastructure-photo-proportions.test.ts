import { describe, expect, it } from "vitest";
import { safetyPhotos } from "@/lib/infrastructure-photos";

describe("caixas de Segurança em cada etapa", () => {
  it("reúne as quatro operações", () => {
    expect(Object.keys(safetyPhotos)).toEqual([
      "transporte-rodoviario",
      "operacoes-terminal",
      "cuidado-carga",
      "conformidade",
    ]);
  });

  it("usa fotos com a mesma proporção para as caixas ficarem iguais", () => {
    const ratios = Object.values(safetyPhotos).map((photo) =>
      Math.round((photo.width! / photo.height!) * 100) / 100,
    );
    expect(ratios).toHaveLength(4);
    expect(new Set(ratios).size).toBe(1);
  });
});
