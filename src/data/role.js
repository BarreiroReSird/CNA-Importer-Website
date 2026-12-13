import { localized } from '../composables/useLocale'

const messages = {
  pt: {
    eyebrow: 'Papel no projeto e impacto',
    title: 'Uma ferramenta de apoio à decisão, construída em equipa',
    description:
      'Desenvolvido em contexto de estágio no STSI do IPCA, o projeto teve a estrutura geral do monorepo definida em conjunto por Carlos Barreiro e Júlio Pereira. O backend ficou integralmente a cargo de Carlos Barreiro, enquanto o frontend foi desenvolvido em colaboração paritária entre ambos.',
    roles: [
      {
        label: 'Arquitetura geral',
        badge: 'Decisão conjunta',
        tone: 'neutral',
        description:
          'Organização do monorepo, das aplicações e das convenções técnicas que ligam o backend ao frontend.',
        points: ['Monorepo e organização de aplicações', 'Convenções e integração entre camadas'],
      },
      {
        label: 'Backend',
        badge: 'Individual',
        tone: 'accent',
        description:
          'API REST, base de dados, serviços de importação e otimização das consultas estatísticas.',
        points: ['API e camada de serviços', 'Modelo de dados e importação', 'Stored Procedures e desempenho'],
      },
      {
        label: 'Frontend',
        badge: 'Partilhado',
        tone: 'neutral',
        description:
          'Arquitetura da interface, painéis estatísticos, filtros e integração com a API.',
        points: ['Estrutura do frontend', 'Painéis e filtros em Vue.js 3', 'Integração e revisão contínua'],
      },
    ],
    impactLabel: 'Impacto da plataforma',
    stackLabel: 'Tecnologias principais',
    supervision: {
      title: 'Orientação',
      name: 'Engenheiro Luís Mendonça',
      description: 'Acompanhamento técnico ao longo de todo o desenvolvimento.',
    },
    team: {
      label: 'Equipa e orientação',
      members: [
        {
          name: 'Carlos Barreiro',
          role: 'Programador · Licenciado em Engenharia de Sistemas Informáticos',
        },
        {
          name: 'Júlio Pereira',
          role: 'Programador · Licenciado em Engenharia Informática Médica',
        },
        {
          name: 'Luís Mendonça',
          role: 'Orientador de Estágio · Diretor do STSI',
        },
      ],
    },
    impacts: [
      {
        title: 'Decisão mais rápida',
        description: 'Painéis claros para órgãos de gestão e diretores de curso.',
      },
      {
        title: 'Maior exatidão',
        description: 'Taxas reais de ocupação e regras determinísticas reduzem leituras ambíguas.',
      },
      {
        title: 'Histórico centralizado',
        description: 'Dados por ano letivo e fase num único local, com rastreabilidade.',
      },
    ],
    closing:
      'O Projeto C.N.A.Importer transforma um processo manual e disperso numa base de análise comum, destinada a outra área interna do IPCA e pronta para evoluir com as suas necessidades. A revisão, a integração e a passagem a produção foram apoiadas pela equipa técnica do STSI.',
  },
  en: {
    eyebrow: 'Role in the project and impact',
    title: 'A decision-support tool, built as a team',
    description:
      'Developed during an internship at the IPCA STSI, the project had its overall monorepo structure defined jointly by Carlos Barreiro and Júlio Pereira. The backend was fully handled by Carlos Barreiro, while the frontend was developed in equal partnership between the two.',
    roles: [
      {
        label: 'Overall architecture',
        badge: 'Joint decision',
        tone: 'neutral',
        description:
          'Organisation of the monorepo, the applications and the technical conventions that connect the backend to the frontend.',
        points: ['Monorepo and application organisation', 'Conventions and integration between layers'],
      },
      {
        label: 'Backend',
        badge: 'Individual',
        tone: 'accent',
        description:
          'REST API, database, import services and optimisation of statistical queries.',
        points: ['API and service layer', 'Data model and import', 'Stored Procedures and performance'],
      },
      {
        label: 'Frontend',
        badge: 'Shared',
        tone: 'neutral',
        description:
          'Interface architecture, statistical dashboards, filters and API integration.',
        points: ['Frontend structure', 'Dashboards and filters in Vue.js 3', 'Integration and continuous review'],
      },
    ],
    impactLabel: 'Platform impact',
    stackLabel: 'Key technologies',
    supervision: {
      title: 'Supervision',
      name: 'Engineer Luís Mendonça',
      description: 'Technical guidance throughout the entire development process.',
    },
    team: {
      label: 'Team and supervision',
      members: [
        {
          name: 'Carlos Barreiro',
          role: 'Developer · Degree in Information Systems Engineering',
        },
        {
          name: 'Júlio Pereira',
          role: 'Developer · Degree in Medical Informatics Engineering',
        },
        {
          name: 'Luís Mendonça',
          role: 'Internship supervisor · STSI Director',
        },
      ],
    },
    impacts: [
      {
        title: 'Faster decisions',
        description: 'Clear dashboards for management bodies and course directors.',
      },
      {
        title: 'Greater accuracy',
        description: 'Real occupancy rates and deterministic rules reduce ambiguous readings.',
      },
      {
        title: 'Centralised history',
        description: 'Data by school year and phase in a single place, with traceability.',
      },
    ],
    closing:
      'The C.N.A.Importer Project turns a manual and scattered process into a shared analytical base, intended for another internal area of IPCA and ready to evolve with its needs. Review, integration and the move to production were supported by the STSI technical team.',
  },
}

export const roleSection = localized(messages)
