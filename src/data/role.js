export const roleSection = {
  eyebrow: 'Papel no projeto e impacto',
  title: 'Uma ferramenta de apoio à decisão, construída em equipa',
  description:
    'O backend foi desenvolvido individualmente; a conceção arquitetural e o frontend foram partilhados com uma colega de estágio. O resultado é uma plataforma pensada para leitura rápida, exatidão e histórico centralizado.',
  roles: [
    {
      label: 'Backend',
      badge: 'Individual',
      description:
        'API REST, base de dados e serviços de importação, incluindo a otimização das consultas estatísticas.',
      points: ['API e camada de serviços', 'Modelo de dados e importação', 'Stored Procedures e desempenho'],
    },
    {
      label: 'Arquitetura e frontend',
      badge: 'Partilhado',
      description:
        'Conceção arquitetural e interface desenvolvidas em conjunto com colega de estágio.',
      points: ['Estrutura de camadas', 'Painéis e filtros em Vue.js 3', 'Revisão e integração contínua'],
    },
  ],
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
    'O projeto transforma um processo manual e disperso numa base de análise comum, pronta para evoluir com as necessidades do STSI do IPCA.',
}
