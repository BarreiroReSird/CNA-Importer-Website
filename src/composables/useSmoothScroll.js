export function useSmoothScroll(fallbackOffset = 88) {
  function getOffset() {
    const header = document.querySelector('[data-site-header]')

    return header ? header.getBoundingClientRect().height + 12 : fallbackOffset
  }

  function scrollToSection(id) {
    const target = document.getElementById(id)

    if (!target) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const top =
      window.scrollY + target.getBoundingClientRect().top - getOffset()

    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })

    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1')
    }

    target.focus({ preventScroll: true })
  }

  function onNavClick(id, event) {
    event?.preventDefault()
    scrollToSection(id)
  }

  return { scrollToSection, onNavClick }
}
