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
  const title = driving ? "Como estou dirigindo" : "Seja um fornecedor";
  const path = driving ? "/como-estou-dirigindo" : "/seja-um-fornecedor";
  return <div className="min-h-screen"><Helmet><title>{title} | ASAP Transportes</title><meta name="description" content={driving ? "Envie seu relato sobre a condução dos motoristas da ASAP Transportes." : "Apresente sua empresa, produtos e serviços à ASAP Transportes."} /><meta name="robots" content="noindex, nofollow" /><link rel="canonical" href={`${company.siteUrl}${path}`} /></Helmet><Header /><main className="page-header-offset"><PhotoBanner image={photo.url} alt="Caminhões da ASAP Transportes" eyebrow="ASAP Transportes · Fale Conosco" title={title} description={driving ? "Segurança e responsabilidade em cada trajeto. Compartilhe seu relato com a nossa equipe." : "Parcerias que fortalecem a operação. Apresente seus produtos e serviços."} /><section className="container mx-auto px-4 py-12 md:py-16"><div className="mx-auto max-w-2xl">{driving ? <DrivingReportForm /> : <SupplierForm />}</div></section><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
}
