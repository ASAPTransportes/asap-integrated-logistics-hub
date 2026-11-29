import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Mail, BriefcaseBusiness, Truck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";
import { careerOpenings, careerApplicationUrl } from "@/lib/careers";
import fleet from "@/assets/banner-frota-na-estrada-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import PhotoBanner from "@/components/PhotoBanner";

const Careers = () => <div className="min-h-screen"><Header /><main className="page-header-offset">
  <Helmet><title>Carreiras | ASAP Transportes</title><meta name="description" content="Confira as vagas abertas de motorista categoria D e E e analista de transportes na ASAP Transportes." /><meta name="robots" content="noindex, nofollow" /><link rel="canonical" href={`${company.siteUrl}/carreiras`} /></Helmet>
  <PhotoBanner image={fleet.url} alt="Caminhões da ASAP Transportes na estrada" eyebrow="ASAP Transportes · Trabalhe conosco" title={<>Carreiras<span className="mt-3 block text-2xl font-medium text-accent md:text-3xl">Seu próximo destino profissional.</span></>} description="Faça parte da equipe que conecta cargas e destinos em todo o Brasil."><Button variant="hero" size="lg" asChild><a href="#vagas">Ver vagas abertas <BriefcaseBusiness /></a></Button></PhotoBanner>
  <section id="vagas" className="py-12 md:py-16"><div className="container mx-auto px-4"><div className="mb-8 flex flex-wrap items-center gap-3"><h2 className="text-2xl md:text-3xl">Vagas abertas</h2><span className="text-sm text-muted-foreground">3 oportunidades</span></div>
    <div className="grid gap-5 lg:grid-cols-3">{careerOpenings.map(job => <article key={job.id} className="flex flex-col rounded-lg bg-muted p-6"><span className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-primary text-accent">{job.license ? <Truck /> : <BriefcaseBusiness />}</span><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{job.category} · Vaga aberta</p><h3 className="mb-4 text-xl">{job.title}</h3><p className="mb-4 leading-relaxed text-muted-foreground">{job.description}</p>{job.license && <p className="mb-6 text-sm font-medium">CNH categoria {job.license}</p>}<Button variant="default" className="mt-auto w-full" asChild><a href={careerApplicationUrl(job.title)}>Enviar currículo <ArrowUpRight /></a></Button></article>)}</div>
    <div className="mt-10 border-t border-border pt-8"><h2 className="mb-3 text-xl">Envie sua candidatura</h2><p className="mb-4 text-muted-foreground">Envie seu currículo por e-mail e informe no assunto a vaga de interesse.</p><Button variant="link" className="h-auto max-w-full whitespace-normal p-0 text-left" asChild><a href={`mailto:${company.recruitmentEmail}`}><Mail className="shrink-0" /><span className="break-all">{company.recruitmentEmail}</span></a></Button></div>
  </div></section><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
export default Careers;