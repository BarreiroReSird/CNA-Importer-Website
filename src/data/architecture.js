import { computed } from 'vue'
import { localized } from '../composables/useLocale'

const messages = {
  pt: {
    section: {
      eyebrow: 'Arquitetura e otimização',
      title: 'Uma arquitetura pensada para dados densos',
      description:
        'Camadas bem definidas, cálculo próximo da base de dados e uma entrega acompanhada. Aprofunde cada decisão sem perder a visão do todo.',
      tabsLabel: 'Secções de arquitetura',
      flowLabels: {
        title: 'Fluxo de dados da plataforma',
        description:
          'Diagrama em quatro etapas: ficheiros .mdb, SQL Server, API REST em C# .NET 10 e interface Vue.js 3.',
        listLabel: 'Fluxo de dados da plataforma',
      },
    },
    flowSteps: [
      { title: 'Ficheiros .mdb', subtitle: 'Dados legados' },
      { title: 'SQL Server', subtitle: 'Persistência e T-SQL' },
      { title: 'API REST', subtitle: 'C# .NET 10' },
      { title: 'Vue.js 3', subtitle: 'Interface' },
    ],
    tabs: [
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
    ],
    challenges: {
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
            'Agregações complexas movidas para Stored Procedures, com menos dados transferidos.',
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
    },
  },
  en: {
    section: {
      eyebrow: 'Architecture and optimisation',
      title: 'An architecture designed for dense data',
      description:
        'Well-defined layers, computation close to the database and a supported delivery. Go deeper into each decision without losing sight of the whole.',
      tabsLabel: 'Architecture sections',
      flowLabels: {
        title: 'Platform data flow',
        description:
          'Four-step diagram: .mdb files, SQL Server, REST API in C# .NET 10 and Vue.js 3 interface.',
        listLabel: 'Platform data flow',
      },
    },
    flowSteps: [
      { title: 'Legacy .mdb files', subtitle: 'Legacy data' },
      { title: 'SQL Server', subtitle: 'Persistence and T-SQL' },
      { title: 'REST API', subtitle: 'C# .NET 10' },
      { title: 'Vue.js 3', subtitle: 'Interface' },
    ],
    tabs: [
      {
        id: 'fluxo',
        label: 'Flow and layers',
        title: 'From import to reading, in layers',
        description:
          'Each layer has a clear responsibility. Data enters through controlled import, is persisted in SQL Server and is exposed by a REST API that serves the Vue.js 3 interface.',
        layers: [
          {
            title: 'Import of .mdb files',
            description: 'Controlled reading of legacy data, with normalisation and upsert.',
          },
          {
            title: 'SQL Server database',
            description: 'Centralised relational model and aggregations prepared for queries.',
          },
          {
            title: 'REST API in C# .NET 10',
            description:
              'Controllers, business and import services, DTOs and data access with Entity Framework Core.',
          },
          {
            title: 'Vue.js 3 interface',
            description: 'Light dashboards and filters, focused on reading and comparison.',
          },
        ],
        pointsTitle: 'Separation of concerns',
        points: [
          {
            strong: 'REST controllers',
            text: 'expose only what is needed and delegate business rules.',
          },
          {
            strong: 'Business and import services',
            text: 'isolate processing, validation and upsert.',
          },
          {
            strong: 'Models and DTOs',
            text: 'reduce traffic and avoid exposing internal structures.',
          },
          {
            strong: 'Data access',
            text: 'centralised with Entity Framework Core.',
          },
        ],
      },
      {
        id: 'otimizacao',
        label: 'Stored Procedures',
        title: 'Heavy computation close to the data',
        description:
          'Complex aggregations moved away from LINQ through the API and into T-SQL Stored Procedures, executed directly in SQL Server.',
        pointsTitle: 'What changed',
        points: [
          {
            strong: 'CNA aggregations',
            text: 'resolved in T-SQL, over already indexed data.',
          },
          {
            strong: 'Influence schools',
            text: 'and candidate-loss analysis in dedicated procedures.',
          },
          {
            strong: 'Less transferred volume',
            text: 'between the database, the API and the interface.',
          },
          {
            strong: 'Predictable responses',
            text: 'even in dense queries with many filters.',
          },
        ],
        callout: {
          title: 'Result',
          text: 'Response times cut from seconds to milliseconds, with less pressure on the API and a smoother analysis experience.',
        },
      },
      {
        id: 'qualidade',
        label: 'Quality and delivery',
        title: 'Quality and collaboration from the start',
        description:
          'Agile development with continuous review, technical validation and integration with the STSI team.',
        practices: [
          {
            title: 'Code review',
            description: 'Version control with review before integration.',
          },
          {
            title: 'API validation',
            description: 'Verified contracts and consistent responses for the frontend.',
          },
          {
            title: 'Tests with Vitest',
            description: 'Unit tests on the frontend to protect key behaviours.',
          },
          {
            title: 'Containers, orchestration and CI/CD',
            description:
              'Transition to STSI infrastructure with containerised environments and continuous integration and delivery.',
          },
        ],
      },
    ],
    challenges: {
      title: 'Technical challenges overcome',
      description:
        'One-off solutions that reduced operational fragility and kept the platform simple to evolve.',
      items: [
        {
          title: 'Irregular legacy data',
          description:
            'Null values, inconsistent types and duplicate records handled with normalisation and upsert.',
        },
        {
          title: 'Dense statistical queries',
          description:
            'Complex aggregations moved to Stored Procedures, with less data transferred.',
        },
        {
          title: 'Slow imports',
          description:
            'Asynchronous processing with safe cancellation and status feedback that does not block the interface.',
        },
        {
          title: 'Changing needs',
          description:
            'Routes and features activated by configuration, with no need to recompile the application.',
        },
      ],
    },
  },
}

const content = localized(messages)

export const architectureSection = computed(() => content.value.section)
export const flowSteps = computed(() => content.value.flowSteps)
export const architectureTabs = computed(() => content.value.tabs)
export const architectureChallenges = computed(() => content.value.challenges)
