import { t } from "@/lib/i18n";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import DrivingReportForm from "@/components/DrivingReportForm";
import SupplierForm from "@/components/SupplierForm";
import Footer from "@/components/Footer";
import PhotoBanner from "@/components/PhotoBanner";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/lib/company";
import photo from "@/assets/banner-frota-na-estrada-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
export default function ContactChannel({ kind }: { kind: "driving" | "supplier" }) {
  const driving = kind === "driving";
  const title = driving ? t("Como estou dirigindo") : t("Seja um fornecedor");
  const path = driving ? "/como-estou-dirigindo" : "/seja-um-fornecedor";
  return <div className="min-h-screen"><Helmet><title>{t(title)}{t(" | ASAP Transportes")}</title><meta name="description" content={t(driving ? "Envie seu relato sobre a condução dos motoristas da ASAP Transportes." : "Apresente sua empresa, produtos e serviços à ASAP Transportes.")} /><meta name="robots" content={t("noindex, nofollow")} /><link rel="canonical" href={`${company.siteUrl}${path}`} /></Helmet><Header /><main className="page-header-offset"><PhotoBanner image={photo.url} alt={t("Caminhões da ASAP Transportes")} eyebrow={t("ASAP Transportes · Fale Conosco")} title={t(title)} description={t(driving ? "Segurança e responsabilidade em cada trajeto. Compartilhe seu relato com a nossa equipe." : "Parcerias que fortalecem a operação. Apresente seus produtos e serviços.")} /><section className="container mx-auto px-4 py-12 md:py-16"><div className="mx-auto max-w-2xl">{driving ? <DrivingReportForm /> : <SupplierForm />}</div></section><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
}
