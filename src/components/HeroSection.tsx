import { whatsappUrl } from "@/lib/company";
import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import homeFrotaBanner from "@/assets/banner-frota-azul-e-dourada-a-direita-transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga_2.jpg.asset.json";
import homePatioContainersBanner from "@/assets/banner_asa_ptransportes_1.png.asset.json";
import homeFrotaEstradaBanner from "@/assets/banner-frota-na-estrada-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import homeTerminalCargasBanner from "@/assets/banner-terminal-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import homeCargaSoltaBanner from "@/assets/banner-transporte-de-carga-solta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import rodoviarioBanner from "@/assets/banner-transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import containerFclBanner from "@/assets/banner-transporte-de-container-fcl-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import cargasProjetoBanner from "@/assets/banner-transporte-de-cargas-projeto-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.png.asset.json";
import cargasSoltasBanner from "@/assets/banner-transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.png.asset.json";
import dtaBanner from "@/assets/banner-transporte-dta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";

const slides = [
  {
    image: homeFrotaBanner.url,
    label: "Frota própria ASAP Transportes",
    alt: "Caminhões da frota azul e dourada da ASAP Transportes alinhados em rodovia",
  },
  {
    image: homeFrotaEstradaBanner.url,
    label: "Frota em operação na estrada",
    alt: "Dois caminhões da ASAP Transportes com contêineres em rodovia com morros verdes",
  },
  {
    image: rodoviarioBanner.url,
    label: "Todo o território nacional",
    alt: "Caminhão da ASAP Transportes transportando contêiner em rodovia sob céu azul",
  },
  {
    image: homeTerminalCargasBanner.url,
    label: "Terminal de cargas da ASAP",
    alt: "Caminhões da ASAP Transportes em pátio de galpão logístico com docas de carregamento",
  },
  {
    image: containerFclBanner.url,
    label: "Transporte de contêineres",
    alt: "Caminhão da ASAP Transportes com contêiner em pátio portuário",
  },
  {
    image: homeCargaSoltaBanner.url,
    label: "Cargas soltas em carreta aberta",
    alt: "Caminhão da ASAP Transportes com caixas de madeira amarradas em carreta aberta",
  },
  {
    image: cargasProjetoBanner.url,
    label: "Cargas projeto e especiais",
    alt: "Caminhão da ASAP Transportes com carga de projeto em carreta rebaixada",
  },
  {
    image: homePatioContainersBanner.url,
    label: "Movimentação de contêineres",
    alt: "Pátio de contêineres empilhados com guindaste portuário",
  },
  {
    image: cargasSoltasBanner.url,
    label: "Cargas soltas em armazém",
    alt: "Caminhão da ASAP Transportes com caixas de madeira sobre carreta em armazém",
  },
  {
    image: dtaBanner.url,
    label: "Transporte DTA",
    alt: "Caminhão da ASAP Transportes com contêiner vermelho em operação DTA",
  },
];

const AUTOPLAY_MS = 5500;

const HeroSection = ({ companyPage = false }: { companyPage?: boolean }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || isPaused) return;

    const id = setInterval(() => api.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [api, isPaused]);

  const activeSlide = slides[selected] ?? slides[0];

  return (
    <section className="relative page-header-offset">
      <div
        className="relative flex min-h-[min(70svh,620px)] overflow-hidden md:min-h-[max(74svh,520px)] lg:min-h-[min(max(78svh,520px),780px)]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <Carousel
          setApi={setApi}
          opts={{ loop: true }}
          className="absolute inset-0 h-full w-full [&>div]:h-full"
        >
          <CarouselContent className="ml-0 h-full">
            {slides.map((slide) => (
              <CarouselItem key={slide.label} className="h-full pl-0">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="h-full w-full object-cover object-center"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Overlays for text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-home-photo-overlay" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-photo-controls-overlay" />

        {/* Content */}
        <div className="relative flex w-full">
          <div className="container mx-auto flex min-h-full flex-col justify-center px-5 pb-24 pt-8 md:px-4 md:pb-36 md:pt-10">
            <div className="max-w-2xl">
              {/* Badge - hidden on very small screens */}
              <div className="hidden sm:inline-flex mb-4 md:mb-6 items-center gap-2 rounded-full bg-photo-foreground/10 px-3 py-1.5 md:px-4 md:py-2 backdrop-blur-sm animate-fade-in">
                <Award className="h-3 w-3 md:h-4 md:w-4 text-accent" />
                <span className="text-xs md:text-sm font-medium text-photo-foreground">
                  +20 anos de excelência em logística
                </span>
              </div>

              {/* Headline */}
              <h1
                className="mb-4 text-3xl font-bold leading-tight text-photo-foreground sm:text-4xl md:mb-6 md:text-3xl lg:text-4xl xl:text-5xl animate-fade-in"
                style={{ animationDelay: "0.1s" }}
              >
                {companyPage ? "ASAP Transportes" : <>Referência no{" "}
                <span className="text-accent">
                  transporte rodoviário
                </span>{" "}
                de cargas no Brasil</>}
              </h1>

              {/* Subheadline */}
              <p
                className="mb-6 text-sm leading-relaxed text-photo-foreground md:mb-10 md:text-base lg:text-lg animate-fade-in"
                style={{ animationDelay: "0.2s" }}
              >
                {companyPage ? "Mais de 20 anos conectando operações, pessoas e destinos com planejamento e cuidado em cada etapa." : "Transporte rodoviário de cargas para todo o Brasil, com planejamento e cuidado em cada etapa."}
              </p>

              {/* CTAs */}
              <div
                className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap animate-fade-in"
                style={{ animationDelay: "0.3s" }}
              >
                <Button variant="hero" size="lg" className="w-full sm:w-auto" asChild>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Faça um Orçamento</a>
                </Button>
                <Button variant="heroOutline" size="lg" className="w-full sm:w-auto" asChild>
                  <a href={companyPage ? "#sobre" : "#servicos"}>{companyPage ? "Conheça a empresa" : "Nossos Serviços"}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="absolute inset-x-0 bottom-4 md:bottom-8">
          <div className="container mx-auto flex items-end justify-between gap-4 px-4">
            <div className="flex flex-col gap-3">
              <div className="hidden items-center gap-2 rounded-full bg-photo-foreground/10 px-3 py-1 backdrop-blur-sm md:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-photo-foreground md:text-xs">
                  {activeSlide.label}
                </span>
              </div>

              <div className="flex items-center gap-0 md:gap-2">
                {slides.map((slide, index) => (
                  <Button
                    key={slide.label}
                    type="button"
                    onClick={() => api?.scrollTo(index)}
                    aria-label={`Ver foto ${index + 1}: ${slide.label}`}
                    aria-current={index === selected}
                    variant="ghost"
                    className="h-11 w-7 rounded-none p-0 hover:bg-transparent sm:w-8"
                  ><span className={`h-1.5 rounded-full transition-colors motion-reduce:transition-none ${index === selected ? "w-5 bg-accent" : "w-2 bg-photo-foreground/35"}`} /></Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
