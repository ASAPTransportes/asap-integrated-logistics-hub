import { whatsappUrl } from "@/lib/company";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServicePageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
}

const ServicePageHero = ({ title, subtitle, backgroundImage }: ServicePageHeroProps) => (
  <section className="page-header-offset">
    <div className="relative flex min-h-[400px] items-end overflow-hidden md:h-[66svh] md:min-h-[520px] md:max-h-[760px]">
      <img src={backgroundImage} alt={`${title} — ASAP Transportes`} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-service-overlay" />
      <div className="container relative mx-auto px-5 pb-9 pt-24 md:px-4 md:pb-14 md:pt-36">
        <div className="max-w-3xl">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-photo-foreground"><span className="h-0.5 w-8 shrink-0 bg-accent" /><span>ASAP Transportes<span className="hidden sm:inline"> · Soluções logísticas</span></span></p>
          <h1 className="mb-5 text-3xl font-bold leading-tight text-photo-foreground md:text-5xl lg:text-6xl">{title}</h1>
          <p className="mb-7 max-w-2xl text-sm leading-relaxed text-photo-foreground md:text-xl">{subtitle}</p>
          <Button variant="hero" size="lg" asChild><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Faça um Orçamento <ArrowRight /></a></Button>
        </div>
      </div>
    </div>
  </section>
);
export default ServicePageHero;
