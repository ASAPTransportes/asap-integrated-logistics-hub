import { t } from "@/lib/i18n";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicePhotos } from "@/lib/service-photos";

const operationPhotos = [
  servicePhotos["transporte-rodoviario"]?.editorial[0],
  servicePhotos["cargas-soltas"]?.editorial[0],
  servicePhotos["container-fcl"]?.editorial[4],
  servicePhotos["transporte-rodoviario"]?.editorial[2],
  servicePhotos["cargas-projeto"]?.editorial[0],
  servicePhotos["container-fcl"]?.editorial[2],
].filter((photo) => photo !== undefined);

const FleetPhotoMarquee = () => {
  const [paused, setPaused] = useState(false);

  return (
    <div role="region" aria-label={t("Veículos da ASAP Transportes em operação")} className="relative mt-8 md:mt-10">
      <div className="mb-3 flex justify-end motion-reduce:hidden">
        <Button
          variant="outline"
          size="icon"
          aria-label={t(paused ? "Retomar rolagem das fotos" : "Pausar rolagem das fotos")}
          title={t(paused ? "Retomar rolagem das fotos" : "Pausar rolagem das fotos")}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </Button>
      </div>
      <div className="fleet-photo-viewport overflow-hidden rounded-lg" tabIndex={0}>
        <div className="fleet-photo-track" data-paused={paused}>
          <div className="fleet-photo-group" role="list">
            {operationPhotos.map((photo) => (
              <div key={photo.url} role="listitem" className="fleet-photo-item overflow-hidden rounded-lg">
                <img src={photo.url} alt={t(photo.alt)} width={photo.width} height={photo.height} loading="lazy" className="block h-auto w-full" />
              </div>
            ))}
          </div>
          <div className="fleet-photo-group fleet-photo-duplicate" aria-hidden="true">
            {operationPhotos.map((photo) => (
              <div key={photo.url} className="fleet-photo-item overflow-hidden rounded-lg">
                <img src={photo.url} alt="" width={photo.width} height={photo.height} loading="lazy" className="block h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FleetPhotoMarquee;