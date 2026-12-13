export const overview = {
  eyebrow: 'Contexto e propósito',
  title: 'Do processo manual a uma base centralizada',
  description:
    'O tratamento dos dados do CNA dependia de ficheiros cumulativos MS Access por fase e de folhas de cálculo. O objetivo foi substituir esse fluxo disperso por uma plataforma web única, pensada para um departamento do IPCA, partindo de uma prova de conceito inicial reestruturada e expandida.',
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
}
