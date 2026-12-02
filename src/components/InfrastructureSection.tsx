import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Award, FileCheck, Building2 } from "lucide-react";
import truckFleet from "@/assets/truck-fleet-3.png";
import { operationYardPhoto } from "@/lib/infrastructure-photos";

const InfrastructureSection = () => {
  const features = [
    {
      icon: Building2,
      title: "Infraestrutura Adequada",
      description: "Instalações preparadas para operações portuárias e aeroportuárias de alta complexidade",
    },
    {
      icon: Shield,
      title: "Conformidade Legal",
      description: "Atuação alinhada às normas e regulamentações do setor",
    },
    {
      icon: Award,
      title: "Cargas Especiais",
      description: "Experiência com cargas sensíveis e produtos classificados",
    },
    {
      icon: FileCheck,
      title: "Certificações",
      description: "Autorizações e certificados para operação segura",
    },
  ];

  return (
    <section id="infraestrutura" className="py-12 md:py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Content */}
          <div>
            <span className="mb-3 md:mb-4 inline-block text-xs md:text-sm font-semibold uppercase tracking-wider text-accent">
              Infraestrutura
            </span>
            <h2 className="mb-4 md:mb-6 text-2xl font-bold text-primary-foreground sm:text-3xl md:text-4xl lg:text-5xl">
              Estrutura preparada para sua operação
            </h2>
            <p className="mb-6 md:mb-8 text-sm md:text-base lg:text-lg text-primary-foreground/80 leading-relaxed">
              Equipe especializada, planejamento e cuidado com a carga: uma estrutura que conecta transporte e serviços de terminal, com atuação alinhada às normas legais.
            </p>
            
            <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 md:gap-4">
                  <div className="flex h-10 w-10 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                    <feature.icon className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-sm md:text-base text-primary-foreground">{feature.title}</h4>
                    <p className="text-xs md:text-sm text-primary-foreground/70">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="hero" className="mt-7" asChild><Link to="/infraestrutura">Conheça nossa infraestrutura</Link></Button>
          </div>

          {/* Images */}
          <div className="space-y-3 md:space-y-4">
            <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={truckFleet} 
                alt="Frota ASAP Transportes" 
                className="w-full h-40 md:h-56 object-cover"
              />
            </div>
            <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={operationYardPhoto.url}
                alt={operationYardPhoto.alt}
                width={operationYardPhoto.width}
                height={operationYardPhoto.height}
                className="w-full h-40 md:h-56 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;
