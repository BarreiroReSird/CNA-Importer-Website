export const project = {
  name: 'Projeto C.N.A.Importer',
  platformName: 'Plataforma de Análise Estatística do CNA',
  shortName: 'STSI · IPCA',
  context: 'Estágio curricular',
  course: 'Licenciatura em Engenharia de Sistemas Informáticos',
  institution: 'Instituto Politécnico do Cávado e do Ave',
  department: 'Serviços de Tecnologias e Sistemas de Informação (STSI)',
  hero: {
    eyebrow: 'Estágio curricular · Engenharia de Sistemas Informáticos · STSI · IPCA',
    title: 'Os dados do Concurso Nacional de Acesso, claros para quem decide.',
    description:
      'A Plataforma de Análise Estatística do CNA foi pensada para um departamento do IPCA e centraliza a importação, o tratamento e a leitura estatística dos dados do concurso. Substitui ficheiros MS Access por fase e folhas de cálculo dispersas por um fluxo único, determinístico e rastreável.',
    primaryCta: { label: 'Explorar funcionalidades', target: 'funcionalidades' },
    secondaryCta: { label: 'Ver arquitetura', target: 'arquitetura' },
    badges: ['Vue.js 3', 'C# .NET 10', 'SQL Server', 'Dados do CNA'],
    highlights: [
      { value: 'Determinístico', label: 'Regras de negócio e cálculo estatístico direto' },
      { value: 'Centralizado', label: 'Histórico por ano letivo e fase' },
      { value: 'Rápido', label: 'Agregações densas em milissegundos' },
      { value: 'Configurável', label: 'Rotas e módulos sem recompilação' },
    ],
  },
  stack: [
    'Vue.js 3',
    'C# .NET 10',
    'Entity Framework Core',
    'SQL Server',
    'T-SQL',
    'Docker',
    'Git',
    'Vitest',
  ],
  publicNote:
    'Projeto desenvolvido no STSI do IPCA, com a plataforma destinada a um departamento do IPCA. Apresentação pública ao nível funcional, arquitetural e conceptual. Código-fonte, infraestrutura interna e dados institucionais não são expostos.',
}
