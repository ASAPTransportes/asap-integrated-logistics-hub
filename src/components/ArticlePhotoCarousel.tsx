import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";

type Photo = { image: string; alt: string; caption: string };

export default function ArticlePhotoCarousel({ photos }: { photos: Photo[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);
  return <section aria-labelledby="article-gallery-title">
    <h2 id="article-gallery-title" className="mb-3 text-2xl">Registros da comemoração</h2>
    <p className="mb-6 text-sm text-muted-foreground">Explore as fotos pelas setas ou deslize para os lados.</p>
    <Carousel setApi={setApi} opts={{ loop: true }} aria-label="Fotos da festa de 20 anos" className="pb-16">
      <CarouselContent>{photos.map((photo, index) => <CarouselItem key={photo.image} aria-label={`Foto ${index + 1} de ${photos.length}`} aria-hidden={selected !== index}>
        <figure className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex h-[420px] items-center justify-center bg-muted md:h-[580px]">
            <img src={photo.image} alt={photo.alt} loading={index === 0 ? "eager" : "lazy"} className="h-full w-full object-contain" />
          </div>
          <figcaption className="min-h-16 p-4 text-sm leading-relaxed text-muted-foreground">{photo.caption}</figcaption>
        </figure>
      </CarouselItem>)}</CarouselContent>
      <CarouselPrevious aria-label="Foto anterior" className="bottom-0 left-0 top-auto h-11 w-11 translate-y-0 rounded-md" />
      <p role="status" aria-live="polite" aria-atomic="true" className="absolute bottom-3 left-1/2 -translate-x-1/2 text-sm font-semibold text-primary">Foto {selected + 1} de {photos.length}</p>
      <CarouselNext aria-label="Próxima foto" className="bottom-0 right-0 top-auto h-11 w-11 translate-y-0 rounded-md" />
    </Carousel>
  </section>;
}