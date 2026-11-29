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

const Infrastructure = () => <div className="min-h-screen"><Helmet><title>Frota e Estrutura | ASAP Transportes</title><meta name="description" content="Conheça a frota e a estrutura da ASAP Transportes: armazenagem, caminhões, utilitários e equipamentos de movimentação." /><link rel="canonical" href={`${company.siteUrl}/infraestrutura`} /></Helmet><Header /><main>
  <ServicePageHero title="Frota e Estrutura" subtitle="Pessoas, frota e planejamento integrados para cuidar da sua carga em cada etapa da operação." backgroundImage={containerBanner.url} />
  <section className="py-12 md:py-20"><div className="container mx-auto px-4"><div className="max-w-3xl"><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">ASAP Transportes</p><h2 className="mb-5 text-3xl md:text-4xl">Estrutura que acompanha a sua operação</h2><p className="mb-5 leading-relaxed text-muted-foreground">Com 20 anos de experiência, a ASAP Transportes integra transporte rodoviário e serviços de terminal. Cada demanda é avaliada conforme o perfil da carga, as condições de movimentação e a programação necessária.</p><p className="leading-relaxed text-muted-foreground">Equipe qualificada e atuação alinhada às normas do setor orientam o planejamento, desde a preparação da carga até a entrega.</p></div><FleetPhotoMarquee /><FleetStatsBar className="mt-10 md:mt-14" /></div></section>
  <PortoBrasilBlock />
  <section className="bg-muted py-12 md:py-16"><div className="container mx-auto px-4"><h2 className="mb-8 text-3xl">Segurança em cada etapa</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{[
    { id: "transporte-rodoviario", title: "Transporte rodoviário", text: "Planejamento de veículos e trajetos conforme as características da carga." },
    { id: "operacoes-terminal", title: "Operações de terminal", text: "Preparação, movimentação e armazenagem integradas ao transporte." },
    { id: "cuidado-carga", title: "Cuidado com a carga", text: "Atenção às necessidades de cargas sensíveis, especiais e classificadas." },
    { id: "conformidade", title: "Conformidade", text: "Avaliação da documentação e dos requisitos aplicáveis à operação." },
  ].map((item, index) => <article key={item.id} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={item.title} description={item.text} photo={safetyPhotos[item.id]} icon={[Truck, Container, ShieldCheck, FileCheck][index] ?? Truck} emphasis={index === 0} /></article>)}</div></div></section>
  <section className="py-12 md:py-20"><div className="container mx-auto px-4"><h2 className="mb-8 text-3xl">Serviços de Terminal</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{terminalServices.map((service, index) => <article key={service.value} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={service.label} description={service.description} photo={terminalServicePhotos[service.value]} icon={[Container, Warehouse, Layers][index] ?? Container} /></article>)}</div></div></section>
  <section className="py-12 md:py-20"><div className="container mx-auto px-4"><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Parceiros da operação</p><h2 className="mb-5 text-3xl">Seguro e Rastreio</h2><p className="mb-8 max-w-2xl leading-relaxed text-muted-foreground">A carga é coberta por seguro e acompanhada durante o trajeto, com parceiros especializados em cobertura, gestão de apólice e monitoramento.</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[
    { id: "mapfre", title: "Cobertura seguradora", text: "Parceria com a Mapfre Seguros para dar cobertura contratual à carga durante a operação de transporte." },
    { id: "upperseg", title: "Gestão do seguro", text: "Corretora parceira que organiza apólice, endossos e a documentação do seguro." },
    { id: "sascar", title: "Rastreamento da carga", text: "Monitoramento de frota e carga com a Sascar, do carregamento à entrega." },
  ].map((item, index) => <article key={item.id} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={item.title} description={item.text} logo={insuranceLogos[item.id]} icon={[ShieldCheck, FileCheck, Radar][index] ?? ShieldCheck} emphasis={index === 0} /></article>)}</div></div></section>
  <section aria-labelledby="licencas-title" className="bg-muted py-12 md:py-20"><div className="container mx-auto px-4"><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Conformidade da operação</p><h2 id="licencas-title" className="mb-5 text-3xl">Licenças</h2><p className="mb-8 max-w-2xl leading-relaxed text-muted-foreground">Cada operação considera os requisitos dos órgãos competentes, conforme o tipo de carga e o serviço realizado.</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{licenseAuthorities.map((authority, index) => <article key={authority.id} className="flex flex-col overflow-hidden rounded-lg bg-card shadow-card"><OperationalCard title={authority.title} description={authority.description} logo={authority.logo} icon={FileCheck} emphasis={index === 0} /></article>)}</div></div></section>
  <AeoBlock />
  <QuoteBlock />
</main><Footer /><WhatsAppButton /></div>;
export default Infrastructure;
