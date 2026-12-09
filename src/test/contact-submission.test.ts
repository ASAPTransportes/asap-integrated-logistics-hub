import { describe, expect, it } from "vitest";
import { contactSubmissionSchema } from "../../supabase/functions/_shared/contact-schema";
import { company, companyLocations } from "@/lib/company";
const base = { name: "Teste QA", email: "qa@example.com", phone: "11900000000", message: "Relato de teste de validação", website: "" };
describe("canais institucionais", () => {
  it("keeps both supplied operational addresses", () => {
    expect(companyLocations.map(({ address, detail }) => ({ address, detail }))).toEqual([
      { address: "Av. Presidente Wilson, 151, Sala 152", detail: "José Menino — CEP: 11065-201" },
      { address: "Av. Penedo, 901", detail: "Catiapoã — CEP: 11370-400" },
    ]);
  });
  it("uses the owner's client portal", () => expect(company.clientAreaUrl).toBe("https://sistema.asaptransportes.com.br/cargas/agenda-2"));
  it("uses Queila as the fixed notification recipient", () => expect(company.contactFormsEmail).toBe("queila@asaptransportes.com.br"));
  it("requires the vehicle and incident details for driving reports", () => {
    const report = { ...base, kind: "driving", plate: "ABC1D23", location: "Santos", occurredAt: "2026-12-09T17:00" };
    expect(contactSubmissionSchema.safeParse(report).success).toBe(true);
    expect(contactSubmissionSchema.safeParse({ ...report, plate: "" }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ ...report, occurredAt: "invalid" }).success).toBe(false);
  });
  it("requires company and offered services for supplier proposals", () => {
    const proposal = { ...base, kind: "supplier", company: "Fornecedor QA", category: "Peças de veículos" };
    expect(contactSubmissionSchema.safeParse(proposal).success).toBe(true);
    expect(contactSubmissionSchema.safeParse({ ...proposal, company: "" }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ ...proposal, category: "" }).success).toBe(false);
  });
  it("rejects invalid contact inputs and spam traps", () => {
    const proposal = { ...base, kind: "supplier", company: "Fornecedor QA", category: "Peças" };
    for (const changes of [{ email: "invalid" }, { website: "spam" }, { message: "" }, { phone: "1" }]) expect(contactSubmissionSchema.safeParse({ ...proposal, ...changes }).success).toBe(false);
  });
});
