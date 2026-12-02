import roadPhoto from "@/assets/transporte-rodoviario-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.jpg.asset.json";
import cargasSoltas04 from "@/assets/transporte-de-cargas-soltas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-04.png.asset.json";
import projectPhoto from "@/assets/transporte-de-cargas-projeto-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-03.png.asset.json";
import dtaPhoto from "@/assets/transporte-dta-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga-01.jpg.asset.json";
import loadingAsset from "@/assets/container-loading.webp.asset.json";
import storageAsset from "@/assets/container-storage.webp.asset.json";
import palletsAsset from "@/assets/cargo-pallets.webp.asset.json";
import mapfreLogo from "@/assets/logo-mapfre-seguros.png.asset.json";
import uppersegLogo from "@/assets/logo-upperseg-seguros.png.asset.json";
import sascarLogo from "@/assets/logo-sascar-rastreamento.png.asset.json";
import civilPoliceLogo from "@/assets/logo-licencas-policia-civil.png.asset.json";
import anvisaLogo from "@/assets/logo-licencas-anvisa.png.asset.json";
import revenueLogo from "@/assets/logo-licencas-receita-federal.svg.asset.json";
import ibamaLogo from "@/assets/logo-licencas-ibama.webp.asset.json";
import anttLogo from "@/assets/logo-licencas-antt.webp.asset.json";
import armyLogo from "@/assets/logo-licencas-exercito.webp.asset.json";
import federalPoliceLogo from "@/assets/logo-licencas-policia-federal.webp.asset.json";
import operationYardAsset from "@/assets/caminhao-asap-guindaste-patio.png.asset.json";

export interface InfrastructurePhoto {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export const operationYardPhoto: InfrastructurePhoto = {
  url: operationYardAsset.url,
  alt: "Caminhão da ASAP Transportes com caixas de madeira e guindaste em operação no pátio",
  width: 1402,
  height: 1122,
};

export const safetyPhotos: Record<string, InfrastructurePhoto> = {
  "transporte-rodoviario": { url: roadPhoto.url, alt: "Caminhão dourado e azul da ASAP Transportes com contêiner trafegando em rodovia", width: 1500, height: 1200 },
  "operacoes-terminal": { url: cargasSoltas04.url, alt: "Empilhadeira movimentando caixa de madeira junto à carreta da ASAP Transportes, com contêineres empilhados ao fundo", width: 1402, height: 1122 },
  "cuidado-carga": { url: projectPhoto.url, alt: "Vista traseira de carreta com carga de grandes dimensões protegida e amarrada por cintas", width: 1402, height: 1122 },
  conformidade: { url: dtaPhoto.url, alt: "Caminhão da ASAP Transportes com contêiner branco junto a um armazém", width: 1500, height: 1200 },
};

export const terminalServicePhotos: Record<string, InfrastructurePhoto> = {
  "estufagem-desova": { url: loadingAsset.url, alt: "Imagem ilustrativa de contêiner aberto com caixas e empilhadeira" },
  "armazenagem-container": { url: storageAsset.url, alt: "Imagem ilustrativa de contêineres em pátio de armazenagem" },
  "peacao-paletizacao": { url: palletsAsset.url, alt: "Imagem ilustrativa de caixas sobre paletes com cintas de contenção" },
};

// Marcas dos parceiros de seguro e rastreamento usadas no bloco "Seguro e Rastreio".
export const insuranceLogos: Record<string, InfrastructurePhoto> = {
  mapfre: { url: mapfreLogo.url, alt: "Logotipo da Mapfre Seguros", width: 1434, height: 346 },
  upperseg: { url: uppersegLogo.url, alt: "Logotipo da Upperseg", width: 1312, height: 1274 },
  sascar: { url: sascarLogo.url, alt: "Logotipo da Sascar, empresa do grupo Michelin", width: 1111, height: 351 },
};

export const licenseAuthorities = [
  { id: "policia-civil", title: "Polícia Civil de São Paulo", description: "Controle e fiscalização de produtos sujeitos à regulamentação estadual.", logo: { url: civilPoliceLogo.url, alt: "Brasão da Polícia Civil do Estado de São Paulo" } },
  { id: "anvisa", title: "Anvisa", description: "Vigilância sanitária e requisitos aplicáveis às cargas de interesse à saúde.", logo: { url: anvisaLogo.url, alt: "Logotipo da Anvisa" } },
  { id: "receita-federal", title: "Receita Federal", description: "Controle aduaneiro e requisitos para operações de trânsito de mercadorias.", logo: { url: revenueLogo.url, alt: "Logotipo da Receita Federal do Brasil" } },
  { id: "ibama", title: "Ibama", description: "Regulamentação ambiental aplicável ao transporte de cargas.", logo: { url: ibamaLogo.url, alt: "Logotipo do Ibama" } },
  { id: "antt", title: "ANTT", description: "Regulamentação do transporte rodoviário de cargas em âmbito nacional.", logo: { url: anttLogo.url, alt: "Logotipo da Agência Nacional de Transportes Terrestres" } },
  { id: "exercito", title: "Exército Brasileiro", description: "Regulamentação e fiscalização de produtos controlados pelo Exército.", logo: { url: armyLogo.url, alt: "Símbolo do Exército Brasileiro" } },
  { id: "policia-federal", title: "Polícia Federal", description: "Controle e fiscalização de produtos químicos sujeitos à legislação federal.", logo: { url: federalPoliceLogo.url, alt: "Brasão da Polícia Federal" } },
];
