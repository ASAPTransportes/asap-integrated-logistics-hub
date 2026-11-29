import dtaBanner from "@/assets/banner-transporte-dta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import dta01 from "@/assets/transporte-dta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.jpg.asset.json";
import dta02 from "@/assets/transporte-dta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-02.jpg.asset.json";
import dta03 from "@/assets/transporte-dta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-03.jpg.asset.json";
import cargasSoltasBanner from "@/assets/banner-transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.png.asset.json";
import cargasSoltas01 from "@/assets/transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01-editada.png.asset.json";
import cargasSoltas02 from "@/assets/transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-02.png.asset.json";
import cargasSoltas04 from "@/assets/transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-04.png.asset.json";
import cargasProjetoBanner from "@/assets/banner-transporte-de-cargas-projeto-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.png.asset.json";
import cargasProjeto01 from "@/assets/transporte-de-cargas-projeto-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.png.asset.json";
import cargasProjeto03 from "@/assets/transporte-de-cargas-projeto-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-03.png.asset.json";
import cargasProjeto04 from "@/assets/transporte-de-cargas-projeto-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-04.png.asset.json";
import containerFclBanner from "@/assets/banner-transporte-de-container-fcl-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import containerFcl01 from "@/assets/transporte-de-container-fcl-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.jpg.asset.json";
import containerFcl02 from "@/assets/transporte-de-container-fcl-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-02.jpg.asset.json";
import containerFcl03 from "@/assets/transporte-de-container-fcl-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-03.jpg.asset.json";
import frotaEstradaBanner from "@/assets/banner-frota-na-estrada-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import rodoviarioBanner from "@/assets/banner-transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import rodoviario01 from "@/assets/transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.jpg.asset.json";
import rodoviario02 from "@/assets/transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-02.jpg.asset.json";
import rodoviario03 from "@/assets/transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-03.jpg.asset.json";

interface ServicePhoto {
  url: string;
  alt: string;
  width: number;
  height: number;
}

interface ServicePhotos {
  banner: ServicePhoto;
  editorial: Partial<Record<number, ServicePhoto>>;
}

export const servicePhotos: Partial<Record<string, ServicePhotos>> = {
  "veiculo-dedicado": {
    banner: { url: frotaEstradaBanner.url, alt: "Dois caminhões da ASAP Transportes com contêineres em rodovia cercada por colinas verdes", width: 1920, height: 1080 },
    editorial: {
      0: { url: containerFcl03.url, alt: "Caminhão da ASAP Transportes com contêiner encostado em doca de armazém", width: 1500, height: 1200 },
      2: { url: containerFcl01.url, alt: "Caminhão da ASAP Transportes transportando contêiner em rodovia", width: 1500, height: 1200 },
      4: { url: containerFcl02.url, alt: "Caminhão da ASAP Transportes estacionado com contêiner em pátio de terminal", width: 1500, height: 1200 },
    },
  },
  "cargas-projeto": {
    banner: { url: cargasProjetoBanner.url, alt: "Caminhão da ASAP Transportes com carga de projeto em carreta rebaixada junto a instalações industriais", width: 1672, height: 941 },
    editorial: {
      0: { url: cargasProjeto01.url, alt: "Caminhão da ASAP Transportes transportando grande volume em carreta rebaixada", width: 1402, height: 1122 },
      2: { url: cargasProjeto03.url, alt: "Vista traseira de carreta com carga de grandes dimensões protegida e amarrada por cintas", width: 1402, height: 1122 },
      4: { url: cargasProjeto04.url, alt: "Caminhão da ASAP Transportes com carga de projeto em pátio industrial ao entardecer", width: 1402, height: 1122 },
    },
  },
  "cargas-soltas": {
    banner: { url: cargasSoltasBanner.url, alt: "Caminhão da ASAP Transportes com caixas de madeira sobre carreta dentro de um armazém", width: 1672, height: 941 },
    editorial: {
      0: { url: cargasSoltas01.url, alt: "Caminhão da ASAP Transportes e guindaste movimentando caixas de madeira em pátio", width: 960, height: 768 },
      2: { url: cargasSoltas02.url, alt: "Caminhão da ASAP Transportes com carga de caixas de madeira em armazém", width: 1402, height: 1122 },
      4: { url: cargasSoltas04.url, alt: "Empilhadeira movimentando caixa de madeira junto à carreta da ASAP Transportes", width: 1402, height: 1122 },
    },
  },
  "container-fcl": {
    banner: { url: containerFclBanner.url, alt: "Caminhão da ASAP Transportes com contêiner em pátio portuário cercado de contêineres empilhados", width: 1920, height: 1080 },
    editorial: {
      0: { url: containerFcl01.url, alt: "Caminhão da ASAP Transportes transportando contêiner em rodovia", width: 1500, height: 1200 },
      2: { url: containerFcl02.url, alt: "Caminhão da ASAP Transportes estacionado com contêiner em pátio de terminal", width: 1500, height: 1200 },
      4: { url: containerFcl03.url, alt: "Caminhão da ASAP Transportes com contêiner encostado em doca de armazém", width: 1500, height: 1200 },
    },
  },
  dta: {
    banner: { url: dtaBanner.url, alt: "Caminhão da ASAP Transportes com contêiner vermelho em pátio", width: 1366, height: 768 },
    editorial: {
      0: { url: dta01.url, alt: "Caminhão da ASAP Transportes com contêiner branco junto a um armazém", width: 960, height: 768 },
      2: { url: dta02.url, alt: "Caminhão da ASAP Transportes com contêiner vermelho estacionado em pátio", width: 960, height: 768 },
      4: { url: dta03.url, alt: "Caminhão da ASAP Transportes com contêiner vermelho sobre carreta junto a uma instalação industrial", width: 960, height: 768 },
    },
  },
  "transporte-rodoviario": {
    banner: { url: rodoviarioBanner.url, alt: "Caminhão da ASAP Transportes transportando contêiner vermelho em rodovia sob céu azul", width: 1920, height: 1080 },
    editorial: {
      0: { url: rodoviario01.url, alt: "Caminhão dourado e azul da ASAP Transportes com contêiner trafegando em rodovia", width: 1500, height: 1200 },
      2: { url: rodoviario02.url, alt: "Caminhão sider da ASAP Transportes em operação de transporte rodoviário na estrada", width: 1500, height: 1200 },
      4: { url: rodoviario03.url, alt: "Caminhão da ASAP Transportes com contêiner em rodovia cercada por mata", width: 1500, height: 1200 },
    },
  },
};