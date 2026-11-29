export type EditorialEntry = { type: string; text?: string; items?: string[] };
export interface ServiceContent { id: string; path: string; suggestedPath: string; title: string; description: string; name: string; terminal: boolean; blocks: EditorialEntry[][]; }

export const serviceContent: ServiceContent[] = [
  {
    "id": "transporte-rodoviario",
    "path": "/servicos/transporte-rodoviario",
    "suggestedPath": "/servicos/transporte-rodoviario",
    "title": "Transporte rodoviário de cargas em Santos | ASAP Transportes",
    "description": "Conheça as soluções de transporte rodoviário da ASAP em Santos para operações empresariais, portuárias e industriais em todo o Brasil.",
    "name": "Transporte Rodoviário de Cargas",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte Rodoviário de Cargas"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de transporte rodoviário de cargas para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Transporte rodoviário para empresas: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O transporte como parte da estratégia logística"
        },
        {
          "type": "p",
          "text": "Uma entrega depende da coordenação entre estoque, documentação, disponibilidade da mercadoria, coleta e recebimento."
        },
        {
          "type": "h2",
          "text": "Modalidades para diferentes perfis de operação"
        },
        {
          "type": "p",
          "text": "Contêineres, caixas paletizadas e equipamentos industriais exigem soluções diferentes. A ASAP oferece transporte de contêineres, cargas soltas, veículos dedicados, cargas projeto, DTA e químicos classificados."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Conexão entre Santos e os destinos nacionais"
        },
        {
          "type": "p",
          "text": "A proximidade com o Porto de Santos favorece o planejamento de retiradas, devoluções e agendamentos. Anchieta-Imigrantes e Rodoanel conectam a Baixada Santista a outros mercados."
        },
        {
          "type": "h2",
          "text": "Importação, exportação e abastecimento industrial"
        },
        {
          "type": "p",
          "text": "Na importação, o transporte conecta o recinto de chegada ao armazém ou à fábrica; na exportação, leva a carga ao ponto de embarque."
        },
        {
          "type": "h2",
          "text": "Programação de coleta e entrega"
        },
        {
          "type": "p",
          "text": "A programação deve considerar mercadoria pronta, janela disponível, acesso do veículo e recursos de descarga."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Documentação e responsabilidades"
        },
        {
          "type": "p",
          "text": "Documentos fiscais, dados das partes e autorizações devem ser compatíveis com o serviço. CT-e e MDF-e são exigidos quando aplicáveis."
        },
        {
          "type": "h2",
          "text": "Custo logístico além do frete"
        },
        {
          "type": "p",
          "text": "O custo total pode incluir espera, pedágios, movimentações adicionais, devoluções e horários específicos."
        },
        {
          "type": "h2",
          "text": "Integração com serviços de terminal"
        },
        {
          "type": "p",
          "text": "Estufagem, desova, armazenagem e preparação de volumes podem complementar o transporte rodoviário."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: uma indústria recebe insumos de outro estado. A disponibilidade da mercadoria e a janela da fábrica orientam a escolha da modalidade rodoviária e da capacidade adequada."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Origem e destino completos.",
            "Descrição da mercadoria.",
            "Peso e dimensões.",
            "Quantidade e embalagem.",
            "Datas e frequência.",
            "Restrições de acesso."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte rodoviário de cargas"
        },
        {
          "type": "h3",
          "text": "Qual a diferença entre transporte rodoviário e transporte de contêiner?"
        },
        {
          "type": "p",
          "text": "O transporte rodoviário é o modal; o transporte de contêiner é uma das formas de acondicionar e movimentar mercadorias nesse modal."
        },
        {
          "type": "h3",
          "text": "A ASAP atende pessoas físicas e pequenas encomendas?"
        },
        {
          "type": "p",
          "text": "O foco comercial é o transporte de cargas empresariais. Não se trata de um serviço de entrega de encomendas de varejo ou de correspondências."
        },
        {
          "type": "h3",
          "text": "É possível contratar transporte entre estados?"
        },
        {
          "type": "p",
          "text": "A atuação informada pela ASAP é nacional. A viabilidade de um trecho depende dos pontos de coleta e entrega, do tipo de carga, das restrições e da programação disponível."
        },
        {
          "type": "h3",
          "text": "Como escolher o veículo adequado?"
        },
        {
          "type": "p",
          "text": "A escolha deve considerar peso, dimensões, embalagem, acesso aos endereços e exigências de proteção e movimentação."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte de Contêineres (FCL)",
            "Transporte de Cargas Soltas",
            "Transporte com Veículo Dedicado",
            "Transporte de Cargas Projeto e Excedentes",
            "Transporte em DTA – Trânsito Aduaneiro",
            "Transporte de Produtos Químicos Classificados",
            "Estufagem e Desova de Contêineres"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte rodoviário de cargas"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "container-fcl",
    "path": "/servicos/container-fcl",
    "suggestedPath": "/servicos/transporte-de-container-fcl",
    "title": "Transporte de contêineres FCL em Santos | ASAP Transportes",
    "description": "Transporte rodoviário de contêineres FCL para importação e exportação. Conheça a ASAP e solicite uma cotação para sua operação.",
    "name": "Transporte de Contêineres (FCL)",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte de Contêineres (FCL)"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de transporte de contêineres FCL para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Transporte FCL para importação e exportação: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O que caracteriza uma operação FCL"
        },
        {
          "type": "p",
          "text": "FCL significa Full Container Load: uma unidade reservada para um embarque, sem compartilhar espaço com outros embarcadores. O contêiner não precisa estar totalmente cheio."
        },
        {
          "type": "h2",
          "text": "Retirada de contêineres de importação"
        },
        {
          "type": "p",
          "text": "A retirada exige liberação documental, agendamento, identificação da unidade e autorização de saída, além da disponibilidade física."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Coleta para exportação e entrega no terminal"
        },
        {
          "type": "p",
          "text": "A exportação pode envolver retirada do vazio, carregamento e entrega da unidade cheia no terminal."
        },
        {
          "type": "h2",
          "text": "Contêiner de 20 e 40 pés e equipamentos especiais"
        },
        {
          "type": "p",
          "text": "Contêineres de 20 e 40 pés são comuns, mas a viabilidade depende também de peso bruto, distribuição de massa, altura e tipo de unidade."
        },
        {
          "type": "h2",
          "text": "Lacre, identificação e integridade da unidade"
        },
        {
          "type": "p",
          "text": "O número do contêiner e o lacre vinculam a unidade aos documentos. Divergências devem ser tratadas antes da continuidade, conforme as responsabilidades acordadas."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Devolução do vazio e controle de prazos"
        },
        {
          "type": "p",
          "text": "Após a desova, o vazio retorna ao local indicado pelo responsável. Depósito, condição da unidade e prazo de utilização precisam ser considerados."
        },
        {
          "type": "h2",
          "text": "Acessos e condições para posicionamento"
        },
        {
          "type": "p",
          "text": "O destino deve permitir entrada, manobra e permanência do conjunto. Altura, piso, raios de giro e horários podem limitar o acesso."
        },
        {
          "type": "h2",
          "text": "Quando combinar transporte FCL com serviços de terminal"
        },
        {
          "type": "p",
          "text": "Quando o acesso não comporta o contêiner, a desova em local apropriado e o transporte posterior de cargas soltas podem ser alternativas."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: um importador leva um contêiner de 40 pés à fábrica."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Terminal de retirada.",
            "Número ou tipo de contêiner.",
            "Peso bruto.",
            "Situação documental.",
            "Endereço de entrega.",
            "Prazo e local de devolução."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte de contêineres FCL"
        },
        {
          "type": "h3",
          "text": "FCL significa que o contêiner precisa estar totalmente cheio?"
        },
        {
          "type": "p",
          "text": "Não. A sigla descreve a modalidade de embarque e não uma obrigação de ocupar todo o espaço."
        },
        {
          "type": "h3",
          "text": "Qual a diferença entre FCL e LCL?"
        },
        {
          "type": "p",
          "text": "FCL utiliza uma unidade reservada para o embarque, enquanto LCL envolve consolidação de cargas de diferentes embarques."
        },
        {
          "type": "h3",
          "text": "Quem informa onde devolver o contêiner vazio?"
        },
        {
          "type": "p",
          "text": "O local e as condições de devolução são definidos pelos responsáveis pelo equipamento e pela operação contratada."
        },
        {
          "type": "h3",
          "text": "É possível retirar um contêiner antes do desembaraço?"
        },
        {
          "type": "p",
          "text": "Somente quando houver regime ou autorização aduaneira aplicável e condições operacionais atendidas."
        },
        {
          "type": "h3",
          "text": "A desova está incluída no frete FCL?"
        },
        {
          "type": "p",
          "text": "Não necessariamente. A movimentação e retirada dos volumes da unidade constituem um serviço distinto e precisam estar previstas na proposta."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte Rodoviário de Cargas",
            "Transporte em DTA – Trânsito Aduaneiro",
            "Estufagem e Desova de Contêineres",
            "Armazenagem de Contêineres Cheios e Vazios"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte de contêineres FCL"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "cargas-soltas",
    "path": "/servicos/cargas-soltas",
    "suggestedPath": "/servicos/transporte-de-cargas-soltas",
    "title": "Transporte de cargas soltas e LCL em Santos | ASAP Transportes",
    "description": "Soluções rodoviárias para caixas, paletes e volumes empresariais, incluindo mercadorias desconsolidadas de importação. Solicite sua cotação.",
    "name": "Transporte de Cargas Soltas",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte de Cargas Soltas"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de transporte de cargas soltas para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Cargas soltas para operações empresariais: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O que são cargas soltas no transporte rodoviário"
        },
        {
          "type": "p",
          "text": "Cargas soltas são mercadorias fora de uma unidade intermodal fechada: caixas, paletes, engradados e volumes individuais. Diferem da carga a granel, geralmente sem embalagem unitária."
        },
        {
          "type": "h2",
          "text": "O vínculo entre carga solta e importação LCL"
        },
        {
          "type": "p",
          "text": "LCL, Less than Container Load, é o compartilhamento de um contêiner entre embarques marítimos. Após desconsolidação e liberações, os volumes podem seguir como carga solta por rodovia."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Caixas, paletes e engradados"
        },
        {
          "type": "p",
          "text": "Caixas, paletes e engradados variam em resistência, dimensões e sensibilidade. Avalie a embalagem e a possibilidade de movimentação mecânica."
        },
        {
          "type": "h2",
          "text": "Dimensionamento e ocupação do veículo"
        },
        {
          "type": "p",
          "text": "Peso total não define sozinho o espaço necessário. Comprimento, largura, altura, empilhamento e distribuição orientam a escolha do veículo."
        },
        {
          "type": "h2",
          "text": "Retirada de mercadorias em recintos e armazéns"
        },
        {
          "type": "p",
          "text": "A coleta pode exigir liberação fiscal ou aduaneira, separação do lote e agendamento. Identifique a mercadoria e o responsável pela entrega, informando exigências de acesso e recursos disponíveis para evitar deslocamentos improdutivos."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Entrega em fábricas e centros de distribuição"
        },
        {
          "type": "p",
          "text": "O recebimento envolve conferência de quantidade e condição aparente. Doca, equipamentos de descarga e horários influenciam a programação."
        },
        {
          "type": "h2",
          "text": "Veículo dedicado ou compartilhamento de capacidade"
        },
        {
          "type": "p",
          "text": "Carga solta descreve a apresentação dos volumes; veículo dedicado, a contratação de capacidade exclusiva. Caixas ou paletes podem justificar dedicação mesmo com ocupação parcial."
        },
        {
          "type": "h2",
          "text": "Preparação de volumes e integração com paletização"
        },
        {
          "type": "p",
          "text": "A paletização facilita a movimentação de embalagens compatíveis, mas há restrições de agrupamento e empilhamento."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: um distribuidor retira caixas desconsolidadas de um recinto."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Quantidade de caixas ou paletes.",
            "Dimensões individuais.",
            "Peso.",
            "Possibilidade de empilhamento.",
            "Endereço de coleta.",
            "Destino e janela."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte de cargas soltas"
        },
        {
          "type": "h3",
          "text": "Carga solta é a mesma coisa que carga fracionada?"
        },
        {
          "type": "p",
          "text": "Não necessariamente. Carga solta descreve o acondicionamento; fracionada costuma descrever o compartilhamento de capacidade entre remessas."
        },
        {
          "type": "h3",
          "text": "A ASAP transporta encomendas de e-commerce?"
        },
        {
          "type": "p",
          "text": "O foco é a movimentação de mercadorias empresariais e operações logísticas B2B, não a distribuição de pequenas encomendas de varejo."
        },
        {
          "type": "h3",
          "text": "Posso enviar caixas sem palete?"
        },
        {
          "type": "p",
          "text": "A possibilidade depende da resistência das embalagens, das dimensões, dos meios de movimentação e do veículo."
        },
        {
          "type": "h3",
          "text": "Como calcular o espaço para os volumes?"
        },
        {
          "type": "p",
          "text": "Informe as medidas externas de cada tipo de volume, quantidade, peso e restrições de empilhamento."
        },
        {
          "type": "h3",
          "text": "A carga precisa estar liberada antes da retirada?"
        },
        {
          "type": "p",
          "text": "Em uma coleta convencional, as liberações exigidas devem estar concluídas."
        },
        {
          "type": "h3",
          "text": "É possível entregar diretamente ao cliente da minha empresa?"
        },
        {
          "type": "p",
          "text": "A entrega em endereço indicado pode ser avaliada conforme a documentação, o itinerário, as condições de acesso e a programação contratada."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte Rodoviário de Cargas",
            "Transporte de Contêineres (FCL)",
            "Transporte com Veículo Dedicado",
            "Estufagem e Desova de Contêineres",
            "Peação e Paletização de Cargas"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte de cargas soltas"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "veiculo-dedicado",
    "path": "/servicos/veiculo-dedicado",
    "suggestedPath": "/servicos/transporte-veiculo-dedicado",
    "title": "Transporte com veículo dedicado para empresas | ASAP Transportes",
    "description": "Conheça o transporte com veículo dedicado da ASAP para cargas empresariais que exigem planejamento específico de coleta, rota e entrega.",
    "name": "Transporte com Veículo Dedicado",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte com Veículo Dedicado"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece veículo dedicado para empresas, com planejamento conforme a carga e a operação. Avaliamos as condições de coleta, rota e entrega."
        },
        {
          "type": "p",
          "text": "Consulte as condições de veículo dedicado e solicite uma proposta."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O que significa contratar um veículo dedicado"
        },
        {
          "type": "p",
          "text": "Veículo dedicado reserva capacidade conforme o contrato, mesmo sem ocupação total. O escopo deve ser definido na proposta comercial."
        },
        {
          "type": "h2",
          "text": "Diferença em relação ao transporte compartilhado"
        },
        {
          "type": "p",
          "text": "No transporte compartilhado, outras remessas influenciam a programação. A dedicação reserva capacidade para sua operação, mas não elimina paradas nem garante prazo menor."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Abastecimento de linhas de produção"
        },
        {
          "type": "p",
          "text": "A dedicação atende fábricas com janelas específicas para receber componentes."
        },
        {
          "type": "h2",
          "text": "Entrega direta a clientes empresariais"
        },
        {
          "type": "p",
          "text": "Distribuidores e importadores podem entregar nos locais indicados pelos clientes, conforme a documentação e o acordo comercial."
        },
        {
          "type": "h2",
          "text": "Escolha do veículo pela necessidade real"
        },
        {
          "type": "p",
          "text": "Dimensões, peso, embalagem, acesso e proteção definem o veículo, não necessariamente o maior."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Janelas de atendimento e mudanças de programação"
        },
        {
          "type": "p",
          "text": "A reserva coordena recursos. Atrasos ou mudanças na janela podem exigir ajustes."
        },
        {
          "type": "h2",
          "text": "Quando a dedicação pode compensar financeiramente"
        },
        {
          "type": "p",
          "text": "O custo pode superar o compartilhado. Compare espera, transbordos, disponibilidade e impactos de entregas fora da programação."
        },
        {
          "type": "h2",
          "text": "Contratação pontual e fluxos recorrentes"
        },
        {
          "type": "p",
          "text": "Viagens podem ser pontuais ou recorrentes. Frequência, sazonalidade e rotas orientam a proposta."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: indústria entrega componentes na janela definida pelo cliente."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados para avaliação."
        },
        {
          "type": "list",
          "items": [
            "Tipo de mercadoria.",
            "Peso e dimensões.",
            "Endereços e sequência de paradas.",
            "Janela de recebimento.",
            "Frequência.",
            "Requisitos de dedicação."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte com veículo dedicado"
        },
        {
          "type": "h3",
          "text": "O veículo dedicado precisa estar cheio?"
        },
        {
          "type": "p",
          "text": "Não. A reserva pode ter ocupação parcial, conforme a necessidade e a proposta comercial."
        },
        {
          "type": "h3",
          "text": "Veículo dedicado é sinônimo de entrega expressa?"
        },
        {
          "type": "p",
          "text": "Não. Exclusividade de capacidade não significa urgência."
        },
        {
          "type": "h3",
          "text": "Posso contratar uma viagem com mais de um destino?"
        },
        {
          "type": "p",
          "text": "Sim, mediante avaliação dos endereços, sequência, documentação e tempos de parada."
        },
        {
          "type": "h3",
          "text": "É possível programar viagens semanais?"
        },
        {
          "type": "p",
          "text": "Informe ao comercial a frequência e a previsão de volumes."
        },
        {
          "type": "h3",
          "text": "Posso transportar qualquer mercadoria em veículo dedicado?"
        },
        {
          "type": "p",
          "text": "Não. Permanecem restrições de peso, dimensões, compatibilidade, documentação e exigências legais."
        },
        {
          "type": "h3",
          "text": "Como solicitar orçamento para dedicação?"
        },
        {
          "type": "p",
          "text": "Informe mercadoria, coleta, entrega, janela, frequência e requisitos de manuseio e acesso."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções para sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte Rodoviário de Cargas",
            "Transporte de Contêineres (FCL)",
            "Transporte de Cargas Soltas",
            "Transporte de Cargas Projeto e Excedentes",
            "Transporte de Produtos Químicos Classificados"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte com veículo dedicado"
        },
        {
          "type": "p",
          "text": "Apresente sua operação e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "cargas-projeto",
    "path": "/servicos/cargas-projeto",
    "suggestedPath": "/servicos/transporte-cargas-projeto",
    "title": "Transporte de cargas projeto e excedentes | ASAP Transportes",
    "description": "Planejamento de transporte rodoviário para equipamentos industriais, cargas projeto e volumes excedentes. Consulte a viabilidade com a ASAP.",
    "name": "Transporte de Cargas Projeto e Excedentes",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte de Cargas Projeto e Excedentes"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de transporte de cargas projeto para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Planejamento para cargas de projeto: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O que caracteriza uma carga projeto"
        },
        {
          "type": "p",
          "text": "Cargas projeto exigem planejamento específico por peso, dimensões, geometria, fragilidade ou movimentação. Incluem máquinas, estruturas e componentes industriais."
        },
        {
          "type": "h2",
          "text": "Informações técnicas do equipamento"
        },
        {
          "type": "p",
          "text": "Desenhos, peso confirmado, dimensões e centro de gravidade orientam a avaliação técnica. O fabricante ou responsável deve indicar pontos de apoio, movimentação e fixação."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Viabilidade do trajeto"
        },
        {
          "type": "p",
          "text": "O estudo do trajeto considera pontes, viadutos, curvas, acessos, redes aéreas e limitações locais."
        },
        {
          "type": "h2",
          "text": "Autorização Especial de Trânsito"
        },
        {
          "type": "p",
          "text": "Excessos de peso ou dimensão podem exigir Autorização Especial de Trânsito da autoridade responsável pela via. O DNIT regulamenta cargas indivisíveis excedentes em rodovias federais."
        },
        {
          "type": "h2",
          "text": "Coordenação das interfaces de carga e descarga"
        },
        {
          "type": "p",
          "text": "A movimentação pode exigir guindastes ou outros recursos de terceiros. Capacidade do local, disponibilidade e sequência das atividades devem ser compatíveis."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Projetos de importação e implantação industrial"
        },
        {
          "type": "p",
          "text": "O transporte de máquinas importadas pode integrar a implantação ou modernização industrial. A sequência de chegada interfere na montagem."
        },
        {
          "type": "h2",
          "text": "Risco, contingência e comunicação"
        },
        {
          "type": "p",
          "text": "Clima, autorizações, intervenções externas e equipamentos podem afetar o cronograma. O planejamento deve prever dependências e alternativas, sem prometer circulação inadequada."
        },
        {
          "type": "h2",
          "text": "Orçamento por escopo técnico"
        },
        {
          "type": "p",
          "text": "O orçamento considera conjunto transportador, percurso, autorizações, apoio e movimentação, não apenas quilometragem."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: uma empresa importa uma máquina para ampliar a produção."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Desenhos e fotos técnicas.",
            "Peso confirmado.",
            "Dimensões na configuração de transporte.",
            "Origem e destino.",
            "Cronograma.",
            "Requisitos de movimentação."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte de cargas projeto"
        },
        {
          "type": "h3",
          "text": "Toda carga projeto precisa de AET?"
        },
        {
          "type": "p",
          "text": "Não. A necessidade depende da configuração, dos limites aplicáveis e das vias utilizadas."
        },
        {
          "type": "h3",
          "text": "Uma carga pesada é automaticamente indivisível?"
        },
        {
          "type": "p",
          "text": "Não. A indivisibilidade depende das características do objeto e do enquadramento aplicável."
        },
        {
          "type": "h3",
          "text": "É possível cotar apenas com uma foto da máquina?"
        },
        {
          "type": "p",
          "text": "A foto ajuda a compreender a geometria, mas não substitui peso, dimensões, desenhos e informações técnicas necessários para avaliar a viabilidade."
        },
        {
          "type": "h3",
          "text": "Quem contrata os guindastes?"
        },
        {
          "type": "p",
          "text": "Depende do escopo pactuado. Os recursos de içamento e seus responsáveis devem ser definidos antes da execução, sem presumir que estejam incluídos no frete."
        },
        {
          "type": "h3",
          "text": "Existe prazo padrão para liberar uma carga excedente?"
        },
        {
          "type": "p",
          "text": "Não há prazo universal. Autorizações, avaliações técnicas e condições do itinerário variam."
        },
        {
          "type": "h3",
          "text": "A ASAP aceita qualquer dimensão de equipamento?"
        },
        {
          "type": "p",
          "text": "A disponibilidade e a viabilidade precisam ser confirmadas caso a caso."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte Rodoviário de Cargas",
            "Transporte com Veículo Dedicado",
            "Peação e Paletização de Cargas"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte de cargas projeto"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "dta",
    "path": "/servicos/dta",
    "suggestedPath": "/servicos/transporte-dta",
    "title": "Transporte DTA e trânsito aduaneiro em Santos | ASAP Transportes",
    "description": "Conheça o transporte rodoviário em regime de trânsito aduaneiro com a ASAP, para operações autorizadas entre recintos. Solicite avaliação.",
    "name": "Transporte em DTA – Trânsito Aduaneiro",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte em DTA – Trânsito Aduaneiro"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de transporte DTA para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Transporte sob controle aduaneiro: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O que é trânsito aduaneiro"
        },
        {
          "type": "p",
          "text": "O trânsito aduaneiro permite deslocar mercadorias sob controle aduaneiro nas condições legais. A DTA é uma declaração desse regime, especialmente para cargas do exterior amparadas por documento internacional pertinente."
        },
        {
          "type": "h2",
          "text": "Por que transferir uma carga sob controle aduaneiro"
        },
        {
          "type": "p",
          "text": "Quando permitido, o desembaraço pode ocorrer em recinto diferente do local de chegada. A transferência apoia a distribuição e a coordenação logística, mas depende de avaliação da viabilidade aduaneira, operacional e econômica da importação."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Diferença entre DTA e frete após desembaraço"
        },
        {
          "type": "p",
          "text": "No frete convencional, a carga já possui as liberações exigidas para retirada. Em trânsito aduaneiro, permanece sob controle da autoridade durante o percurso autorizado."
        },
        {
          "type": "h2",
          "text": "Recintos de origem e destino"
        },
        {
          "type": "p",
          "text": "Origem e destino devem atender às autorizações do regime. Um endereço comercial comum não basta para receber DTA."
        },
        {
          "type": "h2",
          "text": "Coordenação entre transportador e intervenientes"
        },
        {
          "type": "p",
          "text": "Importador, representante aduaneiro, depositários e transportador têm funções distintas. Registro, documentação, partida e recebimento seguem o enquadramento da operação."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Identificação da carga e condições de controle"
        },
        {
          "type": "p",
          "text": "Documentos, lacres e registros devem identificar a carga e a unidade conforme o trânsito autorizado."
        },
        {
          "type": "h2",
          "text": "Prazo de trânsito e conclusão da operação"
        },
        {
          "type": "p",
          "text": "O percurso deve respeitar os parâmetros e as condições autorizados. Chegada física não equivale à conclusão administrativa do trânsito: recepção e registros precisam ser coordenados com o recinto e os responsáveis pela operação."
        },
        {
          "type": "h2",
          "text": "Avaliação econômica da DTA"
        },
        {
          "type": "p",
          "text": "Compare frete, movimentação, armazenagem e processamento ao decidir entre desembaraço na chegada e transferência. A DTA não garante economia tributária ou prazo menor."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: um importador transfere carga entre recintos autorizados. Enquadramento aduaneiro, identificação dos recintos e autorização de trânsito orientam a coordenação rodoviária com os responsáveis pelo regime."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Recinto de origem.",
            "Recinto de destino.",
            "Identificação da mercadoria.",
            "Documento de transporte internacional.",
            "Unidade de carga.",
            "Contato do responsável aduaneiro."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte DTA"
        },
        {
          "type": "h3",
          "text": "DTA é um tipo de desembaraço aduaneiro?"
        },
        {
          "type": "p",
          "text": "Não. A declaração integra o regime de trânsito, que permite movimentar a carga sob controle aduaneiro."
        },
        {
          "type": "h3",
          "text": "Qualquer armazém pode receber uma DTA?"
        },
        {
          "type": "p",
          "text": "Não. O destino precisa atender às condições e autorizações pertinentes ao regime."
        },
        {
          "type": "h3",
          "text": "DTA elimina o pagamento dos tributos de importação?"
        },
        {
          "type": "p",
          "text": "Não. O regime não representa isenção definitiva dos tributos."
        },
        {
          "type": "h3",
          "text": "O transporte pode começar assim que a declaração for registrada?"
        },
        {
          "type": "p",
          "text": "O registro isolado não autoriza necessariamente a partida."
        },
        {
          "type": "h3",
          "text": "É possível transportar carga solta em trânsito aduaneiro?"
        },
        {
          "type": "p",
          "text": "A possibilidade depende do enquadramento, da forma de apresentação da carga e das condições de controle autorizadas."
        },
        {
          "type": "h3",
          "text": "Que dados preciso apresentar para cotar DTA?"
        },
        {
          "type": "p",
          "text": "Informe recinto de origem e destino, identificação e características da mercadoria, unidade de carga quando houver, previsão de disponibilidade e contato do responsável aduaneiro."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte Rodoviário de Cargas",
            "Transporte de Contêineres (FCL)",
            "Transporte de Cargas Soltas",
            "Armazenagem de Contêineres Cheios e Vazios"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte DTA"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "quimicos-classificados",
    "path": "/servicos/quimicos-classificados",
    "suggestedPath": "/servicos/transporte-produtos-quimicos-classificados",
    "title": "Transporte de produtos químicos classificados | ASAP Transportes",
    "description": "Conheça o transporte de cargas químicas classificadas da ASAP, com avaliação do produto, documentação e requisitos da operação.",
    "name": "Transporte de Produtos Químicos Classificados",
    "terminal": false,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Transporte de Produtos Químicos Classificados"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de transporte de produtos químicos classificados para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Transporte de químicos com análise prévia: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Produtos químicos e classificação para transporte"
        },
        {
          "type": "p",
          "text": "Nem todo químico é perigoso para transporte, e produtos perigosos não se restringem a insumos industriais. A classificação segue critérios regulamentares e dados técnicos do expedidor."
        },
        {
          "type": "h2",
          "text": "Identificação do produto e análise prévia"
        },
        {
          "type": "p",
          "text": "Número ONU, classe ou subclasse de risco e grupo de embalagem caracterizam o produto, quando aplicáveis. A ficha de segurança apoia a análise, mas não substitui documentos exigidos."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Regulamentação do transporte rodoviário"
        },
        {
          "type": "p",
          "text": "A ANTT regulamenta o transporte rodoviário de produtos perigosos em vias públicas. A Resolução 5.998/2022 e suas alterações são referências."
        },
        {
          "type": "h2",
          "text": "Embalagens, volumes e compatibilidade"
        },
        {
          "type": "p",
          "text": "Tambores, recipientes intermediários e embalagens menores têm requisitos conforme o conteúdo. Responsáveis técnicos devem avaliar compatibilidade entre produtos e materiais."
        },
        {
          "type": "h2",
          "text": "Veículos, documentação e requisitos de atendimento"
        },
        {
          "type": "p",
          "text": "Equipamento, sinalização, documentos, profissionais e recursos devem atender ao enquadramento legal da carga."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Interfaces com portos, terminais e indústrias"
        },
        {
          "type": "p",
          "text": "Cargas químicas de importação ou exportação podem ter requisitos próprios de acesso, permanência e movimentação em terminais."
        },
        {
          "type": "h2",
          "text": "Prevenção e responsabilidades"
        },
        {
          "type": "p",
          "text": "O planejamento identifica incompatibilidades, falhas documentais e limites do serviço. Ocorrências devem seguir procedimentos oficiais, com acionamento dos responsáveis competentes."
        },
        {
          "type": "h2",
          "text": "Cotação técnica e limites de atendimento"
        },
        {
          "type": "p",
          "text": "A viabilidade depende de dados suficientes sobre classificação e volumes. Exigências especiais podem demandar condições adicionais ou exceder o escopo disponível."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: uma empresa envia insumos químicos embalados a uma indústria."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Nome técnico do produto.",
            "Classificação e número ONU quando aplicáveis.",
            "Quantidade.",
            "Embalagens.",
            "Documentação de segurança.",
            "Origem e destino."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre transporte de produtos químicos classificados"
        },
        {
          "type": "h3",
          "text": "Todo produto químico é uma carga perigosa?"
        },
        {
          "type": "p",
          "text": "Não. O enquadramento depende dos critérios regulamentares de classificação para transporte, e não apenas da composição ou denominação comercial."
        },
        {
          "type": "h3",
          "text": "O que é o número ONU?"
        },
        {
          "type": "p",
          "text": "É um identificador atribuído a determinadas substâncias ou artigos perigosos para fins de transporte."
        },
        {
          "type": "h3",
          "text": "A ficha de segurança é suficiente para transportar?"
        },
        {
          "type": "p",
          "text": "Não necessariamente. Ela auxilia na caracterização do produto, mas os documentos e demais requisitos de transporte devem ser atendidos separadamente."
        },
        {
          "type": "h3",
          "text": "Produtos de classes diferentes podem viajar juntos?"
        },
        {
          "type": "p",
          "text": "A possibilidade depende das regras de compatibilidade e das condições aplicáveis."
        },
        {
          "type": "h3",
          "text": "A ASAP transporta produtos químicos a granel?"
        },
        {
          "type": "p",
          "text": "O atendimento a granel e a disponibilidade de equipamentos específicos precisam ser confirmados."
        },
        {
          "type": "h3",
          "text": "Como cotar um transporte de químicos classificados?"
        },
        {
          "type": "p",
          "text": "Envie a identificação técnica do produto, classificação, quantidade, embalagens, origem, destino e requisitos do expedidor."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte Rodoviário de Cargas",
            "Transporte de Contêineres (FCL)",
            "Transporte de Cargas Soltas",
            "Transporte com Veículo Dedicado"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de transporte de produtos químicos classificados"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "estufagem-desova-container",
    "path": "/servicos/estufagem-desova-container",
    "suggestedPath": "/servicos/estufagem-desova-container",
    "title": "Estufagem e desova de contêineres em Santos | ASAP Transportes",
    "description": "Serviços de terminal para carregamento e descarregamento de contêineres, integrados ao planejamento rodoviário. Consulte a ASAP.",
    "name": "Estufagem e Desova de Contêineres",
    "terminal": true,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Estufagem e Desova de Contêineres"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de estufagem e desova de contêineres para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Estufagem e desova para operações de comércio exterior: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "O que significa estufar e desovar um contêiner"
        },
        {
          "type": "p",
          "text": "Estufagem acomoda mercadorias no contêiner; desova retira os volumes. São etapas distintas, ambas dependentes das embalagens, da condição da unidade e dos recursos de movimentação disponíveis para executar a operação com segurança."
        },
        {
          "type": "h2",
          "text": "Estufagem para operações de exportação"
        },
        {
          "type": "p",
          "text": "Na exportação, o carregamento considera volumes, capacidade da unidade e condições de embarque."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Desova de contêineres de importação"
        },
        {
          "type": "p",
          "text": "Após as liberações, os volumes seguem para armazéns, indústrias ou outros destinos autorizados."
        },
        {
          "type": "h2",
          "text": "Conferência de volumes e condição aparente"
        },
        {
          "type": "p",
          "text": "Lotes, marcas e quantidades são conferidos conforme o escopo acordado. A inspeção visual das embalagens não equivale à avaliação técnica do conteúdo."
        },
        {
          "type": "h2",
          "text": "Planejamento de espaço e movimentação"
        },
        {
          "type": "p",
          "text": "Peso, dimensões, geometria e empilhamento orientam a ocupação do contêiner. Acesso e equipamentos devem ser compatíveis com os volumes."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Proteção e acondicionamento da mercadoria"
        },
        {
          "type": "p",
          "text": "O acondicionamento considera instruções do fabricante e condições de transporte. Embalagens inadequadas e volumes incompatíveis podem comprometer a remessa."
        },
        {
          "type": "h2",
          "text": "Integração com transporte e devolução de unidade"
        },
        {
          "type": "p",
          "text": "Estufagem deve acompanhar a entrega da unidade cheia; desova, o destino da mercadoria e a devolução do vazio. Janelas incompatíveis geram espera ou armazenagem."
        },
        {
          "type": "h2",
          "text": "Definição do escopo do serviço"
        },
        {
          "type": "p",
          "text": "A proposta considera volumes, contêiner e condições de movimentação. Separação por lote, paletização, materiais e conferências detalhadas não estão automaticamente incluídos."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: um importador não consegue receber o contêiner cheio."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Tipo de unidade.",
            "Quantidade de volumes.",
            "Peso e dimensões.",
            "Liberação da carga.",
            "Recursos especiais.",
            "Destino da mercadoria e do vazio."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre estufagem e desova de contêineres"
        },
        {
          "type": "h3",
          "text": "Estufagem é o mesmo que peação?"
        },
        {
          "type": "p",
          "text": "Não. Estufagem é a colocação da mercadoria dentro do contêiner; peação corresponde à contenção da carga."
        },
        {
          "type": "h3",
          "text": "Desova significa desembaraço da importação?"
        },
        {
          "type": "p",
          "text": "Não. A desova é uma movimentação física. O desembaraço é um procedimento aduaneiro, e as condições de liberação devem ser respeitadas."
        },
        {
          "type": "h3",
          "text": "Posso desovar e enviar os volumes para vários destinos?"
        },
        {
          "type": "p",
          "text": "A distribuição pode ser avaliada com base nos lotes, documentação, rotas e condições comerciais."
        },
        {
          "type": "h3",
          "text": "A desova inclui paletização das caixas?"
        },
        {
          "type": "p",
          "text": "Somente quando essa atividade estiver prevista na contratação."
        },
        {
          "type": "h3",
          "text": "Quanto tempo dura uma estufagem?"
        },
        {
          "type": "p",
          "text": "Depende da quantidade e natureza dos volumes, recursos de movimentação, condições da unidade e escopo contratado."
        },
        {
          "type": "h3",
          "text": "O que informar ao solicitar o serviço?"
        },
        {
          "type": "p",
          "text": "Informe tamanho e tipo de contêiner, descrição da mercadoria, peso, dimensões, quantidade de volumes, situação de liberação e destino posterior da carga ou unidade."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte de Contêineres (FCL)",
            "Transporte de Cargas Soltas",
            "Armazenagem de Contêineres Cheios e Vazios",
            "Peação e Paletização de Cargas"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de estufagem e desova de contêineres"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "armazenagem-container-cheio-vazio",
    "path": "/servicos/armazenagem-container-cheio-vazio",
    "suggestedPath": "/servicos/armazenagem-container-cheio-vazio",
    "title": "Armazenagem de contêineres cheios e vazios | ASAP Transportes",
    "description": "Conheça a armazenagem de contêineres cheios e vazios para apoiar a programação logística. Consulte condições e disponibilidade com a ASAP.",
    "name": "Armazenagem de Contêineres Cheios e Vazios",
    "terminal": true,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Armazenagem de Contêineres Cheios e Vazios"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de armazenagem de contêineres para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Armazenagem para sincronizar etapas logísticas: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "A função da armazenagem de unidades de carga"
        },
        {
          "type": "p",
          "text": "A armazenagem mantém contêineres em local adequado entre etapas como retirada, desova, embarque e devolução."
        },
        {
          "type": "h2",
          "text": "Diferença entre contêiner cheio e vazio"
        },
        {
          "type": "p",
          "text": "Contêineres cheios exigem atenção ao conteúdo, peso, segurança e ambiente. Os vazios continuam sujeitos a identificação e condições de entrega."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Programação de importação após a retirada"
        },
        {
          "type": "p",
          "text": "A armazenagem temporária pode sincronizar a chegada da carga com espaço na fábrica ou janela de desova, quando permitida."
        },
        {
          "type": "h2",
          "text": "Apoio a fluxos de exportação e devolução"
        },
        {
          "type": "p",
          "text": "Unidades vazias podem aguardar posicionamento; cheias, uma etapa posterior autorizada. Combine a programação com transporte marítimo e terminal de embarque."
        },
        {
          "type": "h2",
          "text": "Identificação, entrada e saída"
        },
        {
          "type": "p",
          "text": "Número, tipo, condição aparente e instruções de movimentação orientam a permanência. Entradas e saídas seguem os procedimentos do local e o contrato."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Prazos de permanência e custos associados"
        },
        {
          "type": "p",
          "text": "A diária de armazenagem, quando prevista, é distinta de cobranças pelo uso do contêiner, movimentação, transporte e terceiros."
        },
        {
          "type": "h2",
          "text": "Restrições de aceitação e condições especiais"
        },
        {
          "type": "p",
          "text": "Refrigerados, cargas perigosas, unidades danificadas e dimensões especiais exigem confirmação prévia de aceitação. Não presuma energia, autorizações, instalações ou equipamentos apropriados."
        },
        {
          "type": "h2",
          "text": "Armazenagem e integração com desova e transporte"
        },
        {
          "type": "p",
          "text": "A armazenagem pode sincronizar desova, transporte de cargas soltas e devolução do vazio."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: uma empresa aguarda espaço para receber um contêiner cheio."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Tipo e quantidade de unidades.",
            "Identificação.",
            "Condição cheia ou vazia.",
            "Peso e conteúdo.",
            "Previsão de permanência.",
            "Condições especiais."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre armazenagem de contêineres"
        },
        {
          "type": "h3",
          "text": "Armazenagem de contêiner é o mesmo que armazenagem de mercadoria?"
        },
        {
          "type": "p",
          "text": "Não. A primeira se refere à permanência da unidade; a segunda pode envolver recebimento e organização de volumes fora dela."
        },
        {
          "type": "h3",
          "text": "O pátio é alfandegado?"
        },
        {
          "type": "p",
          "text": "Não se deve presumir essa condição. A situação aduaneira da carga e a autorização do local precisam ser confirmadas antes de qualquer movimentação sob controle aduaneiro."
        },
        {
          "type": "h3",
          "text": "Armazenar evita demurrage ou detention?"
        },
        {
          "type": "p",
          "text": "Não automaticamente. As cobranças relacionadas ao uso do equipamento seguem condições próprias, independentemente da contratação de espaço em pátio."
        },
        {
          "type": "h3",
          "text": "A ASAP recebe contêiner refrigerado ou carga perigosa?"
        },
        {
          "type": "p",
          "text": "A aceitação dessas unidades depende dos requisitos da mercadoria, da infraestrutura disponível e das autorizações aplicáveis."
        },
        {
          "type": "h3",
          "text": "Existe permanência mínima ou máxima?"
        },
        {
          "type": "p",
          "text": "Os períodos, disponibilidade e condições comerciais devem ser informados pela equipe responsável."
        },
        {
          "type": "h3",
          "text": "Quais dados enviar para cotar armazenagem?"
        },
        {
          "type": "p",
          "text": "Informe número e tipo das unidades, quantidade, condição cheia ou vazia, peso, natureza da mercadoria, previsão de entrada e saída e movimentações pretendidas."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte de Contêineres (FCL)",
            "Transporte em DTA – Trânsito Aduaneiro",
            "Estufagem e Desova de Contêineres"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de armazenagem de contêineres"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  },
  {
    "id": "peacao-paletizacao-cargas",
    "path": "/servicos/peacao-paletizacao-cargas",
    "suggestedPath": "/servicos/peacao-paletizacao-cargas",
    "title": "Peação e paletização de cargas em Santos | ASAP Transportes",
    "description": "Preparação de mercadorias para transporte, com soluções de peação e paletização conforme o perfil dos volumes. Consulte a ASAP.",
    "name": "Peação e Paletização de Cargas",
    "terminal": true,
    "blocks": [
      [
        {
          "type": "h1",
          "text": "Peação e Paletização de Cargas"
        },
        {
          "type": "p",
          "text": "A ASAP Transportes oferece soluções de peação e paletização de cargas para empresas, com planejamento conforme a carga e a operação."
        },
        {
          "type": "p",
          "text": "Preparação de cargas para movimentação e transporte: consulte as condições de atendimento e solicite uma proposta à nossa equipe."
        },
        {
          "type": "cta",
          "text": "Solicitar cotação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Peação e paletização: duas atividades complementares"
        },
        {
          "type": "p",
          "text": "Peação contém a carga para limitar deslocamentos durante o transporte. Paletização organiza volumes sobre bases de movimentação."
        },
        {
          "type": "h2",
          "text": "Por que preparar a carga antes da viagem"
        },
        {
          "type": "p",
          "text": "Movimentação rodoviária e intermodal impõem esforços sobre embalagens e volumes. Preparação inadequada pode causar deslocamentos ou danos."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Paletes e organização dos volumes"
        },
        {
          "type": "p",
          "text": "Paletes devem suportar dimensões, peso e embalagens, sendo compatíveis com a movimentação. O agrupamento precisa preservar identificação e integridade."
        },
        {
          "type": "h2",
          "text": "Peação conforme o perfil da mercadoria"
        },
        {
          "type": "p",
          "text": "Equipamentos, engradados e embalagens têm geometrias e apoios distintos. A contenção segue esforços previstos e instruções técnicas."
        },
        {
          "type": "h2",
          "text": "Preparação para estufagem e transporte rodoviário"
        },
        {
          "type": "p",
          "text": "Paletização facilita a estufagem; peação pode integrar a preparação para transporte. O planejamento considera capacidade da unidade e desova posterior."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Identificação, separação e conferência"
        },
        {
          "type": "p",
          "text": "Paletes podem separar lotes e destinos conforme critérios prévios. Etiquetas devem vincular as unidades aos documentos e mercadorias."
        },
        {
          "type": "h2",
          "text": "Embalagens de madeira em operações internacionais"
        },
        {
          "type": "p",
          "text": "Madeira no comércio internacional pode exigir tratamento e marcação fitossanitários conforme legislação e destino. Confirme os requisitos com os responsáveis."
        },
        {
          "type": "h2",
          "text": "Como definir o escopo e os materiais"
        },
        {
          "type": "p",
          "text": "A proposta define volumes, dimensões, peso, serviço, materiais e destino. Especifique quem fornece paletes, contenção e recursos de movimentação."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Como esta solução pode apoiar sua empresa"
        },
        {
          "type": "h3",
          "text": "Exemplo de aplicação"
        },
        {
          "type": "p",
          "text": "Exemplo hipotético: um exportador agrupa caixas antes da estufagem. Medidas, limites de empilhamento e requisitos do destino orientam a escolha dos materiais e da preparação para transporte."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Informações para solicitar uma proposta"
        },
        {
          "type": "p",
          "text": "Envie os dados abaixo para avaliação da operação."
        },
        {
          "type": "list",
          "items": [
            "Descrição dos volumes.",
            "Peso e dimensões.",
            "Embalagem atual.",
            "Requisitos técnicos.",
            "Destino e modal.",
            "Materiais a fornecer."
          ]
        },
        {
          "type": "cta",
          "text": "Enviar dados da operação"
        }
      ],
      [
        {
          "type": "h2",
          "text": "Perguntas frequentes sobre peação e paletização de cargas"
        },
        {
          "type": "h3",
          "text": "Peação e amarração de carga são a mesma coisa?"
        },
        {
          "type": "p",
          "text": "Peação é um termo usado na logística para contenção ou fixação da carga."
        },
        {
          "type": "h3",
          "text": "Toda mercadoria deve ser paletizada?"
        },
        {
          "type": "p",
          "text": "Não. Algumas mercadorias são movimentadas em bases próprias, caixas especiais ou outras formas de acondicionamento."
        },
        {
          "type": "h3",
          "text": "Paletização inclui embalagem individual?"
        },
        {
          "type": "p",
          "text": "Não necessariamente. Agrupar volumes em paletes e embalar cada produto são atividades distintas."
        },
        {
          "type": "h3",
          "text": "A peação elimina qualquer risco de avaria?"
        },
        {
          "type": "p",
          "text": "Não. A contenção adequada contribui para reduzir riscos, mas não oferece garantia absoluta contra danos."
        },
        {
          "type": "h3",
          "text": "Posso usar qualquer palete na exportação?"
        },
        {
          "type": "p",
          "text": "Não se deve presumir essa possibilidade. A adequação depende do material, resistência, exigências fitossanitárias e condições da operação."
        },
        {
          "type": "h3",
          "text": "Como solicitar orçamento de peação ou paletização?"
        },
        {
          "type": "p",
          "text": "Envie descrição, fotos técnicas quando disponíveis, peso, medidas, quantidade, embalagem existente, destino e tipo de transporte previsto."
        }
      ],
      [
        {
          "type": "h2",
          "text": "Soluções relacionadas"
        },
        {
          "type": "p",
          "text": "Conheça outras soluções da ASAP para complementar sua operação."
        },
        {
          "type": "list",
          "items": [
            "Transporte de Cargas Soltas",
            "Transporte de Cargas Projeto e Excedentes",
            "Estufagem e Desova de Contêineres"
          ]
        }
      ],
      [
        {
          "type": "h2",
          "text": "Solicite uma cotação de peação e paletização de cargas"
        },
        {
          "type": "p",
          "text": "Apresente sua operação à equipe comercial e solicite uma proposta."
        },
        {
          "type": "p",
          "text": "ASAP Transportes | Santos, São Paulo | Atuação nacional"
        },
        {
          "type": "cta",
          "text": "Falar com o comercial"
        },
        {
          "type": "secondary",
          "text": "Conhecer todos os serviços"
        }
      ]
    ]
  }
];

export const terminalServicePaths: Record<string, string> = { "estufagem-desova": "/servicos/estufagem-desova-container", "armazenagem-container": "/servicos/armazenagem-container-cheio-vazio", "peacao-paletizacao": "/servicos/peacao-paletizacao-cargas" };
