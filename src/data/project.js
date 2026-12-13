import { localized } from '../composables/useLocale'

const messages = {
  pt: {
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
        'A Plataforma de Análise Estatística do CNA foi desenvolvida no STSI do IPCA para outra área interna do instituto e centraliza a importação, o tratamento e a leitura estatística dos dados do concurso. Substitui ficheiros MS Access por fase e folhas de cálculo dispersas por um fluxo único, determinístico e rastreável.',
      primaryCta: { label: 'Explorar funcionalidades', target: 'funcionalidades' },
      secondaryCta: { label: 'Ver arquitetura', target: 'arquitetura' },
      badges: ['Vue.js 3', 'C# .NET 10', 'SQL Server', 'Dados do CNA'],
      badgesLabel: 'Tecnologias e contexto',
      panelLabel: 'Destaques da plataforma',
      panelEyebrow: 'Em resumo',
      highlights: [
        { value: 'Determinístico', label: 'Regras de negócio e cálculo estatístico direto' },
        { value: 'Centralizado', label: 'Histórico por ano letivo e fase' },
        { value: 'Rápido', label: 'Agregações densas em milissegundos' },
        { value: 'Configurável', label: 'Rotas e módulos sem recompilação' },
      ],
      panelNote:
        'Dados do CNA tratados com regras de negócio explícitas e leitura por ano letivo, fase e curso.',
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
      'Projeto desenvolvido no STSI do IPCA, com a plataforma destinada a outra área interna do instituto, sem identificação pública. Apresentação pública ao nível funcional, arquitetural e conceptual. Código-fonte, infraestrutura interna e dados institucionais não são expostos.',
    transitionNote:
      'A partir de agosto de 2026, o IPCA passa a designar-se Universidade Politécnica do Cávado e do Ave (UPCA).',
  },
  en: {
    name: 'C.N.A.Importer Project',
    platformName: 'CNA Statistical Analysis Platform',
    shortName: 'STSI · IPCA',
    context: 'Curricular internship',
    course: 'Degree in Information Systems Engineering',
    institution: 'Cávado and Ave Polytechnic Institute',
    department: 'Information Technology and Systems Services (STSI)',
    hero: {
      eyebrow: 'Curricular internship · Information Systems Engineering · STSI · IPCA',
      title: 'National Access Contest data, clear for those who decide.',
      description:
        'The CNA Statistical Analysis Platform was developed at the IPCA STSI for another internal area of the institute and centralises the import, processing and statistical reading of contest data. It replaces per-phase MS Access files and scattered spreadsheets with a single, deterministic and traceable flow.',
      primaryCta: { label: 'Explore features', target: 'funcionalidades' },
      secondaryCta: { label: 'View architecture', target: 'arquitetura' },
      badges: ['Vue.js 3', 'C# .NET 10', 'SQL Server', 'CNA data'],
      badgesLabel: 'Technologies and context',
      panelLabel: 'Platform highlights',
      panelEyebrow: 'In short',
      highlights: [
        { value: 'Deterministic', label: 'Explicit business rules and direct statistical computation' },
        { value: 'Centralised', label: 'History by school year and phase' },
        { value: 'Fast', label: 'Dense aggregations in milliseconds' },
        { value: 'Configurable', label: 'Routes and modules with no recompiling' },
      ],
      panelNote:
        'CNA data handled with explicit business rules and read by school year, phase and course.',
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
      'Project developed at the IPCA STSI, with the platform destined for another internal area of the institute, without public identification. Public presentation at the functional, architectural and conceptual level. Source code, internal infrastructure and institutional data are not disclosed.',
    transitionNote:
      'From August 2026, IPCA adopts the designation Cávado and Ave Polytechnic University (UPCA).',
  },
}

export const project = localized(messages)
