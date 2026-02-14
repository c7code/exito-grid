export interface FAQItem {
  pergunta: string;
  resposta: string;
  categoria: string;
}

export const faqItems: FAQItem[] = [
  {
    pergunta: 'Quanto tempo leva para aprovar um projeto na Neoenergia?',
    resposta: 'O prazo de aprovação na Neoenergia varia conforme o tipo e complexidade do projeto. Projetos simples de entrada de energia geralmente são aprovados em 15 a 30 dias úteis. Já projetos de subestações ou extensão de rede podem levar 45 a 90 dias. Nossa equipe acompanha todo o processo e trabalha para agilizar a aprovação, garantindo que todos os documentos estejam corretos desde o primeiro envio.',
    categoria: 'Prazos'
  },
  {
    pergunta: 'Qual a diferença entre subestação abrigada e subestação aérea?',
    resposta: 'A subestação abrigada é instalada dentro de uma edificação (casa de máquinas), oferecendo maior proteção contra intempéries, melhor estética e menor espaço ocupado. É ideal para áreas urbanas e industriais. A subestação aérea é montada em postes ou estruturas metálicas ao ar livre, sendo mais econômica e indicada para áreas rurais ou onde há espaço disponível. A escolha depende das necessidades do cliente, espaço disponível e normas locais.',
    categoria: 'Serviços'
  },
  {
    pergunta: 'Preciso de projeto aprovado para aumentar a carga elétrica?',
    resposta: 'Sim, para aumentar a carga elétrica é necessário elaborar um projeto técnico e submeter à Neoenergia para análise e aprovação. O projeto deve demonstrar que a infraestrutura existente suporta a nova demanda ou indicar as melhorias necessárias. Nossa equipe realiza todo o processo: análise da demanda, elaboração do projeto, solicitação na concessionária e acompanhamento até a energização.',
    categoria: 'Documentação'
  },
  {
    pergunta: 'O que é o Módulo 8 da Neoenergia?',
    resposta: 'O Módulo 8 é o conjunto de normas técnicas da Neoenergia que estabelece os requisitos para acesso de unidades consumidoras ao sistema elétrico. Ele define as regras para projeto de entrada de energia, especificações técnicas, procedimentos de vistoria e energização. Todo projeto de entrada de energia deve estar em conformidade com o Módulo 8 para ser aprovado pela concessionária.',
    categoria: 'Normas'
  },
  {
    pergunta: 'Qual o valor médio para instalar uma subestação?',
    resposta: 'O valor de uma subestação varia conforme a potência, tipo (abrigada ou aérea), equipamentos utilizados e complexidade da instalação. Subestações aéreas para pequenas cargas podem partir de R$ 15.000,00, enquanto subestações abrigadas industriais podem ultrapassar R$ 100.000,00. Realizamos um estudo técnico gratuito para dimensionar a melhor solução e apresentar um orçamento detalhado.',
    categoria: 'Investimento'
  },
  {
    pergunta: 'Como funciona o processo de deslocamento de poste?',
    resposta: 'O deslocamento de poste é solicitado à Neoenergia quando há necessidade de mover uma estrutura da rede elétrica. O processo envolve: análise técnica da viabilidade, elaboração do projeto de deslocamento, aprovação na concessionária, execução do serviço pela equipe credenciada e energização na nova posição. O prazo médio é de 30 a 90 dias, dependendo da complexidade.',
    categoria: 'Serviços'
  },
  {
    pergunta: 'O laudo de instalação elétrica tem validade?',
    resposta: 'Sim, o laudo técnico de instalações elétricas geralmente tem validade de 1 a 2 anos, dependendo do tipo de edificação e exigências do órgão fiscalizador ou seguradora. Para instalações industriais e comerciais, recomenda-se a renovação anual. O laudo de aterramento e SPDA também devem ser atualizados periodicamente para garantir a segurança e conformidade.',
    categoria: 'Laudos'
  },
  {
    pergunta: 'Posso instalar uma subestação em área residencial?',
    resposta: 'Sim, é possível instalar uma subestação em área residencial, desde que atendidas as normas técnicas e as exigências do município. A subestação deve estar em conformidade com as distâncias mínimas de vizinhos, ruas e outros elementos. É necessário também obter o alvará de construção e aprovação do projeto na Neoenergia. Nossa equipe assessora em todo o processo.',
    categoria: 'Normas'
  },
  {
    pergunta: 'O que é necessário para regularizar uma ligação clandestina?',
    resposta: 'Para regularizar uma ligação clandestina, é necessário: contratar uma empresa credenciada para elaborar o projeto de entrada de energia, executar a instalação conforme normas técnicas, solicitar a vistoria na Neoenergia, pagar as taxas de ligação e regularização, e aguardar a aprovação e energização oficial. É importante resolver a situação o quanto antes para evitar multas e corte do fornecimento.',
    categoria: 'Documentação'
  },
  {
    pergunta: 'Qual a importância do sistema de aterramento?',
    resposta: 'O sistema de aterramento é fundamental para a segurança de pessoas e equipamentos. Ele proporciona um caminho de baixa resistência para as correntes de falha, protegendo contra choques elétricos, danos a equipamentos e incêndios. Além disso, um bom aterramento melhora a qualidade da energia, reduzindo interferências e proporcionando referência de potencial para o sistema elétrico. A NBR 5410 exige aterramento em praticamente todas as instalações.',
    categoria: 'Segurança'
  },
  {
    pergunta: 'Como saber se minha instalação elétrica está dentro das normas?',
    resposta: 'A melhor forma de verificar se sua instalação está em conformidade é contratar um profissional habilitado para realizar uma vistoria técnica completa. O engenheiro eletricista irá inspecionar todos os componentes da instalação, realizar medições, verificar a capacidade dos equipamentos e emitir um laudo técnico indicando as conformidades e não conformidades, com recomendações para adequação quando necessário.',
    categoria: 'Segurança'
  },
  {
    pergunta: 'O que é o PRODIST e como ele afeta meu projeto?',
    resposta: 'O PRODIST (Procedimentos de Distribuição) é um conjunto de normas da ANEEL que estabelece as regras para o funcionamento dos sistemas elétricos de distribuição. Ele define padrões de qualidade de energia, requisitos para conexão de novas cargas, critérios para expansão da rede e diretrizes para medição. Todo projeto de entrada de energia deve estar em conformidade com o PRODIST para ser aprovado pela concessionária.',
    categoria: 'Normas'
  },
  {
    pergunta: 'Posso fazer a instalação elétrica eu mesmo?',
    resposta: 'Não é recomendado e, em muitos casos, é proibido por lei. A NR-10 exige que serviços em instalações elétricas sejam executados apenas por trabalhadores qualificados ou autorizados. Além disso, para energização pela concessionária, é necessário apresentar projeto assinado por engenheiro eletricista e ART. A instalação inadequada pode causar acidentes, incêndios e invalidar seguros.',
    categoria: 'Segurança'
  },
  {
    pergunta: 'Quais documentos preciso para solicitar uma nova ligação de energia?',
    resposta: 'Para solicitar nova ligação na Neoenergia, geralmente são necessários: projeto elétrico assinado por engenheiro eletricista com ART, documento do imóvel (escritura ou contrato), RG/CPF do solicitante, memorial descritivo de carga, e formulário de solicitação preenchido. Dependendo do tipo de ligação, podem ser exigidos documentos adicionais. Nossa equipe orienta e prepara toda a documentação.',
    categoria: 'Documentação'
  },
  {
    pergunta: 'Como funciona o serviço de acompanhamento de vistoria?',
    resposta: 'Nosso serviço de acompanhamento de vistoria inclui: análise prévia da instalação para identificar e corrigir possíveis não conformidades, representação técnica do cliente na vistoria da concessionária, levantamento detalhado de pendências apontadas, execução das adequações necessárias e solicitação de re-vistoria. Nosso objetivo é garantir a aprovação na primeira vistoria ou resolver rapidamente qualquer pendência.',
    categoria: 'Serviços'
  }
];

export const getFAQByCategoria = (categoria: string): FAQItem[] => {
  return faqItems.filter(item => item.categoria === categoria);
};

export const getCategoriasFAQ = (): string[] => {
  return [...new Set(faqItems.map(item => item.categoria))];
};
