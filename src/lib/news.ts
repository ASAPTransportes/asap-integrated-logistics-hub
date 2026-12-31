import anniversaryCover from "@/assets/asap-festa-20-anos-capa.jpg.asset.json";
import anniversaryPhoto1 from "@/assets/asap-festa-20-anos-01.jpg.asset.json";
import anniversaryPhoto2 from "@/assets/asap-festa-20-anos-02.jpg.asset.json";
import anniversaryPhoto3 from "@/assets/asap-festa-20-anos-03.jpg.asset.json";
import anniversaryPhoto4 from "@/assets/asap-festa-20-anos-04.jpg.asset.json";
import anniversaryPhoto5 from "@/assets/asap-festa-20-anos-05.jpg.asset.json";
import anniversaryPhoto6 from "@/assets/asap-festa-20-anos-06.jpg.asset.json";
import anniversaryPhoto7 from "@/assets/asap-festa-20-anos-07.jpg.asset.json";
import anniversaryPhoto8 from "@/assets/asap-festa-20-anos-08.jpg.asset.json";
import anniversaryPhoto9 from "@/assets/asap-festa-20-anos-09.jpg.asset.json";
import anniversaryPhoto10 from "@/assets/asap-festa-20-anos-10.jpg.asset.json";
import anniversaryPhoto11 from "@/assets/asap-festa-20-anos-11.jpg.asset.json";
import anniversaryPhoto12 from "@/assets/asap-festa-20-anos-12.jpg.asset.json";
import anniversaryPhoto13 from "@/assets/asap-festa-20-anos-13.jpg.asset.json";
import anniversaryPhoto14 from "@/assets/asap-festa-20-anos-14.jpg.asset.json";
import anniversaryPhoto15 from "@/assets/asap-festa-20-anos-15.jpg.asset.json";
import anniversaryPhoto16 from "@/assets/asap-festa-20-anos-16.jpg.asset.json";
import anniversaryPhoto17 from "@/assets/asap-festa-20-anos-17.jpg.asset.json";
import anniversaryPhoto18 from "@/assets/asap-festa-20-anos-18.jpg.asset.json";
import anniversaryPhoto19 from "@/assets/asap-festa-20-anos-19.jpg.asset.json";
import anniversaryPhoto20 from "@/assets/asap-festa-20-anos-20.jpg.asset.json";
import anniversaryPhoto21 from "@/assets/asap-festa-20-anos-21.jpg.asset.json";
import anniversaryPhoto22 from "@/assets/asap-festa-20-anos-22.jpg.asset.json";
import anniversaryPhoto23 from "@/assets/asap-festa-20-anos-23.jpg.asset.json";
import anniversaryPhoto24 from "@/assets/asap-festa-20-anos-24.jpg.asset.json";
import anniversaryPhoto25 from "@/assets/asap-festa-20-anos-25.jpg.asset.json";
import anniversaryPhoto26 from "@/assets/asap-festa-20-anos-26.jpg.asset.json";
import anniversaryPhoto27 from "@/assets/asap-festa-20-anos-27.jpg.asset.json";
import anniversaryPhoto28 from "@/assets/asap-festa-20-anos-28.jpg.asset.json";
import anniversaryPhoto29 from "@/assets/asap-festa-20-anos-29.jpg.asset.json";
import anniversaryPhoto30 from "@/assets/asap-festa-20-anos-30.jpg.asset.json";
import anniversaryPhoto31 from "@/assets/asap-festa-20-anos-31.jpg.asset.json";
import anniversaryPhoto32 from "@/assets/asap-festa-20-anos-32.jpg.asset.json";
import anniversaryPhoto33 from "@/assets/asap-festa-20-anos-33.jpg.asset.json";
import anniversaryPhoto34 from "@/assets/asap-festa-20-anos-34.jpg.asset.json";
import anniversaryPhoto35 from "@/assets/asap-festa-20-anos-35.jpg.asset.json";
import anniversaryPhoto36 from "@/assets/asap-festa-20-anos-36.jpg.asset.json";
import anniversaryPhoto37 from "@/assets/asap-festa-20-anos-37.jpg.asset.json";
import anniversaryPhoto38 from "@/assets/asap-festa-20-anos-38.jpg.asset.json";
import anniversaryPhoto39 from "@/assets/asap-festa-20-anos-39.jpg.asset.json";
import anniversaryPhoto40 from "@/assets/asap-festa-20-anos-40.jpg.asset.json";
import anniversaryPhoto41 from "@/assets/asap-festa-20-anos-41.jpg.asset.json";
import anniversaryPhoto42 from "@/assets/asap-festa-20-anos-42.jpg.asset.json";
import anniversaryPhoto43 from "@/assets/asap-festa-20-anos-43.jpg.asset.json";
import anniversaryPhoto44 from "@/assets/asap-festa-20-anos-44.jpg.asset.json";
import anniversaryPhoto45 from "@/assets/asap-festa-20-anos-45.jpg.asset.json";
import anniversaryPhoto46 from "@/assets/asap-festa-20-anos-46.jpg.asset.json";
import anniversaryPhoto47 from "@/assets/asap-festa-20-anos-47.jpg.asset.json";
import anniversaryPhoto48 from "@/assets/asap-festa-20-anos-48.jpg.asset.json";
import anniversaryPhoto49 from "@/assets/asap-festa-20-anos-49.jpg.asset.json";
import anniversaryPhoto50 from "@/assets/asap-festa-20-anos-50.jpg.asset.json";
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
  gallery?: { image: string; alt: string; caption: string }[];
  relatedLinks?: { label: string; path: string }[];
  editorialNote?: string;
  source?: { label: string; url: string };
  restrictionPeriod?: { startUtc: string; endUtc: string; expectedResumptionDate: string };
  sections: { title: string; paragraphs: string[]; items?: string[] }[];
}
export const articles: BlogArticle[] = [
  {
    slug: "festa-20-anos-asap-transportes",
    title: "ASAP Transportes celebra 20 anos: uma festa para guardar na história",
    category: "Institucional",
    date: "2026-12-31",
    readingMinutes: 3,
    excerpt: "Uma celebração de duas décadas de trajetória, encontros e gratidão. Veja os registros da festa de 20 anos da ASAP Transportes.",
    image: anniversaryCover.url,
    imageAlt: "Duas pessoas diante do painel azul e dourado da festa de 20 anos da ASAP Transportes",
    imageCaption: "Um dos encontros registrados na festa de 20 anos da ASAP Transportes.",
    sections: [
      { title: "Uma comemoração com a nossa identidade", paragraphs: [
        "Comemorar 20 anos é olhar para o caminho percorrido e reconhecer as pessoas que fazem parte dele. Realizada em 22 de novembro, a festa de aniversário da ASAP Transportes marcou esse momento com encontros, sorrisos e registros que passam a integrar a nossa história.",
        "O azul e o dourado deram o tom da celebração. O painel com a marca da ASAP e o destaque para os 20 anos, acompanhado por balões nas cores da empresa, criou o cenário para as fotos e para as lembranças dessa ocasião especial."
      ] },
      { title: "Duas décadas construídas com trabalho e parceria", paragraphs: [
        "A ASAP Transportes iniciou suas atividades em 2006, reunindo a experiência e o espírito empreendedor de Rodrigo Sardinha e Queila Paiva. Ao longo dessa trajetória, o trabalho e as parcerias acompanharam a evolução da empresa na região do Porto de Santos.",
        "A comemoração dos 20 anos é uma oportunidade de valorizar esse percurso: os primeiros passos, os desafios e cada nova etapa de crescimento. Por trás da estrutura e das operações, existe uma história feita por pessoas."
      ] },
      { title: "Encontros que viram memória", paragraphs: [
        "As fotografias da festa mostram momentos compartilhados diante do painel comemorativo, retratos em grupo e detalhes da celebração. São registros de uma ocasião dedicada a celebrar, para além da rotina de trabalho.",
        "Reunimos nesta publicação as imagens da festa para que esse capítulo possa ser revisto e lembrado. Cada foto preserva um pouco do clima da comemoração e da alegria de chegar a esse marco."
      ] },
      { title: "Nossa gratidão a quem faz parte dessa história", paragraphs: [
        "A todos que fazem parte da trajetória da ASAP Transportes — colaboradores, clientes e parceiros —, o nosso agradecimento. Celebrar duas décadas também é reconhecer a confiança e as relações construídas ao longo do tempo.",
        "Seguimos em frente com a mesma essência: trabalhar com seriedade, cultivar parcerias e construir o próximo capítulo. Obrigado por fazer parte dos nossos 20 anos!"
      ] }
    ],
    relatedLinks: [{ label: "Conheça a nossa história", path: "/a-empresa/nossa-historia" }],
    gallery: [
      { image: anniversaryPhoto1.url, alt: "Grupo reunido diante do painel comemorativo de 20 anos da ASAP Transportes", caption: "Um dos encontros registrados na festa de 20 anos." },
      { image: anniversaryPhoto2.url, alt: "Painel de 20 anos da ASAP com decoração azul e dourada", caption: "O cenário preparado para celebrar os 20 anos." },
      { image: anniversaryPhoto3.url, alt: "Quatro pessoas posando diante do painel da festa de 20 anos", caption: "Encontros e lembranças da comemoração." },
      { image: anniversaryPhoto4.url, alt: "Duas pessoas junto ao painel comemorativo da ASAP Transportes", caption: "Um registro especial da festa." },
      { image: anniversaryPhoto5.url, alt: "Participantes ao lado da marca comemorativa de 20 anos", caption: "A marca da ASAP presente na celebração." },
      { image: anniversaryPhoto6.url, alt: "Grupo de participantes reunido na festa de aniversário da ASAP", caption: "Sorrisos compartilhados nos 20 anos da ASAP." },
      { image: anniversaryPhoto7.url, alt: "Participantes posando no cenário azul e dourado da festa", caption: "Mais um encontro para guardar na história." },
      { image: anniversaryPhoto8.url, alt: "Retrato de grupo diante da decoração de aniversário da ASAP", caption: "Momentos da nossa comemoração." },
      { image: anniversaryPhoto9.url, alt: "Duas pessoas com um cheque comemorativo durante a festa", caption: "Um dos registros da celebração enviados pela ASAP." },
      { image: anniversaryPhoto10.url, alt: "Detalhe do serviço de bebidas na festa de 20 anos da ASAP", caption: "Detalhes que também fazem parte das lembranças da festa." },
      { image: anniversaryPhoto11.url, alt: "Registro 11 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto12.url, alt: "Vista do espaço da comemoração de 20 anos da ASAP", caption: "O espaço da nossa comemoração." },
      { image: anniversaryPhoto13.url, alt: "Participantes reunidos no espaço da festa de 20 anos", caption: "Encontros durante a celebração." },
      { image: anniversaryPhoto14.url, alt: "Detalhes da mesa de alimentos da festa de 20 anos", caption: "Detalhes preparados para a comemoração." },
      { image: anniversaryPhoto15.url, alt: "Mesa com lembranças e detalhes da festa da ASAP", caption: "Detalhes da celebração dos 20 anos." },
      { image: anniversaryPhoto16.url, alt: "Participantes conversando no ambiente da festa", caption: "Momentos compartilhados na celebração." },
      { image: anniversaryPhoto17.url, alt: "Painel comemorativo azul e dourado dos 20 anos da ASAP", caption: "O cenário da comemoração dos 20 anos." },
      { image: anniversaryPhoto18.url, alt: "Registro 18 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto19.url, alt: "Registro 19 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto20.url, alt: "Registro 20 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto21.url, alt: "Registro 21 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto22.url, alt: "Registro 22 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto23.url, alt: "Registro 23 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto24.url, alt: "Registro 24 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto25.url, alt: "Registro 25 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto26.url, alt: "Registro 26 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto27.url, alt: "Registro 27 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto28.url, alt: "Registro 28 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto29.url, alt: "Registro 29 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto30.url, alt: "Registro 30 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto31.url, alt: "Alimentos servidos durante a festa de aniversário da ASAP", caption: "Um registro dos detalhes da festa." },
      { image: anniversaryPhoto32.url, alt: "Registro 32 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto33.url, alt: "Registro 33 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto34.url, alt: "Registro 34 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto35.url, alt: "Registro 35 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto36.url, alt: "Registro 36 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto37.url, alt: "Registro 37 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto38.url, alt: "Registro 38 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto39.url, alt: "Registro 39 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto40.url, alt: "Registro 40 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto41.url, alt: "Registro 41 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto42.url, alt: "Registro 42 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto43.url, alt: "Registro 43 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto44.url, alt: "Registro 44 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto45.url, alt: "Registro 45 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto46.url, alt: "Registro 46 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto47.url, alt: "Registro 47 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto48.url, alt: "Registro 48 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." },
      { image: anniversaryPhoto49.url, alt: "Duas pessoas reunidas no espaço da comemoração", caption: "Um encontro registrado durante a festa." },
      { image: anniversaryPhoto50.url, alt: "Registro 50 de participantes diante do painel dos 20 anos da ASAP Transportes", caption: "Encontros e lembranças da festa de 20 anos." }
    ]
  },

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
