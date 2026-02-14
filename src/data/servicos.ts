export interface Servico {
  id: string;
  titulo: string;
  resumo: string;
  descricao: string;
  imagem: string;
  categoria: string;
  normas: string[];
  beneficios: string[];
  etapas: string[];
  documentosNecessarios: string[];
  prazoMedio: string;
  valorInvestimento: string;
}

export interface Categoria {
  id: string;
  nome: string;
  descricao: string;
  icone: string;
}

export const categorias: Categoria[] = [
  {
    id: 'projetos',
    nome: 'Projetos Elétricos',
    descricao: 'Elaboração de projetos completos conforme normas técnicas e requisitos das concessionárias',
    icone: 'FileBluePrint'
  },
  {
    id: 'instalacoes',
    nome: 'Instalações e Montagens',
    descricao: 'Execução de instalações elétricas de média e baixa tensão com qualidade e segurança',
    icone: 'Settings'
  },
  {
    id: 'melhorias',
    nome: 'Melhorias e Adequações',
    descricao: 'Ampliação, modernização e adequação de sistemas elétricos existentes',
    icone: 'TrendingUp'
  },
  {
    id: 'laudos',
    nome: 'Laudos e Vistorias',
    descricao: 'Avaliações técnicas, inspeções e emissão de laudos para conformidade',
    icone: 'ClipboardCheck'
  }
];

export const servicos: Servico[] = [
  // PROJETOS ELÉTRICOS
  {
    id: 'projeto-entrada-energia',
    titulo: 'Projeto de Entrada de Energia',
    resumo: 'Projeto completo para nova ligação ou aumento de carga, em conformidade com as normas da Neoenergia.',
    descricao: 'Elaboração de projeto técnico completo para entrada de energia elétrica, incluindo dimensionamento de transformadores, cabos, proteções e especificação de materiais. Atendemos desde pequenas cargas residenciais até grandes demandas industriais, sempre em conformidade com o Módulo 8 da Neoenergia e normas técnicas vigentes.',
    imagem: '/servico-projeto-entrada.jpg',
    categoria: 'projetos',
    normas: ['NBR 5410', 'NBR 14039', 'Módulo 8 - Neoenergia', 'PRODIST'],
    beneficios: [
      'Aprovação rápida na concessionária',
      'Dimensionamento correto evita custos desnecessários',
      'Conformidade com todas as normas técnicas',
      'Redução de perdas energéticas',
      'Segurança operacional garantida'
    ],
    etapas: [
      'Análise da demanda e carga instalada',
      'Levantamento técnico no local',
      'Elaboração do projeto executivo',
      'Especificação de materiais e equipamentos',
      'Aprovação junto à concessionária',
      'Acompanhamento da execução'
    ],
    documentosNecessarios: [
      'Cópia do RG/CPF do responsável técnico',
      'Contrato social ou documento do imóvel',
      'Memorial descritivo da carga',
      'Planta baixa do imóvel'
    ],
    prazoMedio: '15 a 30 dias úteis',
    valorInvestimento: 'A partir de R$ 1.500,00'
  },
  {
    id: 'projeto-subestacao',
    titulo: 'Projeto de Subestação',
    resumo: 'Projetos de subestações abrigadas e aéreas para transformação e distribuição de energia.',
    descricao: 'Desenvolvimento de projetos completos para subestações de energia, incluindo diagramas unifilares, layout, especificação de equipamentos, sistema de proteção e controle. Projetamos subestações em média tensão (13,8kV a 34,5kV) e baixa tensão (380/220V), atendendo às normas da ABNT e requisitos específicos da Neoenergia.',
    imagem: '/servico-subestacao.jpg',
    categoria: 'projetos',
    normas: ['NBR 14039', 'NBR 5410', 'NBR 62271', 'Módulo 3 - Neoenergia'],
    beneficios: [
      'Projeto otimizado para sua demanda',
      'Equipamentos dimensionados corretamente',
      'Sistema de proteção coordenado',
      'Facilidade de manutenção',
      'Expansão futura prevista'
    ],
    etapas: [
      'Estudo de carga e demanda',
      'Definição do tipo de subestação',
      'Diagrama unifilar e detalhamento',
      'Especificação técnica dos equipamentos',
      'Projeto civil e estrutural',
      'Aprovação e ART'
    ],
    documentosNecessarios: [
      'Dados da carga instalada',
      'Planta do terreno',
      'Localização do ponto de entrega',
      'Informações do transformador desejado'
    ],
    prazoMedio: '30 a 60 dias úteis',
    valorInvestimento: 'A partir de R$ 5.000,00'
  },
  {
    id: 'projeto-rede-aerea',
    titulo: 'Projeto de Rede Aérea',
    resumo: 'Projetos de extensão e deslocamento de redes aéreas de distribuição de energia.',
    descricao: 'Elaboração de projetos para extensão de rede aérea primária e secundária, deslocamento de postes, alteração de trajeto de rede e melhorias no sistema de distribuição. Inclui estudo de viabilidade técnica, levantamento topográfico, projeto executivo e aprovação na concessionária.',
    imagem: '/servico-rede-aerea.jpg',
    categoria: 'projetos',
    normas: ['NBR 5422', 'NBR 5433', 'NBR 5440', 'Módulo 4 - Neoenergia'],
    beneficios: [
      'Solução econômica para áreas rurais',
      'Instalação rápida e simplificada',
      'Fácil manutenção e inspeção',
      'Expansão facilitada',
      'Menor impacto ambiental'
    ],
    etapas: [
      'Levantamento topográfico da área',
      'Definição do trajeto da rede',
      'Dimensionamento de condutores',
      'Especificação de postes e estruturas',
      'Cálculo de flechas e tensões',
      'Aprovação na concessionária'
    ],
    documentosNecessarios: [
      'Planta do terreno ou área',
      'Localização dos pontos de entrega',
      'Autorização dos proprietários (se necessário)',
      'Memorial descritivo da demanda'
    ],
    prazoMedio: '20 a 45 dias úteis',
    valorInvestimento: 'A partir de R$ 3.000,00'
  },
  {
    id: 'projeto-rede-subterranea',
    titulo: 'Projeto de Rede Subterrânea',
    resumo: 'Projetos de redes subterrâneas para áreas urbanas, condomínios e grandes empreendimentos.',
    descricao: 'Desenvolvimento de projetos para instalação de redes elétricas subterrâneas, incluindo dimensionamento de cabos, eletrodutos, caixas de passagem, câmaras de transformação e sistema de drenagem. Ideal para áreas urbanas densas, condomínios horizontais e verticais, e empreendimentos que buscam maior segurança e estética.',
    imagem: '/servico-rede-subterranea.jpg',
    categoria: 'projetos',
    normas: ['NBR 14039', 'NBR 5410', 'NBR 9050', 'Módulo 4 - Neoenergia'],
    beneficios: [
      'Maior segurança contra acidentes',
      'Melhor estética urbana',
      'Menor interferência de agentes externos',
      'Maior confiabilidade do sistema',
      'Valorização do empreendimento'
    ],
    etapas: [
      'Levantamento topográfico detalhado',
      'Definição do traçado subterrâneo',
      'Dimensionamento de cabos e eletrodutos',
      'Projeto de câmaras e caixas',
      'Estudo de interferências',
      'Aprovação na concessionária'
    ],
    documentosNecessarios: [
      'Planta baixa detalhada',
      'Projeto de drenagem pluvial',
      'Localização de outras redes',
      'Aprovação da prefeitura'
    ],
    prazoMedio: '30 a 60 dias úteis',
    valorInvestimento: 'A partir de R$ 8.000,00'
  },

  // INSTALAÇÕES E MONTAGENS
  {
    id: 'instalacao-subestacao',
    titulo: 'Instalação de Subestação',
    resumo: 'Montagem e instalação completa de subestações abrigadas e aéreas.',
    descricao: 'Execução de instalação completa de subestações de energia, desde a fundação até a energização. Inclui montagem de transformadores, cubículos de média tensão, quadros de baixa tensão, sistema de proteção, aterramento e SPDA. Equipe especializada com experiência em subestações de todos os portes.',
    imagem: '/servico-subestacao.jpg',
    categoria: 'instalacoes',
    normas: ['NBR 14039', 'NBR 5410', 'NR-10', 'NR-35'],
    beneficios: [
      'Instalação por equipe especializada',
      'Equipamentos de última geração',
      'Garantia de funcionamento',
      'Documentação completa',
      'Treinamento da operação'
    ],
    etapas: [
      'Preparação do local e fundação',
      'Montagem do transformador',
      'Instalação dos cubículos MT',
      'Montagem dos quadros BT',
      'Instalação do sistema de proteção',
      'Testes e comissionamento'
    ],
    documentosNecessarios: [
      'Projeto aprovado',
      'ART do responsável técnico',
      'Especificação dos equipamentos',
      'Programação de energização'
    ],
    prazoMedio: '15 a 45 dias',
    valorInvestimento: 'Consulte-nos'
  },
  {
    id: 'instalacao-quadro-distribuicao',
    titulo: 'Quadro de Distribuição',
    resumo: 'Montagem de quadros de distribuição, CCMs e painéis de comando.',
    descricao: 'Fabricação e montagem de quadros de distribuição de energia, Centros de Controle de Motores (CCM), painéis de comando e automação. Utilizamos componentes de marcas reconhecidas no mercado, seguindo rigorosamente os projetos aprovados e normas técnicas vigentes.',
    imagem: '/servico-quadro-distribuicao.jpg',
    categoria: 'instalacoes',
    normas: ['NBR 5410', 'NBR 61439', 'NR-10'],
    beneficios: [
      'Montagem profissional e organizada',
      'Identificação clara de circuitos',
      'Componentes de qualidade',
      'Facilidade de manutenção',
      'Garantia de fabricação'
    ],
    etapas: [
      'Análise do projeto',
      'Seleção de componentes',
      'Montagem do quadro',
      'Ligação dos circuitos',
      'Testes e medições',
      'Entrega documentada'
    ],
    documentosNecessarios: [
      'Projeto do quadro',
      'Lista de materiais',
      'Especificação de componentes',
      'Local de instalação'
    ],
    prazoMedio: '7 a 20 dias',
    valorInvestimento: 'A partir de R$ 2.500,00'
  },
  {
    id: 'instalacao-aterramento',
    titulo: 'Sistema de Aterramento',
    resumo: 'Projeto e instalação de sistemas de aterramento elétrico conforme normas.',
    descricao: 'Projeto e execução de sistemas de aterramento elétrico para subestações, edificações e equipamentos sensíveis. Inclui medição de resistividade do solo, dimensionamento da malha de terra, instalação de hastes e cabos de cobre, e emissão de laudo técnico com medição da resistência de aterramento.',
    imagem: '/servico-aterramento.jpg',
    categoria: 'instalacoes',
    normas: ['NBR 5410', 'NBR 7117', 'NBR 15751'],
    beneficios: [
      'Segurança de pessoas e equipamentos',
      'Conformidade com normas',
      'Redução de interferências',
      'Proteção contra surtos',
      'Laudo técnico incluso'
    ],
    etapas: [
      'Medição de resistividade do solo',
      'Dimensionamento da malha',
      'Instalação de hastes e cabos',
      'Conexões e soldas exotérmicas',
      'Medição da resistência',
      'Emissão de laudo'
    ],
    documentosNecessarios: [
      'Planta do local',
      'Dados do transformador',
      'Informações do solo',
      'Acesso ao local'
    ],
    prazoMedio: '3 a 10 dias',
    valorInvestimento: 'A partir de R$ 1.800,00'
  },
  {
    id: 'instalacao-spda',
    titulo: 'SPDA - Para-Raios',
    resumo: 'Projeto e instalação de sistemas de proteção contra descargas atmosféricas.',
    descricao: 'Elaboração e execução de projetos de SPDA (Sistema de Proteção contra Descargas Atmosféricas) para edificações de todos os portes. Inclui análise de risco, dimensionamento dos captores, condutores de descida, eletrodos de terra e proteção de equipamentos internos. Atendimento à NBR 5419.',
    imagem: '/servico-spda.jpg',
    categoria: 'instalacoes',
    normas: ['NBR 5419', 'NBR 5410', 'NR-35'],
    beneficios: [
      'Proteção de vidas e patrimônio',
      'Redução de riscos de incêndio',
      'Conformidade com normas',
      'Laudo técnico para seguradora',
      'Manutenção programada'
    ],
    etapas: [
      'Análise de risco da edificação',
      'Dimensionamento do sistema',
      'Instalação de captores',
      'Execução das descidas',
      'Instalação dos eletrodos',
      'Testes e laudo técnico'
    ],
    documentosNecessarios: [
      'Planta da edificação',
      'Altura do edifício',
      'Área construída',
      'Informações da estrutura'
    ],
    prazoMedio: '5 a 15 dias',
    valorInvestimento: 'A partir de R$ 3.500,00'
  },

  // MELHORIAS E ADEQUAÇÕES
  {
    id: 'melhoria-carga',
    titulo: 'Aumento de Carga / Carga Adicional',
    resumo: 'Ampliação da capacidade de fornecimento de energia para atender nova demanda.',
    descricao: 'Serviço completo para aumento de carga elétrica, desde o projeto até a energização. Atendemos solicitações de carga adicional na Neoenergia, incluindo análise da infraestrutura existente, dimensionamento dos novos equipamentos, execução das melhorias necessárias e acompanhamento da vistoria da concessionária.',
    imagem: '/servico-medicao.jpg',
    categoria: 'melhorias',
    normas: ['NBR 5410', 'NBR 14039', 'Módulo 8 - Neoenergia'],
    beneficios: [
      'Atendimento à nova demanda',
      'Processo ágil na concessionária',
      'Sem interrupção do fornecimento',
      'Aproveitamento da infraestrutura',
      'Custo otimizado'
    ],
    etapas: [
      'Análise da instalação existente',
      'Cálculo da nova demanda',
      'Elaboração do projeto',
      'Solicitação na Neoenergia',
      'Execução das melhorias',
      'Vistoria e energização'
    ],
    documentosNecessarios: [
      'Conta de energia atual',
      'Memorial da nova carga',
      'Documento do imóvel',
      'Projeto elétrico atualizado'
    ],
    prazoMedio: '20 a 40 dias',
    valorInvestimento: 'A partir de R$ 2.000,00'
  },
  {
    id: 'deslocamento-rede',
    titulo: 'Deslocamento de Rede',
    resumo: 'Deslocamento de postes, redes e equipamentos por necessidade do cliente.',
    descricao: 'Serviço de deslocamento de infraestrutura elétrica existente, seja por reforma, ampliação do imóvel ou necessidade específica do cliente. Realizamos todo o processo junto à Neoenergia, desde a solicitação até a execução do deslocamento, garantindo a continuidade do fornecimento de energia.',
    imagem: '/servico-rede-aerea.jpg',
    categoria: 'melhorias',
    normas: ['NBR 5422', 'NBR 5433', 'Módulo 4 - Neoenergia'],
    beneficios: [
      'Liberação de área do imóvel',
      'Melhor aproveitamento do espaço',
      'Processo gerenciado por nós',
      'Sem preocupações burocráticas',
      'Execução técnica especializada'
    ],
    etapas: [
      'Levantamento da infraestrutura',
      'Definição do novo posicionamento',
      'Solicitação na Neoenergia',
      'Aprovação do projeto',
      'Execução do deslocamento',
      'Energização na nova posição'
    ],
    documentosNecessarios: [
      'Autorização do proprietário',
      'Planta com nova localização',
      'Motivo do deslocamento',
      'Documento do imóvel'
    ],
    prazoMedio: '30 a 90 dias',
    valorInvestimento: 'Consulte-nos'
  },
  {
    id: 'extensao-rede',
    titulo: 'Extensão de Rede',
    resumo: 'Extensão de rede elétrica para novos pontos de consumo ou áreas não atendidas.',
    descricao: 'Projeto e execução de extensão de rede elétrica para atender novos pontos de consumo, seja em áreas rurais, loteamentos ou expansão de empreendimentos. Trabalhamos com redes aéreas e subterrâneas, realizando todo o processo de aprovação junto à Neoenergia e execução da obra.',
    imagem: '/servico-rede-subterranea.jpg',
    categoria: 'melhorias',
    normas: ['NBR 5422', 'NBR 14039', 'Módulo 4 - Neoenergia'],
    beneficios: [
      'Energia onde não há infraestrutura',
      'Projeto otimizado para custo',
      'Acompanhamento completo',
      'Solução definitiva',
      'Expansão futura prevista'
    ],
    etapas: [
      'Estudo de viabilidade técnica',
      'Levantamento topográfico',
      'Projeto executivo',
      'Aprovação na Neoenergia',
      'Execução da obra',
      'Energização'
    ],
    documentosNecessarios: [
      'Planta da área',
      'Dados da carga a ser atendida',
      'Autorizações de passagem',
      'Documentação do imóvel'
    ],
    prazoMedio: '45 a 120 dias',
    valorInvestimento: 'Consulte-nos'
  },
  {
    id: 'modernizacao',
    titulo: 'Modernização de Instalações',
    resumo: 'Atualização de instalações antigas para novas tecnologias e normas.',
    descricao: 'Serviço de modernização de instalações elétricas obsoletas, substituindo equipamentos antigos por tecnologia atual, adequando às novas normas de segurança e melhorando a eficiência energética. Inclui substituição de quadros, cabeamento, proteções e instalação de sistemas de monitoramento.',
    imagem: '/servico-quadro-distribuicao.jpg',
    categoria: 'melhorias',
    normas: ['NBR 5410', 'NBR 14039', 'NR-10'],
    beneficios: [
      'Maior segurança elétrica',
      'Redução de consumo energético',
      'Conformidade com normas atuais',
      'Menor risco de incêndio',
      'Valorização do imóvel'
    ],
    etapas: [
      'Vistoria técnica completa',
      'Diagnóstico da instalação',
      'Elaboração do projeto',
      'Substituição de equipamentos',
      'Atualização da instalação',
      'Testes e laudo final'
    ],
    documentosNecessarios: [
      'Projeto elétrico existente',
      'Memorial de carga atual',
      'Acesso à instalação',
      'Autorização do proprietário'
    ],
    prazoMedio: '15 a 45 dias',
    valorInvestimento: 'Consulte-nos'
  },

  // LAUDOS E VISTORIAS
  {
    id: 'laudo-tecnico',
    titulo: 'Laudo Técnico de Instalações',
    resumo: 'Avaliação completa da instalação elétrica com emissão de laudo técnico.',
    descricao: 'Realização de vistoria técnica detalhada em instalações elétricas, avaliando conformidade com normas, estado dos equipamentos, capacidade de carga e condições de segurança. Emissão de laudo técnico completo com parecer, recomendações e ART (Anotação de Responsabilidade Técnica).',
    imagem: '/servico-laudo.jpg',
    categoria: 'laudos',
    normas: ['NBR 5410', 'NBR 14039', 'NR-10'],
    beneficios: [
      'Documentação técnica oficial',
      'Identificação de riscos',
      'Base para decisões',
      'Validade para seguradoras',
      'Cumprimento legal'
    ],
    etapas: [
      'Agendamento da vistoria',
      'Inspeção visual completa',
      'Medições elétricas',
      'Análise de documentação',
      'Elaboração do laudo',
      'Entrega com ART'
    ],
    documentosNecessarios: [
      'Projeto elétrico (se houver)',
      'Acesso à instalação',
      'Informações da carga',
      'Histórico de manutenção'
    ],
    prazoMedio: '5 a 10 dias',
    valorInvestimento: 'A partir de R$ 1.200,00'
  },
  {
    id: 'laudo-aterramento',
    titulo: 'Laudo de Aterramento',
    resumo: 'Medição e emissão de laudo técnico do sistema de aterramento.',
    descricao: 'Serviço de medição da resistência de aterramento utilizando megôhmetro digital, com emissão de laudo técnico conforme normas vigentes. Inclui medição em diferentes pontos, análise dos resultados, comparação com valores de referência e recomendações para adequação quando necessário.',
    imagem: '/servico-aterramento.jpg',
    categoria: 'laudos',
    normas: ['NBR 5410', 'NBR 7117', 'NBR 15751'],
    beneficios: [
      'Conformidade com normas',
      'Segurança comprovada',
      'Documentação para fiscalização',
      'Identificação de problemas',
      'Recomendações técnicas'
    ],
    etapas: [
      'Inspeção visual do sistema',
      'Medição da resistência',
      'Análise dos resultados',
      'Comparação com normas',
      'Elaboração do laudo',
      'Entrega documentada'
    ],
    documentosNecessarios: [
      'Acesso ao sistema de aterramento',
      'Projeto do aterramento (se houver)',
      'Informações do local'
    ],
    prazoMedio: '2 a 5 dias',
    valorInvestimento: 'A partir de R$ 600,00'
  },
  {
    id: 'laudo-spda',
    titulo: 'Laudo de SPDA',
    resumo: 'Inspeção e laudo técnico do sistema de proteção contra raios.',
    descricao: 'Vistoria técnica completa do SPDA, verificando integridade dos captores, continuidade das descidas, estado das conexões e resistência do aterramento. Emissão de laudo técnico conforme NBR 5419, indicando conformidades e não conformidades, com recomendações para correções necessárias.',
    imagem: '/servico-spda.jpg',
    categoria: 'laudos',
    normas: ['NBR 5419', 'NR-35'],
    beneficios: [
      'Verificação da proteção',
      'Conformidade com norma',
      'Documento para seguradora',
      'Identificação de falhas',
      'Manutenção preventiva'
    ],
    etapas: [
      'Inspeção visual completa',
      'Verificação de captores',
      'Teste de continuidade',
      'Medição de aterramento',
      'Análise e laudo',
      'Recomendações'
    ],
    documentosNecessarios: [
      'Projeto do SPDA',
      'Acesso a todos os pontos',
      'Documentação anterior',
      'Autorização do proprietário'
    ],
    prazoMedio: '3 a 7 dias',
    valorInvestimento: 'A partir de R$ 1.500,00'
  },
  {
    id: 'vistoria-concessionaria',
    titulo: 'Vistoria para Concessionária',
    resumo: 'Acompanhamento de vistorias da Neoenergia e adequações necessárias.',
    descricao: 'Serviço de acompanhamento de vistorias realizadas pela Neoenergia, seja para nova ligação, aumento de carga, regularização ou outras solicitações. Representamos o cliente na vistoria, identificamos as não conformidades apontadas e executamos as adequações necessárias para aprovação.',
    imagem: '/servico-laudo.jpg',
    categoria: 'laudos',
    normas: ['Módulo 8 - Neoenergia', 'NBR 5410', 'NBR 14039'],
    beneficios: [
      'Representação técnica',
      'Agilidade no processo',
      'Correção de não conformidades',
      'Evita reprovas',
      'Aprovação garantida'
    ],
    etapas: [
      'Análise prévia da instalação',
      'Correção de pendências',
      'Acompanhamento da vistoria',
      'Levantamento de não conformidades',
      'Execução das adequações',
      'Solicitação de re-vistoria'
    ],
    documentosNecessarios: [
      'Notificação da concessionária',
      'Projeto aprovado',
      'Acesso à instalação',
      'Procuração (se necessário)'
    ],
    prazoMedio: '5 a 15 dias',
    valorInvestimento: 'A partir de R$ 800,00'
  }
];

export const getServicosByCategoria = (categoriaId: string): Servico[] => {
  return servicos.filter(servico => servico.categoria === categoriaId);
};

export const getServicoById = (id: string): Servico | undefined => {
  return servicos.find(servico => servico.id === id);
};

export const getAllServicos = (): Servico[] => {
  return servicos;
};
