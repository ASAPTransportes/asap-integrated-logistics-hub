import { t } from "@/lib/i18n";
import { Eye, HeartHandshake, Target, type LucideIcon } from "lucide-react";
import { companyPillars } from "@/lib/company";

const pillarIcons: Record<string, LucideIcon> = {
  missao: Target,
  visao: Eye,
  valores: HeartHandshake,
};

const CompanyPillars = () => (
  <section className="bg-muted py-12 md:py-20" aria-labelledby="company-pillars-title">
    <div className="container mx-auto px-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("Quem somos")}</p>
      <h2 id="company-pillars-title" className="mb-8 text-3xl md:text-4xl">{t("Missão, Visão e Valores")}</h2>
      <div className="grid gap-5 md:grid-cols-3 md:gap-6">
        {companyPillars.map(pillar => {
          const Icon = pillarIcons[pillar.id];
          return (
            <article key={pillar.id} className="photo-card flex flex-col overflow-hidden rounded-xl">
              <div className="photo-card-body flex min-h-40 flex-1 flex-col bg-card p-6 text-card-foreground">
                <div className="mb-4 flex items-start gap-3">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <h3 className="text-xl uppercase leading-snug text-primary">{t(pillar.title)}</h3>
                </div>
                {pillar.paragraphs.map((text, index) => (
                  <p key={index} className={`text-sm leading-relaxed text-muted-foreground${index === 0 ? " mb-3" : ""}`}>{t(text)}</p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default CompanyPillars;
