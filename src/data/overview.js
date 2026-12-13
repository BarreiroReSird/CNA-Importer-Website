import { localized } from '../composables/useLocale'

const messages = {
  pt: {
    eyebrow: 'Contexto e propósito',
    title: 'Do processo manual a uma base centralizada',
    description:
      'O tratamento dos dados do CNA dependia de ficheiros cumulativos MS Access por fase e de folhas de cálculo. O objetivo foi substituir esse fluxo disperso por uma plataforma web única, desenvolvida no STSI do IPCA para outra área interna do instituto, a partir de uma prova de conceito inicial reestruturada e expandida.',
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    principlesLabel: 'Princípios orientadores da plataforma',
    problem: {
      title: 'Ponto de partida',
      intro: 'Um processo com valor, mas difícil de manter e comparar.',
      points: [
        {
          strong: 'Ficheiros cumulativos MS Access (.mdb)',
          text: 'organizados por fase, com crescente complexidade de consolidação.',
        },
        {
          strong: 'Folhas de cálculo dispersas',
          text: 'para análise, cruzamento e comunicação de resultados.',
        },
        {
          strong: 'Trabalho manual e repetitivo',
          text: 'sujeito a erro, com pouca rastreabilidade entre anos.',
        },
        {
          strong: 'Histórico fragmentado',
          text: 'e difícil de transformar em indicadores comparáveis.',
        },
      ],
    },
    solution: {
      title: 'A plataforma',
      intro: 'Um fluxo único, desde o ficheiro de origem até ao indicador.',
      points: [
        {
          strong: 'Importação centralizada',
          text: 'de dados do CNA para uma base de dados SQL Server.',
        },
        {
          strong: 'API REST única',
          text: 'para consulta, agregação e cálculo estatístico.',
        },
        {
          strong: 'Painéis interativos',
          text: 'com filtros por ano letivo, fase de candidatura e curso.',
        },
        {
          strong: 'Prova de conceito evolutiva',
          text: 'reestruturada e expandida para responder a necessidades reais.',
        },
      ],
    },
    principles: [
      { label: 'Determinismo', description: 'Regras explícitas e resultados reproduzíveis.' },
      { label: 'Rastreabilidade', description: 'Histórico organizado por ano e fase.' },
      { label: 'Desempenho', description: 'Cálculo próximo dos dados, respostas rápidas.' },
      { label: 'Simplicidade', description: 'Interface limpa, focada na leitura.' },
    ],
  },
  en: {
    eyebrow: 'Context and purpose',
    title: 'From a manual process to a centralised data base',
    description:
      'CNA data handling relied on cumulative MS Access files per phase and on spreadsheets. The goal was to replace that scattered flow with a single web platform, developed at the IPCA STSI for another internal area of the institute, starting from an initial proof of concept that was restructured and expanded.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    principlesLabel: 'Guiding principles of the platform',
    problem: {
      title: 'Starting point',
      intro: 'A process with value, but hard to maintain and compare.',
      points: [
        {
          strong: 'Cumulative MS Access files (.mdb)',
          text: 'organised by phase, with growing consolidation complexity.',
        },
        {
          strong: 'Scattered spreadsheets',
          text: 'for analysis, cross-referencing and communication of results.',
        },
        {
          strong: 'Manual and repetitive work',
          text: 'error-prone, with little traceability between years.',
        },
        {
          strong: 'Fragmented history',
          text: 'and hard to turn into comparable indicators.',
        },
      ],
    },
    solution: {
      title: 'The platform',
      intro: 'A single flow, from source file to indicator.',
      points: [
        {
          strong: 'Centralised import',
          text: 'of CNA data into a SQL Server database.',
        },
        {
          strong: 'Single REST API',
          text: 'for queries, aggregation and statistical computation.',
        },
        {
          strong: 'Interactive dashboards',
          text: 'with filters by school year, application phase and course.',
        },
        {
          strong: 'Evolving proof of concept',
          text: 'restructured and expanded to meet real needs.',
        },
      ],
    },
    principles: [
      { label: 'Determinism', description: 'Explicit rules and reproducible results.' },
      { label: 'Traceability', description: 'History organised by year and phase.' },
      { label: 'Performance', description: 'Computation close to the data, fast responses.' },
      { label: 'Simplicity', description: 'Clean interface, focused on reading.' },
    ],
  },
}

export const overview = localized(messages)
