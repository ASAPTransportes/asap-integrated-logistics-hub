import { t } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesSection from "@/components/ServicesSection";
import ServicePageHero from "@/components/ServicePageHero";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import fleet from "@/assets/truck-fleet-1.png";

const Services = () => <div className="min-h-screen"><Header /><main><ServicePageHero title={t("Serviços")} subtitle={t("Transporte rodoviário e serviços de terminal conectados às necessidades da sua empresa.")} backgroundImage={fleet} /><ServicesSection detailLinks /><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
export default Services;
