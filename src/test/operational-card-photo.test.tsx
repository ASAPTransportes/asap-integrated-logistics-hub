import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Truck } from "lucide-react";
import OperationalCard from "@/components/OperationalCard";

const photo = { url: "/foto-caminhao.jpg", alt: "Caminhão da ASAP Transportes" };

const renderCard = () => render(
  <article className="flex flex-col overflow-hidden rounded-lg bg-card">
    <OperationalCard title="Transporte Rodoviário" description="Cargas em todo território nacional" photo={photo} icon={Truck} />
  </article>
);

describe("foto da caixa de serviço", () => {
  it("ocupa toda a largura da caixa", () => {
    renderCard();
    const img = screen.getByRole("img", { name: "Caminhão da ASAP Transportes" });
    expect(img.className).toContain("w-full");
    expect(img.className).not.toMatch(/\bh-\d/);
  });

  it("não encolhe a foto dentro de uma faixa lateral", () => {
    renderCard();
    const img = screen.getByRole("img", { name: "Caminhão da ASAP Transportes" });
    expect(img.className).not.toContain("object-contain");
    expect(img.className).not.toContain("bg-card");
  });
});
