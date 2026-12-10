import { t } from "@/lib/i18n";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Mail, BriefcaseBusiness, MapPin, Check } from "lucide-react";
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
  <Helmet><title>{t("Carreiras | ASAP Transportes")}</title><meta name="description" content={t("Oportunidade para Estagiário(a) de Operações em Santos/SP na ASAP Transportes. Confira os requisitos, benefícios e envie seu currículo.")} /><meta name="robots" content={t("noindex, nofollow")} /><link rel="canonical" href={`${company.siteUrl}/carreiras`} /></Helmet>
  <PhotoBanner image={fleet.url} alt={t("Caminhões da ASAP Transportes na estrada")} eyebrow={t("ASAP Transportes · Trabalhe conosco")} title={<>{t("Carreiras")}<span className="mt-3 block text-2xl font-medium text-accent md:text-3xl">{t("Seu próximo destino profissional.")}</span></>} description={t("Faça parte da equipe que conecta cargas e destinos em todo o Brasil.")}><Button variant="hero" size="lg" asChild><a href="#vagas">{t("Ver vagas abertas ")}<BriefcaseBusiness /></a></Button></PhotoBanner>
  <section id="vagas" className="py-12 md:py-16"><div className="container mx-auto px-4"><div className="mb-8 flex flex-wrap items-center gap-3"><h2 className="text-2xl md:text-3xl">{t("Vagas abertas")}</h2><span className="text-sm text-muted-foreground">{t(careerOpenings.length)} {t(careerOpenings.length === 1 ? "oportunidade" : "oportunidades")}</span></div>
    <div className="max-w-4xl">{careerOpenings.map(job => <article key={job.id} className="rounded-lg bg-muted p-6 md:p-8">
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-primary text-accent"><BriefcaseBusiness /></span>
      <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{t(job.category)}{t(" · Vaga aberta")}</p>
      <h3 className="mb-3 text-2xl">{t(job.title)}</h3>
      <p className="mb-5 flex items-center gap-2 text-sm font-medium"><MapPin className="h-4 w-4 shrink-0" />{t("Unidade de ")}{t(job.location)}</p>
      <p className="mb-7 leading-relaxed text-muted-foreground">{t(job.description)}</p>
      <div className="grid gap-7 md:grid-cols-2">
        <div><h4 className="mb-3 text-lg font-semibold">{t("Quem buscamos")}</h4><ul className="space-y-2 text-muted-foreground">{job.requirements.map(item => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /><span>{t(item)}</span></li>)}</ul></div>
        <div><h4 className="mb-3 text-lg font-semibold">{t("O que você vai aprender")}</h4><ul className="space-y-2 text-muted-foreground">{job.activities.map(item => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /><span>{t(item)}</span></li>)}</ul></div>
      </div>
      <div className="my-7 border-t border-border pt-6"><h4 className="mb-3 text-lg font-semibold">{t("Benefícios")}</h4><ul className="grid gap-2 text-muted-foreground sm:grid-cols-2">{job.benefits.map(item => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /><span>{t(item)}</span></li>)}</ul></div>
      <Button variant="default" className="w-full sm:w-auto" asChild><a href={careerApplicationUrl(job.title)}>{t("Enviar currículo ")}<ArrowUpRight /></a></Button>
    </article>)}</div>
    <div className="mt-10 border-t border-border pt-8"><h2 className="mb-3 text-xl">{t("Envie sua candidatura")}</h2><p className="mb-4 text-muted-foreground">{t("Envie seu currículo por e-mail e informe no assunto a vaga de interesse.")}</p><Button variant="link" className="h-auto max-w-full whitespace-normal p-0 text-left" asChild><a href={`mailto:${company.recruitmentEmail}`}><Mail className="shrink-0" /><span className="break-all">{t(company.recruitmentEmail)}</span></a></Button></div>
  </div></section><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
export default Careers;