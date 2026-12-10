import { t } from "@/lib/i18n";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AeoBlock from "@/components/AeoBlock";
import CompanyMenu from "@/components/CompanyMenu";
import AboutSection from "@/components/AboutSection";
import CompanyPillars from "@/components/CompanyPillars";
import QuoteBlock from "@/components/QuoteBlock";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/lib/company";

const Company = () => <div className="min-h-screen"><Helmet><title>{t("A empresa | ASAP Transportes")}</title><meta name="description" content={t("Conheça a ASAP Transportes e sua atuação em transporte rodoviário e serviços de terminal.")} /><meta name="robots" content={t("noindex, nofollow")} /><link rel="canonical" href={`${company.siteUrl}/a-empresa`} /></Helmet><Header /><main><HeroSection companyPage /><CompanyMenu /><AeoBlock /><AboutSection /><CompanyPillars /><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
export default Company;