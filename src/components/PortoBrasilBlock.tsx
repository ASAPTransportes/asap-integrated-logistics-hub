import { Anchor, Plane, Truck } from "lucide-react";
import portoAereo from "@/assets/porto-de-santos-vista-aerea.jpg.asset.json";
import { airportCoverage, company, portCoverage } from "@/lib/company";

export const PORTO_BLOCK_ALT = "Vista aérea do Porto de Santos com contêineres e áreas de armazenagem";

const coverage = [
  { icon: Anchor, label: portCoverage },
  { icon: Plane, label: `Aeroportos ${airportCoverage}` },
  { icon: Truck, label: company.roadCoverage },
];

const PortoBrasilBlock = () => (
  <section aria-labelledby="porto-brasil-title" className="py-12 md:py-20">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Cobertura nacional</p>
          <h2 id="porto-brasil-title" className="mb-5 text-3xl md:text-4xl">Do Porto de Santos para todo o Brasil</h2>
          <p className="mb-5 leading-relaxed text-muted-foreground">
            A ASAP Transportes opera a partir do Porto de Santos, integrando terminal, frota própria e documentação
            aduaneira. Da chegada da carga ao despacho, cada etapa é acompanhada pela mesma equipe.
          </p>
          <p className="mb-7 leading-relaxed text-muted-foreground">
            Com estrutura e frota próprias, a operação atende todo o território nacional, com roteiros planejados
            conforme o perfil da carga e a programação de cada cliente.
          </p>
          <ul className="flex flex-col gap-3">
            {coverage.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium text-foreground">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <img
          src={portoAereo.url}
          alt={PORTO_BLOCK_ALT}
          loading="lazy"
          className="aspect-video w-full rounded-xl object-cover shadow-card"
        />
      </div>
    </div>
  </section>
);

export default PortoBrasilBlock;
