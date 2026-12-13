const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function observe(el, delay) {
  if (typeof delay === 'number' && delay > 0) {
    el.style.setProperty('--reveal-delay', `${delay}ms`)
  }

  if (
    typeof IntersectionObserver === 'undefined' ||
    window.matchMedia(REDUCED_MOTION).matches
  ) {
    return
  }

  el.classList.add('reveal')

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible')
          io.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
  )

  io.observe(el)
  el.__revealObserver = io
}

export const vReveal = {
  mounted(el, binding) {
    observe(el, binding.value)
  },
  unmounted(el) {
    el.__revealObserver?.disconnect()
    el.classList.remove('reveal', 'reveal--visible')
    el.style.removeProperty('--reveal-delay')
  },
}
