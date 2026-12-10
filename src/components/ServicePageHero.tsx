import { t } from "@/lib/i18n";
import QuoteLink from "@/components/QuoteLink";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServicePageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
}

const ServicePageHero = ({ title, subtitle, backgroundImage }: ServicePageHeroProps) => (
  <section className="page-header-offset">
    <div className="page-hero-frame">
      <img src={backgroundImage} alt={t(`${title} — ASAP Transportes`)} fetchPriority="high" className="hero-photo-settle absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-home-photo-overlay" />
      <div className="container relative mx-auto page-hero-content px-5 md:px-4">
        <div className="max-w-3xl">
          <p className="page-hero-eyebrow text-photo-foreground hero-reveal hero-reveal-1"><span className="h-0.5 w-8 shrink-0 bg-accent" /><span>{t("ASAP Transportes")}<span className="hidden sm:inline">{t(" · Soluções logísticas")}</span></span></p>
          <h1 className="page-hero-title text-photo-foreground hero-reveal hero-reveal-2">{t(title)}</h1>
          <p className="page-hero-lead text-photo-foreground hero-reveal hero-reveal-3">{t(subtitle)}</p>
          <div className="page-hero-actions hero-reveal hero-reveal-4">
            <Button variant="hero" size="lg" asChild><QuoteLink>{t("Faça um Orçamento ")}<ArrowRight /></QuoteLink></Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default ServicePageHero;
