import { computed, ref } from 'vue'

export const LOCALES = {
  pt: 'pt-PT',
  en: 'en',
}

const locale = ref('pt')

function applyDocumentLang() {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = LOCALES[locale.value] ?? LOCALES.pt
  }
}

applyDocumentLang()

export function localized(messages) {
  return computed(() => messages[locale.value] ?? messages.pt)
}

export function useLocale() {
  function setLocale(next) {
    if (!LOCALES[next]) return
    locale.value = next
    applyDocumentLang()
  }

  function toggleLocale() {
    setLocale(locale.value === 'pt' ? 'en' : 'pt')
  }

  return {
    locale,
    setLocale,
    toggleLocale,
    isPt: computed(() => locale.value === 'pt'),
  }
}
