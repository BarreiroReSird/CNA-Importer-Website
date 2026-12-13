export const featuresSection = {
  eyebrow: 'Funcionalidades principais',
  title: 'Menos folhas de cálculo, mais leitura útil',
  description:
    'Quatro blocos funcionais cobrem o percurso completo: importar, corrigir, analisar e adaptar a plataforma sem recompilar.',
}

export const features = [
  {
    id: 'paineis',
    index: '01',
    title: 'Painéis estatísticos interativos',
    summary:
      'Leitura imediata do CNA em três níveis: visão global, institucional (IPCA) e detalhe granular por curso.',
    highlights: [
      { strong: 'Filtros por ano letivo', text: 'e fase de candidatura.' },
      { strong: 'Visão global, IPCA e por curso', text: 'numa navegação simples.' },
      { strong: 'Indicadores de vagas e colocações', text: 'com preferências e notas de corte.' },
    ],
    details: [
      'Vagas iniciais, recolocados, colocados e vagas adicionais.',
      'Distribuição das preferências da 1.ª à 6.ª opção e índice de satisfação.',
      'Notas de corte e ranking de escolas secundárias de origem.',
    ],
    detailLabel: 'Ver indicadores detalhados',
  },
  {
    id: 'taxas',
    index: '02',
    title: 'Taxas reais de ocupação',
    summary:
      'Métricas corrigidas para refletir colocações efetivadas, e não apenas preferências expressas.',
    highlights: [
      { strong: 'Cálculo automático', text: 'e determinístico das taxas de ocupação.' },
      { strong: 'Preferências vs. colocações efetivadas', text: 'com regras explícitas de correção.' },
      { strong: 'Variações por fase', text: 'e análise da perda de candidatos.' },
    ],
    details: [
      'Indicadores consistentes para órgãos de gestão e diretores de curso.',
      'Comparação entre fases sem depender de folhas de cálculo paralelas.',
    ],
    detailLabel: 'Ver critérios de análise',
  },
  {
    id: 'importacao',
    index: '03',
    title: 'Importação assíncrona e resiliente',
    summary:
      'Motor de importação de ficheiros .mdb legados sem bloquear a interface, com estado visível e cancelamento seguro.',
    highlights: [
      { strong: 'Processamento assíncrono', text: 'com cancelamento seguro.' },
      { strong: 'Tolerância a dados legados', text: 'valores nulos e tipos inconsistentes.' },
      { strong: 'Upsert', text: 'para atualizar sem duplicar registos.' },
    ],
    details: [
      'Feedback de progresso e estado sem bloquear a interface.',
      'Tratamento controlado de irregularidades nos ficheiros de origem.',
    ],
    detailLabel: 'Ver detalhes de importação',
  },
  {
    id: 'configuracao',
    index: '04',
    title: 'Funcionalidades configuráveis',
    summary:
      'Rotas e módulos controlados por configuração, sem necessidade de recompilar a aplicação.',
    highlights: [
      { strong: 'Rotas e módulos por configuração', text: 'ativados conforme o contexto.' },
      { strong: 'Suporte a dados específicos', text: 'como ETeSP.' },
      { strong: 'Evolução sem recompilação', text: 'e sem implantações desnecessárias.' },
    ],
    details: [
      'Configuração centralizada por funcionalidade e por ambiente.',
      'Menor acoplamento entre a interface e as necessidades de cada ciclo.',
    ],
    detailLabel: 'Ver detalhes de configuração',
  },
]
