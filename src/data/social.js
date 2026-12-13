import { localized } from '../composables/useLocale'

const messages = {
  pt: {
    linksLabel: 'Ligações externas',
    items: [
      {
        key: 'linkedin',
        icon: 'linkedin',
        label: 'LinkedIn de Carlos Barreiro',
        url: 'https://www.linkedin.com/in/barreirocarlos/',
      },
      {
        key: 'github',
        icon: 'github',
        label: 'GitHub de Carlos Barreiro',
        url: 'https://github.com/BarreiroReSird',
      },
      {
        key: 'ipcaLinkedin',
        icon: 'linkedin',
        label: 'LinkedIn do IPCA',
        url: 'https://www.linkedin.com/school/universidade-politecnica-cavado-ave/',
      },
      {
        key: 'ipcaSite',
        icon: 'globe',
        label: 'Site do IPCA',
        url: 'https://ipca.pt/',
      },
    ],
  },
  en: {
    linksLabel: 'External links',
    items: [
      {
        key: 'linkedin',
        icon: 'linkedin',
        label: 'Carlos Barreiro on LinkedIn',
        url: 'https://www.linkedin.com/in/barreirocarlos/',
      },
      {
        key: 'github',
        icon: 'github',
        label: 'Carlos Barreiro on GitHub',
        url: 'https://github.com/BarreiroReSird',
      },
      {
        key: 'ipcaLinkedin',
        icon: 'linkedin',
        label: 'IPCA on LinkedIn',
        url: 'https://www.linkedin.com/school/universidade-politecnica-cavado-ave/',
      },
      {
        key: 'ipcaSite',
        icon: 'globe',
        label: 'IPCA website',
        url: 'https://ipca.pt/',
      },
    ],
  },
}

export const socialLinks = localized(messages)
