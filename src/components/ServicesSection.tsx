import { t } from "@/lib/i18n";
import { terminalServices as terminalServiceOptions } from "@/lib/company";
import { Link } from "react-router-dom";
import truckChemical from "@/assets/truck-chemical.png";
import { Truck, Container, Package, FileText, Beaker, Box, Layers, Warehouse } from "lucide-react";
import OperationalCard from "@/components/OperationalCard";
import { terminalServicePaths } from "@/lib/service-content";
import { Button } from "@/components/ui/button";
import { servicePhotos } from "@/lib/service-photos";
import { terminalServicePhotos } from "@/lib/infrastructure-photos";

const ServicesSection = ({ detailLinks = false }: { detailLinks?: boolean }) => {
  const transportServices = [
    { title: t("Transporte Rodoviário"), description: t("Cargas em todo território nacional"), link: "/servicos/transporte-rodoviario" },
    { title: t("Container (FCL)"), description: t("Movimentação de containers completos"), link: "/servicos/container-fcl" },
    { title: t("Cargas Soltas"), description: t("Pallets, caixas e volumes diversos"), link: "/servicos/cargas-soltas" },
    { title: t("Veículo Dedicado"), description: t("Frota exclusiva para sua operação"), link: "/servicos/veiculo-dedicado" },
    { title: t("Cargas Projeto"), description: t("Cargas excedentes e especiais"), link: "/servicos/cargas-projeto" },
    { title: "DTA", description: t("Declaração de Trânsito Aduaneiro"), link: "/servicos/dta" },
    { title: t("Químicos Classificados"), description: t("Produtos químicos com segurança"), link: "/servicos/quimicos-classificados" },
  ];

  const terminalServices = terminalServiceOptions.map((service) => ({
    ...service, title: service.label,
  }));

  return (
    <section id="servicos" className="py-12 md:py-20 lg:py-28 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-10 md:mb-16 max-w-2xl text-center">
          <span className="mb-3 md:mb-4 inline-block text-xs md:text-sm font-semibold uppercase tracking-wider text-accent">{t("Nossos Serviços")}</span>
          <h2 className="mb-3 md:mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">{t("Soluções logísticas completas")}</h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground">{t("Da coleta ao destino final, a ASAP Transportes oferece toda a estrutura que sua operação precisa.")}</p>
        </div>

        {/* Transport Services */}
        <div className="mb-10 md:mb-16">
          <h3 className="mb-4 md:mb-8 text-lg font-bold text-primary md:text-xl lg:text-2xl">{t("Transporte")}</h3>
          <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {transportServices.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group flex flex-col overflow-hidden rounded-lg bg-card shadow-card transition-shadow duration-300 hover:shadow-lg"
              >
                <OperationalCard title={t(service.title)} description={t(service.description)} icon={[Truck, Container, Package, Truck, Box, FileText, Beaker][index] ?? Truck} emphasis={index === 0} photo={servicePhotos[service.link.split("/").pop() ?? ""]?.editorial[0] ?? { url: truckChemical, alt: t("Transporte de químicos classificados — ASAP Transportes") }} />
              </Link>
            ))}
          </div>
        </div>

        {/* Terminal Services */}
        <div id="terminal">
          <h3 className="mb-4 md:mb-8 text-lg font-bold text-primary md:text-xl lg:text-2xl">{t("Serviços de Terminal")}</h3>
          <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {terminalServices.map((service, index) => (
              <div
                key={index}
                className="group flex flex-col overflow-hidden rounded-lg bg-card shadow-card transition-shadow duration-300 hover:shadow-lg"
              >
                <OperationalCard title={t(service.title)} description={t(service.description)} photo={terminalServicePhotos[service.value]} icon={[Container, Warehouse, Layers][index] ?? Container}>
                    {detailLinks && <Button variant="link" className="mt-3 h-auto p-0" asChild><Link to={terminalServicePaths[service.value]}>{t("Conhecer o serviço")}</Link></Button>}
                </OperationalCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
