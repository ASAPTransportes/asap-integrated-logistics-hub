import { t } from "@/lib/i18n";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CompanyMenu from "@/components/CompanyMenu";
import PhotoBanner from "@/components/PhotoBanner";
import AeoBlock from "@/components/AeoBlock";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { companyHistory } from "@/lib/company-history";
import { company } from "@/lib/company";
import photo from "@/assets/banner-frota-na-estrada-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
export default function CompanyHistory() {
  return <div className="min-h-screen"><Helmet><title>{t("Nossa história | ASAP Transportes")}</title><meta name="description" content={t("Conheça a história da ASAP Transportes, sua trajetória desde 2006 e seus compromissos com o futuro da logística.")} /><meta name="robots" content={t("noindex, nofollow")} /><link rel="canonical" href={`${company.siteUrl}/a-empresa/nossa-historia`} /></Helmet><Header /><main className="page-header-offset"><PhotoBanner image={photo.url} alt={t("Frota da ASAP Transportes em operação")} eyebrow={t("ASAP Transportes · A empresa")} title={t("Nossa história")} description={t("Uma história construída com trabalho, fortalecida por parcerias e movida pelo futuro.")} /><CompanyMenu /><div className="container mx-auto px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl space-y-12">{companyHistory.map((section, index) => <section key={section.title}><h2 className="mb-6 text-2xl md:text-3xl">{t(section.title)}</h2>{section.title === "NOSSA TRAJETÓRIA" ? <ol className="space-y-5 border-l-2 border-accent pl-6">{section.paragraphs.map(paragraph => <li key={paragraph} className="leading-relaxed text-muted-foreground"><strong className="text-primary">{t(paragraph).slice(0, 4)}</strong>{t(paragraph).slice(4)}</li>)}</ol> : <div className="space-y-4">{section.paragraphs.map((paragraph, i) => <p key={`${index}-${i}`} className="leading-relaxed text-muted-foreground">{t(paragraph)}</p>)}</div>}</section>)}</div></div><AeoBlock /><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
}
