import { computed } from 'vue'
import { localized } from '../composables/useLocale'

const messages = {
  pt: {
    eyebrow: 'Funcionalidades principais',
    title: 'Menos folhas de cálculo, mais leitura útil',
    description:
      'Quatro blocos funcionais cobrem o percurso completo: importar, corrigir, analisar e adaptar a plataforma sem recompilar.',
    features: [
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
    ],
  },
  en: {
    eyebrow: 'Key features',
    title: 'Less spreadsheets, more useful insight',
    description:
      'Four functional blocks cover the full journey: import, correct, analyse and adapt the platform without recompiling it.',
    features: [
      {
        id: 'paineis',
        index: '01',
        title: 'Interactive statistical dashboards',
        summary:
          'An immediate overview of the CNA at three levels: overall view, institutional (IPCA) and granular detail by course.',
        highlights: [
          { strong: 'Filters by school year', text: 'and application phase.' },
          { strong: 'Overall, IPCA and per-course views', text: 'in a simple navigation.' },
          { strong: 'Seat and placement indicators', text: 'with preferences and cut-off scores.' },
        ],
        details: [
          'Initial seats, reallocated seats, placed candidates and additional seats.',
          'Distribution of preferences from the 1st to the 6th choice and satisfaction index.',
          'Cut-off scores and ranking of secondary schools of origin.',
        ],
        detailLabel: 'See detailed indicators',
      },
      {
        id: 'taxas',
        index: '02',
        title: 'Real occupancy rates',
        summary:
          'Metrics corrected to reflect confirmed placements, not just expressed preferences.',
        highlights: [
          { strong: 'Automatic', text: 'and deterministic computation of occupancy rates.' },
          { strong: 'Preferences vs. confirmed placements', text: 'with explicit correction rules.' },
          { strong: 'Variations by phase', text: 'and analysis of candidate loss.' },
        ],
        details: [
          'Consistent indicators for management bodies and course directors.',
          'Comparison between phases without relying on parallel spreadsheets.',
        ],
        detailLabel: 'See analysis criteria',
      },
      {
        id: 'importacao',
        index: '03',
        title: 'Asynchronous and resilient import',
        summary:
          'Import engine for legacy .mdb files that never blocks the interface, with visible status and safe cancellation.',
        highlights: [
          { strong: 'Asynchronous processing', text: 'with safe cancellation.' },
          { strong: 'Tolerance for legacy data', text: 'null values and inconsistent types.' },
          { strong: 'Upsert', text: 'to update without duplicating records.' },
        ],
        details: [
          'Progress and status feedback without blocking the interface.',
          'Controlled handling of irregularities in source files.',
        ],
        detailLabel: 'See import details',
      },
      {
        id: 'configuracao',
        index: '04',
        title: 'Configurable features',
        summary:
          'Routes and modules controlled by configuration, with no need to recompile the application.',
        highlights: [
          { strong: 'Routes and modules by configuration', text: 'activated per context.' },
          { strong: 'Support for specific data', text: 'such as ETeSP.' },
          { strong: 'Evolution without recompiling', text: 'and without unnecessary deployments.' },
        ],
        details: [
          'Centralised configuration per feature and per environment.',
          'Less coupling between the interface and the needs of each cycle.',
        ],
        detailLabel: 'See configuration details',
      },
    ],
  },
}

const content = localized(messages)

export const featuresSection = computed(() => {
  const { eyebrow, title, description } = content.value
  return { eyebrow, title, description }
})

export const features = computed(() => content.value.features)
