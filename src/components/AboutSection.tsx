import { t } from "@/lib/i18n";
import { portCoverage, operationCoverage } from "@/lib/company";
import { CheckCircle, Truck, MapPin, Plane } from "lucide-react";
import truckImage from "@/assets/truck-fleet-1.png";

const AboutSection = () => {
  const highlights = [
    operationCoverage,
    t("Transporte para todo o território nacional"),
    t("Equipe especializada e qualificada"),
    t("Alto padrão de qualidade e segurança"),
  ];

  return (
    <section id="sobre" className="py-12 md:py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Content */}
          <div>
            <span className="mb-3 md:mb-4 inline-block text-xs md:text-sm font-semibold uppercase tracking-wider text-accent">{t("Sobre a ASAP Transportes")}</span>
            <h2 className="mb-4 md:mb-6 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">{t("Mais de 20 anos de excelência em logística")}</h2>
            <p className="mb-6 md:mb-8 text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">{t("A ASAP Transportes tem atuação consolidada no mercado logístico, oferecendo soluções completas para transporte rodoviário, operações portuárias e serviços de terminal. Com infraestrutura adequada e equipe especializada, atendemos o ")}{t(operationCoverage)}{t(", levando cargas para todo o território nacional.")}</p>

            {/* Highlights */}
            <ul className="space-y-3 md:space-y-4">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-2 md:gap-3">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-accent flex-shrink-0" />
                  <span className="text-sm md:text-base text-foreground">{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image & Stats */}
          <div className="space-y-4 md:space-y-6">
            <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-lg">
              <img
                src={truckImage}
                alt={t("Frota ASAP Transportes no Porto de Santos")}
                className="w-full h-48 sm:h-64 md:h-80 object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 md:gap-4">
              <div className="rounded-lg md:rounded-xl bg-primary p-3 md:p-4 text-primary-foreground text-center shadow-card">
                <Truck className="mx-auto mb-1 md:mb-2 h-6 w-6 md:h-8 md:w-8 text-accent" />
                <p className="text-lg md:text-2xl font-bold">20+</p>
                <p className="text-[10px] md:text-xs text-primary-foreground/70">{t("Anos")}</p>
              </div>
              <div className="rounded-lg md:rounded-xl bg-muted p-3 md:p-4 text-center shadow-card">
                <MapPin className="mx-auto mb-1 md:mb-2 h-6 w-6 md:h-8 md:w-8 text-primary" />
                <p className="text-lg md:text-2xl font-bold text-primary">BR</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">{t("Todo Brasil")}</p>
              </div>
              <div className="rounded-lg md:rounded-xl bg-secondary p-3 md:p-4 text-secondary-foreground text-center shadow-card">
                <Plane className="mx-auto mb-1 md:mb-2 h-6 w-6 md:h-8 md:w-8 text-accent" />
                <p className="text-lg md:text-2xl font-bold">{t("VCP / GRU")}</p>
                <p className="text-[10px] md:text-xs text-secondary-foreground/70">{t("Aeroportos")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
