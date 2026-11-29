import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import InfrastructureSection from "@/components/InfrastructureSection";
import AeoBlock from "@/components/AeoBlock";
import FleetStatsBar from "@/components/FleetStatsBar";
import LogoMarquee from "@/components/LogoMarquee";
import PortoBrasilBlock from "@/components/PortoBrasilBlock";
import NewsSection from "@/components/NewsSection";
import QuoteBlock from "@/components/QuoteBlock";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AeoBlock />
        <section aria-label="Frota e Estrutura" className="pb-12 md:pb-20">
          <div className="container mx-auto px-4">
            <FleetStatsBar />
          </div>
        </section>
        <PortoBrasilBlock />
        <LogoMarquee />
        <AboutSection />
        <ServicesSection />
        <InfrastructureSection />
        <NewsSection />
        <QuoteBlock />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
