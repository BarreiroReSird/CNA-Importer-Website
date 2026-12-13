import { localized } from '../composables/useLocale'

const messages = {
  pt: [
    { id: 'contexto', label: 'Contexto' },
    { id: 'funcionalidades', label: 'Funcionalidades' },
    { id: 'arquitetura', label: 'Arquitetura' },
    { id: 'projeto', label: 'Papel e impacto' },
  ],
  en: [
    { id: 'contexto', label: 'Overview' },
    { id: 'funcionalidades', label: 'Features' },
    { id: 'arquitetura', label: 'Architecture' },
    { id: 'projeto', label: 'Role & impact' },
  ],
}

export const navigation = localized(messages)
