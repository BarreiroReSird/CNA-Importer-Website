export const roleSection = {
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
    'O Projeto C.N.A.Importer transforma um processo manual e disperso numa base de análise comum, pronta para evoluir com as necessidades do departamento do IPCA que a utiliza.',
}
