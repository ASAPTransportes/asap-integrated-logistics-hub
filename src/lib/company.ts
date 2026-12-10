export const company = {
  legalName: "ASAP TRANSPORTES LTDA",
  cnpj: "08.366.872/0001-80",
  siteUrl: "https://www.asaptransportes.com.br",
  ports: ["Santos"],
  airports: ["Viracopos (VCP)", "Guarulhos (GRU)"],
  roadCoverage: "Todo o território nacional",
  address: "Av. Presidente Wilson, 151 | Sala 152",
  addressDetail: "José Menino, Santos-SP | CEP: 11065-201",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Presidente+Wilson,+151,+José+Menino,+Santos-SP,+11065-201",
  instagram: "https://www.instagram.com/asaptransportes/",
  linkedin: "https://www.linkedin.com/company/asaptransporte",
  whatsapp: "5513997878569",
  phone: "(13) 3216-1600",
  phoneUrl: "tel:+551332161600",
  whatsappDisplay: "(13) 99787-8569",
  email: "comercial@asaptransportes.com.br",
  contactFormsEmail: "queila@asaptransportes.com.br",
  clientAreaUrl: "https://sistema.asaptransportes.com.br/cargas/agenda-2",
  clientAreaLoginUrl: "https://sistema.asaptransportes.com.br/login",
  recruitmentEmail: "recrutamento@asaptransportes.com.br",
};

export const whatsappUrl = `https://wa.me/${company.whatsapp}`;

export const portCoverage = `Porto de ${company.ports.join(" e ")}`;
export const airportCoverage = company.airports.join(" e ");
export const operationCoverage = `${portCoverage} e aeroportos ${airportCoverage}`;

export const transportServices = [
  { value: "transporte-rodoviario", label: "Transporte Rodoviário" },
  { value: "container-fcl", label: "Container (FCL)" },
  { value: "cargas-soltas", label: "Cargas Soltas" },
  { value: "veiculo-dedicado", label: "Veículo Dedicado" },
  { value: "cargas-projeto", label: "Cargas Projeto" },
  { value: "dta", label: "DTA – Declaração de Trânsito Aduaneiro" },
  { value: "quimicos-classificados", label: "Químicos Classificados" },
];

export const terminalServices = [
  { value: "estufagem-desova", label: "Estufagem e Desova de container", description: "Preparação e retirada de cargas com segurança." },
  { value: "armazenagem-container", label: "Armazenagem de container cheio e vazio", description: "Espaço e cuidado para sua operação." },
  { value: "peacao-paletizacao", label: "Peação/Paletização", description: "Fixação e organização adequadas da carga." },
];

export const quoteServices = [...transportServices, ...terminalServices, { value: "outro", label: "Outro" }];

// Pilares institucionais exibidos na página "A Empresa".
export const companyPillars = [
  {
    id: "missao",
    title: "Missão",
    paragraphs: [
      "Ser a solução logística na região em que atuamos. Desenvolver alianças com o mercado e fortalecer a relação com clientes e colaboradores.",
      "Oferecer uma logística integrada, eficaz, com qualidade e participar ativamente do desenvolvimento econômico do nosso país.",
    ],
  },
  {
    id: "visao",
    title: "Visão",
    paragraphs: [
      "Superar expectativas de nossos clientes diferenciando-se pela qualidade de nossa frota, prestação dos nossos serviços e relações estabelecidas.",
      "Nossa marca almeja sempre o trabalho sério garantindo eficácia nos procedimentos logísticos.",
    ],
  },
  {
    id: "valores",
    title: "Valores",
    paragraphs: [
      "Temos como aspectos primordiais a qualidade, confiabilidade e cumprimento de prazos para um bom atendimento e satisfação do cliente.",
      "Somos uma empresa ética e valorizamos e respeitamos o potencial humano, o meio ambiente e a responsabilidade social.",
    ],
  },
];

// Números de frota e estrutura exibidos no bloco "Frota e Estrutura" da infraestrutura.
export const fleetStats = [
  { value: 3000, suffix: " m²", label: "de armazenagem" },
  { value: 50, suffix: "", label: "caminhões" },
  { value: 4, suffix: "", label: "utilitários" },
  { value: 100, suffix: "", label: "equipamentos de movimentação" },
];

export interface QuoteData {
  nome: string;
  sobrenome: string;
  empresa: string;
  email: string;
  servicos: string[];
}

export function createWhatsAppUrl(data: QuoteData) {
  const services = data.servicos.map(value => quoteServices.find(item => item.value === value)?.label ?? value);
  const message = `🚛 *Solicitação de Orçamento - ASAP Transportes*

*Dados do Contato:*
• Nome: ${data.nome} ${data.sobrenome}
• Empresa: ${data.empresa}
• E-mail: ${data.email}

*Serviços Solicitados:*
${services.map(service => `• ${service}`).join("\n")}`;
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const companyLocations = [
  { id: "office", title: "Escritório — Santos/SP", address: "Av. Presidente Wilson, 151, Sala 152", detail: "José Menino — CEP: 11065-201", query: "Av. Presidente Wilson, 151, José Menino, Santos, SP, 11065-201" },
  { id: "yard", title: "Pátio — São Vicente/SP", address: "Av. Penedo, 901", detail: "Catiapoã — CEP: 11370-400", query: "Av. Penedo, 901, Catiapoã, São Vicente, SP, 11370-400" },
].map(location => ({ ...location, mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.query)}` }));
