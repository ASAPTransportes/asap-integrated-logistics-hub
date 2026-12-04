import guarulhosCover from "@/assets/guarulhos-restricao-cargas.jpg.asset.json";
import truckContainer from "@/assets/truck-container.png";
import { operationYardPhoto } from "@/lib/infrastructure-photos";
import truckFleet from "@/assets/truck-fleet-3.png";

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  date: string;
  readingMinutes: number;
  imageCaption?: string;
  editorialNote?: string;
  source?: { label: string; url: string };
  restrictionPeriod?: { startUtc: string; endUtc: string; expectedResumptionDate: string };
  sections: { title: string; paragraphs: string[]; items?: string[] }[];
}
export const articles: BlogArticle[] = [
{
  "slug": "guarulhos-restricao-temporaria-cargas",
  "title": "Aeroporto de Guarulhos suspende temporariamente o recebimento de cargas secas de importação",
  "category": "Atualizações",
  "date": "2026-12-04",
  "readingMinutes": 5,
  "excerpt": "Atenção às operações de importação entre 7 e 11 de dezembro de 2026: confira o cronograma, as exceções e os cuidados para planejar suas cargas.",
  "image": guarulhosCover.url,
  "imageAlt": "Transporte rodoviário de cargas da ASAP Transportes em terminal aeroportuário de Guarulhos.",
  "imageCaption": "Imagem ilustrativa gerada com inteligência artificial a partir de referência da frota ASAP Transportes; não representa registro da operação no aeroporto.",
  "editorialNote": "Artigo elaborado a partir do comunicado fornecido à ASAP Transportes, sem verificação independente do documento original. Datas, exceções e previsão de retomada devem ser confirmadas diretamente com a GRU Airport antes da programação de embarques.",
  "restrictionPeriod": {
    "startUtc": "2026-12-07T00:00:00Z",
    "endUtc": "2026-12-11T23:59:00Z",
    "expectedResumptionDate": "2026-12-12"
  },
  "sections": [
    {
      "title": "Atenção ao recebimento de cargas secas de importação",
      "paragraphs": [
        "A GRU Airport, concessionária responsável pela administração do Aeroporto Internacional de São Paulo, em Guarulhos, informou que suspenderá temporariamente o recebimento de cargas secas de importação em seu terminal de cargas.",
        "A decisão está relacionada ao elevado volume de mercadorias armazenadas e à necessidade de normalizar o fluxo operacional do terminal, priorizando a liberação e a expedição das cargas que já se encontram em suas instalações.",
        "A medida exige atenção de importadores, agentes de cargas, operadores logísticos e demais empresas envolvidas na cadeia de abastecimento."
      ]
    },
    {
      "title": "Quando ocorrerá a suspensão de cargas em Guarulhos?",
      "paragraphs": [
        "De acordo com o comunicado, a restrição temporária seguirá o seguinte cronograma:",
        "Considerando o horário de Brasília, a restrição terá início às 21h do dia 6 de dezembro e término às 20h59 do dia 11 de dezembro.",
        "Durante esse período, o terminal concentrará seus esforços na redução do volume de mercadorias armazenadas, buscando restabelecer a capacidade operacional e melhorar a fluidez das operações.",
        "A retomada é uma previsão, não uma garantia. Confirme a programação com o terminal e os parceiros responsáveis antes de encaminhar novas cargas."
      ],
      "items": [
        "Início: 07 de dezembro de 2026, às 00h00 UTC;",
        "Término: 11 de dezembro de 2026, às 23h59 UTC;",
        "Previsão de retomada: 12 de dezembro de 2026, sujeita à confirmação das condições operacionais."
      ]
    },
    {
      "title": "Quais operações não serão afetadas?",
      "paragraphs": [
        "Apesar da suspensão temporária, determinadas operações permanecerão autorizadas no Aeroporto de Guarulhos.",
        "Exportação: o recebimento e a entrega de cargas destinadas à exportação continuarão normalmente, conforme informado no comunicado.",
        "Importação de cargas especiais: permanecem autorizados os recebimentos das categorias abaixo. As empresas devem verificar previamente o enquadramento de suas mercadorias e as condições operacionais aplicáveis a cada embarque."
      ],
      "items": [
        "Cargas perecíveis;",
        "Cargas AOG (Aircraft on Ground);",
        "Animais vivos;",
        "Restos mortais;",
        "Malas diplomáticas;",
        "Demais embarques especiais autorizados."
      ]
    },
    {
      "title": "Quais são os possíveis impactos para a logística nacional?",
      "paragraphs": [
        "A restrição no Aeroporto de Guarulhos poderá gerar reflexos em outros aeroportos brasileiros, especialmente naqueles que atuam como alternativas para operações de importação aérea.",
        "Com o possível redirecionamento de embarques, a tendência é que outros terminais recebam um volume adicional de mercadorias, aumentando a demanda por infraestrutura, armazenagem, transporte e serviços logísticos.",
        "Entre os principais impactos potenciais estão:",
        "Esse cenário merece atenção especial por ocorrer em dezembro, período tradicionalmente marcado por maior movimentação de mercadorias e pela necessidade de planejamento das operações de fim de ano."
      ],
      "items": [
        "Redução da disponibilidade de espaços nas aeronaves;",
        "Aumento da demanda em terminais aeroportuários;",
        "Possíveis atrasos na liberação de mercadorias;",
        "Reprogramação de coletas e entregas;",
        "Alterações nas rotas de transporte rodoviário;",
        "Possível elevação dos custos logísticos;",
        "Comprometimento dos prazos de abastecimento."
      ]
    },
    {
      "title": "Como as empresas podem minimizar os impactos?",
      "paragraphs": [
        "O planejamento logístico antecipado é fundamental para reduzir os riscos associados às restrições operacionais.",
        "Empresas que possuem embarques previstos para o período devem acompanhar as atualizações dos terminais aeroportuários, avaliar alternativas de desembarque e manter uma comunicação próxima com seus parceiros logísticos.",
        "Também é recomendável revisar os cronogramas de importação, antecipar operações sempre que possível e alinhar previamente a disponibilidade de transporte rodoviário para a retirada das mercadorias após sua liberação.",
        "A integração entre os diferentes participantes da cadeia logística permite respostas mais eficientes diante de mudanças operacionais, contribuindo para a continuidade das atividades e a previsibilidade das entregas."
      ]
    },
    {
      "title": "A importância do transporte rodoviário nas operações aeroportuárias",
      "paragraphs": [
        "O transporte rodoviário desempenha um papel estratégico na conexão entre aeroportos, terminais de cargas, centros de distribuição e empresas importadoras.",
        "Em situações de restrições operacionais, contar com parceiros especializados é especialmente importante para reorganizar rotas, programar coletas e adequar os prazos de entrega às condições dos terminais.",
        "Mais do que movimentar mercadorias, uma operação logística eficiente precisa considerar planejamento, comunicação, segurança e capacidade de adaptação diante dos desafios do mercado."
      ]
    },
    {
      "title": "Conte com a ASAP Transportes",
      "paragraphs": [
        "Com duas décadas de atuação no setor de transportes e logística, a ASAP Transportes entende que a previsibilidade e o planejamento são fundamentais para a continuidade das operações de seus clientes.",
        "Por meio de soluções em transporte rodoviário de cargas, coletas e entregas em portos e aeroportos, trabalhamos para conectar empresas aos principais pontos da cadeia logística com segurança, responsabilidade e eficiência.",
        "Recomendamos que nossos clientes e parceiros antecipem o planejamento de suas operações durante o período de restrição no Aeroporto de Guarulhos.",
        "Nossa equipe permanece à disposição para esclarecimentos e alinhamentos relacionados às suas demandas de transporte.",
        "ASAP Transportes. Do Porto para sua empresa."
      ]
    }
  ]
},
  {
    slug: "transporte-de-container-fcl", title: "Container FCL: o que considerar no transporte da sua carga", category: "Transporte", date: "2026-11-25", readingMinutes: 3,
    excerpt: "Da programação da coleta à entrega: os principais cuidados no transporte de um container completo.",
    image: truckContainer, imageAlt: "Caminhão da ASAP Transportes transportando container",
    sections: [
      { title: "O que é uma operação FCL?", paragraphs: ["FCL significa Full Container Load. Nessa modalidade, um container é destinado à carga de um embarcador, mesmo quando não ocupa toda a capacidade disponível. O transporte rodoviário conecta o terminal ao ponto de entrega ou de coleta."] },
      { title: "Planejamento antes da coleta", paragraphs: ["O tipo e as dimensões do container, o peso da carga e a documentação da operação orientam a escolha do veículo e o planejamento do trajeto. Também é importante alinhar a disponibilidade da carga e os horários de atendimento dos locais de coleta e entrega.", "Restrições de acesso, condições de descarga e eventuais prazos de devolução do container devem ser considerados antes de confirmar a programação."] },
      { title: "Informações que ajudam no orçamento", paragraphs: ["Informe à equipe comercial a origem, o destino, o tipo de container e as características da mercadoria. Quanto mais claro for o cenário da operação, mais adequado será o planejamento do transporte.", "A ASAP Transportes atende operações de container e transporte rodoviário, com equipe preparada para avaliar as necessidades de cada carga."] },
    ],
  },
  {
    slug: "cuidados-com-cargas-projeto", title: "Cargas projeto: planejamento para operações fora do padrão", category: "Operações especiais", date: "2026-11-25", readingMinutes: 3,
    excerpt: "Dimensões, peso e condições de acesso precisam ser avaliados antes de movimentar uma carga especial.",
    image: operationYardPhoto.url, imageAlt: operationYardPhoto.alt,
    sections: [
      { title: "Cada carga exige uma avaliação", paragraphs: ["Equipamentos industriais e volumes com dimensões ou pesos especiais podem exigir recursos diferentes de uma operação convencional. Por isso, o planejamento começa com informações detalhadas sobre a carga e os locais envolvidos."] },
      { title: "Rota, acesso e movimentação", paragraphs: ["Altura, largura, comprimento e peso influenciam a definição do veículo e do percurso. A análise também deve considerar os acessos aos locais de coleta e entrega e a necessidade de equipamentos para carga e descarga.", "Dependendo das características da operação, podem ser necessárias autorizações específicas e medidas adicionais de segurança. As exigências precisam ser avaliadas para cada trajeto, sem presumir que toda carga especial tem o mesmo tratamento."] },
      { title: "Compartilhe as características da operação", paragraphs: ["Fotos, desenhos técnicos, medidas e peso ajudam a equipe responsável a entender a demanda. Informe também a data prevista e as condições disponíveis para içamento e movimentação.", "A ASAP Transportes oferece transporte de cargas projeto e pode avaliar a solução adequada à sua operação."] },
    ],
  },
  {
    slug: "servicos-de-terminal", title: "Serviços de terminal: como preparar a carga para a próxima etapa", category: "Terminal", date: "2026-11-25", readingMinutes: 3,
    excerpt: "Estufagem, desova, armazenagem e preparação da carga fazem parte de uma operação logística integrada.",
    image: truckFleet, imageAlt: "Frota da ASAP Transportes em área de containers",
    sections: [
      { title: "Estufagem e desova de container", paragraphs: ["A estufagem é a colocação das mercadorias dentro do container. A desova é a retirada dessas mercadorias. As duas etapas exigem planejamento de movimentação e cuidados compatíveis com o perfil da carga."] },
      { title: "Armazenagem de container cheio e vazio", paragraphs: ["A armazenagem permite organizar os intervalos entre as etapas da operação. O planejamento deve considerar a condição do container, o período necessário e a sequência prevista para a movimentação."] },
      { title: "Peação e paletização", paragraphs: ["A peação envolve a fixação da carga para reduzir deslocamentos durante a movimentação. A paletização reúne e organiza volumes em pallets, facilitando o manuseio conforme as características da mercadoria.", "A ASAP Transportes oferece estufagem e desova de container, armazenagem de container cheio e vazio e peação/paletização. A equipe comercial pode avaliar quais serviços se encaixam na sua demanda."] },
    ],
  },
];
export const formatArticleDate = (date: string) => new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
export const filterArticles = (query: string, category: string) => {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return articles.filter(article => (category === "Todos" || article.category === category) && normalize(`${article.title} ${article.excerpt} ${article.category}`).includes(normalize(query.trim())));
};
