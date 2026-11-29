import truckContainer from "@/assets/truck-container.png";
import truckProject from "@/assets/truck-project.jpg";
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
  sections: { title: string; paragraphs: string[] }[];
}
export const articles: BlogArticle[] = [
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
    image: truckProject, imageAlt: "Movimentação de carga projeto com caminhão da ASAP Transportes e guindaste",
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
