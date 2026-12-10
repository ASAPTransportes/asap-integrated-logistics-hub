import { t } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/ServicePageHero";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Helmet } from "react-helmet-async";
import { company, terminalServices } from "@/lib/company";
import { safetyPhotos, terminalServicePhotos, insuranceLogos, licenseAuthorities } from "@/lib/infrastructure-photos";
import containerBanner from "@/assets/banner_asa_ptransportes_1.png.asset.json";
import { Truck, Container, ShieldCheck, FileCheck, Warehouse, Layers, Radar } from "lucide-react";
import OperationalCard from "@/components/OperationalCard";
import FleetStatsBar from "@/components/FleetStatsBar";
import AeoBlock from "@/components/AeoBlock";
import PortoBrasilBlock from "@/components/PortoBrasilBlock";
import FleetPhotoMarquee from "@/components/FleetPhotoMarquee";

const Infrastructure = () => <div className="min-h-screen"><Helmet><title>{t("Frota e Estrutura | ASAP Transportes")}</title><meta name="description" content={t("Conheça a frota e a estrutura da ASAP Transportes: armazenagem, caminhões, utilitários e equipamentos de movimentação.")} /><link rel="canonical" href={`${company.siteUrl}/infraestrutura`} /></Helmet><Header /><main>
  <ServicePageHero title={t("Frota e Estrutura")} subtitle={t("Pessoas, frota e planejamento integrados para cuidar da sua carga em cada etapa da operação.")} backgroundImage={containerBanner.url} />
  <AeoBlock />
  <section className="py-12 md:py-20"><div className="container mx-auto px-4"><div className="max-w-3xl"><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{t("ASAP Transportes")}</p><h2 className="mb-5 text-3xl md:text-4xl">{t("Estrutura que acompanha a sua operação")}</h2><p className="mb-5 leading-relaxed text-muted-foreground">{t("Com 20 anos de experiência, a ASAP Transportes integra transporte rodoviário e serviços de terminal. Cada demanda é avaliada conforme o perfil da carga, as condições de movimentação e a programação necessária.")}</p><p className="leading-relaxed text-muted-foreground">{t("Equipe qualificada e atuação alinhada às normas do setor orientam o planejamento, desde a preparação da carga até a entrega.")}</p></div><FleetPhotoMarquee /><FleetStatsBar className="mt-10 md:mt-14" /></div></section>
  <PortoBrasilBlock />
  <section className="bg-muted py-12 md:py-16"><div className="container mx-auto px-4"><h2 className="mb-8 text-3xl">{t("Segurança em cada etapa")}</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{[
    { id: "transporte-rodoviario", title: t("Transporte rodoviário"), text: t("Planejamento de veículos e trajetos conforme as características da carga.") },
    { id: "operacoes-terminal", title: t("Operações de terminal"), text: t("Preparação, movimentação e armazenagem integradas ao transporte.") },
    { id: "cuidado-carga", title: t("Cuidado com a carga"), text: t("Atenção às necessidades de cargas sensíveis, especiais e classificadas.") },
    { id: "conformidade", title: t("Conformidade"), text: t("Avaliação da documentação e dos requisitos aplicáveis à operação.") },
  ].map((item, index) => <article key={item.id} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={t(item.title)} description={t(item.text)} photo={safetyPhotos[item.id]} icon={[Truck, Container, ShieldCheck, FileCheck][index] ?? Truck} emphasis={index === 0} /></article>)}</div></div></section>
  <section className="py-12 md:py-20"><div className="container mx-auto px-4"><h2 className="mb-8 text-3xl">{t("Serviços de Terminal")}</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{terminalServices.map((service, index) => <article key={service.value} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={t(service.label)} description={t(service.description)} photo={terminalServicePhotos[service.value]} icon={[Container, Warehouse, Layers][index] ?? Container} /></article>)}</div></div></section>
  <section className="py-12 md:py-20"><div className="container mx-auto px-4"><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{t("Parceiros da operação")}</p><h2 className="mb-5 text-3xl">{t("Seguro e Rastreio")}</h2><p className="mb-8 max-w-2xl leading-relaxed text-muted-foreground">{t("A carga é coberta por seguro e acompanhada durante o trajeto, com parceiros especializados em cobertura, gestão de apólice e monitoramento.")}</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[
    { id: "mapfre", title: t("Cobertura seguradora"), text: t("Parceria com a Mapfre Seguros para dar cobertura contratual à carga durante a operação de transporte.") },
    { id: "upperseg", title: t("Gestão do seguro"), text: t("Corretora parceira que organiza apólice, endossos e a documentação do seguro.") },
    { id: "sascar", title: t("Rastreamento da carga"), text: t("Monitoramento de frota e carga com a Sascar, do carregamento à entrega.") },
  ].map((item, index) => <article key={item.id} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={t(item.title)} description={t(item.text)} logo={insuranceLogos[item.id]} icon={[ShieldCheck, FileCheck, Radar][index] ?? ShieldCheck} emphasis={index === 0} /></article>)}</div></div></section>
  <section aria-labelledby="licencas-title" className="bg-muted py-12 md:py-20"><div className="container mx-auto px-4"><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{t("Conformidade da operação")}</p><h2 id="licencas-title" className="mb-5 text-3xl">{t("Licenças")}</h2><p className="mb-8 max-w-2xl leading-relaxed text-muted-foreground">{t("Cada operação considera os requisitos dos órgãos competentes, conforme o tipo de carga e o serviço realizado.")}</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{licenseAuthorities.map((authority, index) => <article key={authority.id} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={t(authority.title)} description={t(authority.description)} logo={authority.logo} icon={FileCheck} emphasis={index === 0} /></article>)}</div></div></section>
  <QuoteBlock />
</main><Footer /><WhatsAppButton /></div>;
export default Infrastructure;
