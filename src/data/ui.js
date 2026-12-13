import { localized } from '../composables/useLocale'

const messages = {
  pt: {
    skipLink: 'Saltar para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mainNav: 'Navegação principal',
    switchLanguage: 'Mudar para inglês',
    backToTop: 'Voltar ao topo',
    footerNote: 'Apresentação pública · Sem ligações a sistemas internos',
  },
  en: {
    skipLink: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    switchLanguage: 'Switch to Portuguese',
    backToTop: 'Back to top',
    footerNote: 'Public presentation · No links to internal systems',
  },
}

export const ui = localized(messages)
