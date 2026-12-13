export const architectureSection = {
  eyebrow: 'Arquitetura e otimização',
  title: 'Uma arquitetura pensada para dados densos',
  description:
    'Camadas bem definidas, cálculo próximo da base de dados e uma entrega acompanhada. Aprofunde cada decisão sem perder a visão do todo.',
}

export const flowSteps = [
  { title: 'Ficheiros .mdb', subtitle: 'Dados legados' },
  { title: 'SQL Server', subtitle: 'Persistência e T-SQL' },
  { title: 'API REST', subtitle: 'C# .NET 10' },
  { title: 'Vue.js 3', subtitle: 'Interface' },
]

export const architectureTabs = [
  {
    id: 'fluxo',
    label: 'Fluxo e camadas',
    title: 'Da importação à leitura, em camadas',
    description:
      'Cada camada tem uma responsabilidade clara. Os dados entram por importação controlada, são persistidos em SQL Server e expostos por uma API REST que serve a interface em Vue.js 3.',
    layers: [
      {
        title: 'Importação de ficheiros .mdb',
        description: 'Leitura controlada de dados legados, com normalização e upsert.',
      },
      {
        title: 'Base de dados SQL Server',
        description: 'Modelo relacional centralizado e agregações preparadas para consulta.',
      },
      {
        title: 'API REST em C# .NET 10',
        description:
          'Controladores, serviços de negócio e importação, DTOs e acesso a dados com Entity Framework Core.',
      },
      {
        title: 'Interface em Vue.js 3',
        description: 'Painéis e filtros leves, focados na leitura e na comparação.',
      },
    ],
    pointsTitle: 'Separação de responsabilidades',
    points: [
      {
        strong: 'Controladores REST',
        text: 'expõem apenas o necessário e delegam as regras de negócio.',
      },
      {
        strong: 'Serviços de negócio e importação',
        text: 'isolam o processamento, a validação e o upsert.',
      },
      {
        strong: 'Modelos e DTOs',
        text: 'reduzem o tráfego e evitam expor estruturas internas.',
      },
      {
        strong: 'Acesso a dados',
        text: 'centralizado com Entity Framework Core.',
      },
    ],
  },
  {
    id: 'otimizacao',
    label: 'Stored Procedures',
    title: 'Cálculo pesado perto dos dados',
    description:
      'As agregações complexas deixaram de atravessar a API em LINQ e passaram para Stored Procedures em T-SQL, executadas diretamente no SQL Server.',
    pointsTitle: 'O que mudou',
    points: [
      {
        strong: 'Agregações do CNA',
        text: 'resolvidas em T-SQL, sobre dados já indexados.',
      },
      {
        strong: 'Escolas de influência',
        text: 'e análise de perda de candidatos em procedimentos dedicados.',
      },
      {
        strong: 'Menos volume transferido',
        text: 'entre a base de dados, a API e a interface.',
      },
      {
        strong: 'Respostas previsíveis',
        text: 'mesmo em consultas densas e com muitos filtros.',
      },
    ],
    callout: {
      title: 'Resultado',
      text: 'Tempos de resposta reduzidos de segundos para milissegundos, com menor pressão sobre a API e uma experiência de análise mais fluida.',
    },
  },
  {
    id: 'qualidade',
    label: 'Qualidade e entrega',
    title: 'Qualidade e colaboração desde o início',
    description:
      'Desenvolvimento ágil com revisão contínua, validação técnica e integração com a equipa do STSI.',
    practices: [
      {
        title: 'Revisão de código',
        description: 'Controlo de versões com revisão antes da integração.',
      },
      {
        title: 'Validação de API',
        description: 'Contratos verificados e respostas consistentes para o frontend.',
      },
      {
        title: 'Testes com Vitest',
        description: 'Testes unitários no frontend para proteger comportamentos-chave.',
      },
      {
        title: 'Contentores, orquestração e CI/CD',
        description:
          'Transição para a infraestrutura do STSI com ambientes em contentores e integração e entrega contínuas.',
      },
    ],
  },
]

export const architectureChallenges = {
  title: 'Desafios técnicos ultrapassados',
  description:
    'Soluções pontuais que reduziram fragilidade operacional e mantiveram a plataforma simples de evoluir.',
  items: [
    {
      title: 'Dados legados irregulares',
      description:
        'Valores nulos, tipos inconsistentes e registos repetidos tratados com normalização e upsert.',
    },
    {
      title: 'Consultas estatísticas densas',
      description:
        'Agregações complexas movidas para Stored Procedures, reduzindo dados transferidos.',
    },
    {
      title: 'Importações demoradas',
      description:
        'Processamento assíncrono com cancelamento seguro e feedback de estado sem bloquear a interface.',
    },
    {
      title: 'Necessidades em mudança',
      description:
        'Rotas e funcionalidades ativadas por configuração, sem recompilar a aplicação.',
    },
  ],
}
