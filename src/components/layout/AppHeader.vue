<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { navigation } from '../../data/navigation'
import { project } from '../../data/project'
import { ui } from '../../data/ui'
import { useLocale } from '../../composables/useLocale'
import { useScrolled } from '../../composables/useScrolled'
import { useSmoothScroll } from '../../composables/useSmoothScroll'
import { useDisclosure } from '../../composables/useDisclosure'
import SocialLinks from './SocialLinks.vue'

const { isScrolled } = useScrolled()
const { onNavClick } = useSmoothScroll()
const { isOpen, close, toggle } = useDisclosure()
const { locale, toggleLocale } = useLocale()

const navId = 'primary-navigation'
const toggleButton = ref(null)
const headerEl = ref(null)
let mediaQuery = null

function goTo(id, event) {
  onNavClick(id, event)
  close()
}

function onKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    close()
    toggleButton.value?.focus()
  }
}

function onDocumentClick(event) {
  if (!isOpen.value) return
  if (headerEl.value && !headerEl.value.contains(event.target)) {
    close()
  }
}

function onMediaChange(event) {
  if (!event.matches) close()
}

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 820px)')
  mediaQuery.addEventListener('change', onMediaChange)
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onDocumentClick)
})

onUnmounted(() => {
  mediaQuery?.removeEventListener('change', onMediaChange)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onDocumentClick)
})
</script>

<template>
  <header
    ref="headerEl"
    class="header"
    :class="{ 'header--scrolled': isScrolled }"
    data-site-header
  >
    <div class="container header__inner">
      <a class="brand" href="#inicio" @click="goTo('inicio', $event)">
        <span class="brand__mark" aria-hidden="true">CNAI</span>
        <span class="brand__text">
          <span class="brand__name">{{ project.name }}</span>
          <span class="brand__meta">{{ project.shortName }}</span>
        </span>
      </a>

      <nav
        :id="navId"
        class="nav"
        :class="{ 'nav--open': isOpen }"
        :aria-label="ui.mainNav"
      >
        <a
          v-for="item in navigation"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav__link"
          @click="goTo(item.id, $event)"
        >
          {{ item.label }}
        </a>
        <SocialLinks variant="light" class="nav__social" />
      </nav>

      <div class="header__actions">
        <SocialLinks variant="light" class="header__social" />
        <button
          type="button"
          class="locale-toggle"
          :aria-label="ui.switchLanguage"
          :lang="locale === 'pt' ? 'en' : 'pt-PT'"
          @click="toggleLocale"
        >
          {{ locale === 'pt' ? 'EN' : 'PT' }}
        </button>
        <button
          ref="toggleButton"
          type="button"
          class="nav-toggle"
          :class="{ 'nav-toggle--open': isOpen }"
          :aria-expanded="isOpen"
          :aria-label="isOpen ? ui.closeMenu : ui.openMenu"
          :aria-controls="navId"
          @click="toggle"
        >
          <span class="nav-toggle__bars" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  padding-top: env(safe-area-inset-top);
  border-bottom: 1px solid transparent;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease;
}

.header--scrolled {
  border-bottom-color: var(--color-line);
  box-shadow: var(--shadow-sm);
}

.header__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, auto) minmax(0, 1fr);
  min-width: 0;
  min-height: var(--header-height);
  align-items: center;
  gap: 1.5rem;
}

.brand {
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 0.7rem;
  justify-self: start;
  text-decoration: none;
}

.brand__mark {
  display: grid;
  width: 2.6rem;
  height: 2.6rem;
  place-items: center;
  border-radius: 10px;
  background: var(--color-bg-deep);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.brand__text {
  display: flex;
  min-width: 0;
  flex-direction: column;
  line-height: 1.2;
}

.brand__name {
  overflow: hidden;
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand__meta {
  color: var(--color-muted);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.header__actions {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 0.5rem;
}

.header__social {
  align-self: center;
}

.locale-toggle {
  padding: 0.45rem 0.7rem;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink-soft);
  font: inherit;
  font-size: var(--text-sm);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    color 150ms ease,
    transform 150ms ease;
}

.locale-toggle:hover {
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
  transform: translateY(-1px);
}

.locale-toggle:active {
  transform: translateY(0);
}

.locale-toggle:focus-visible,
.nav-toggle:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.nav-toggle {
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-ink);
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease,
    color 150ms ease;
}

.nav-toggle:hover {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
}

.nav-toggle__bars {
  display: inline-flex;
  width: 1.25rem;
  flex-direction: column;
  gap: 4px;
}

.nav-toggle__bars > span {
  display: block;
  width: 100%;
  height: 2px;
  border-radius: var(--radius-pill);
  background: currentColor;
  transform-origin: center;
  transition:
    transform 180ms ease,
    opacity 150ms ease;
}

.nav-toggle--open .nav-toggle__bars > span:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.nav-toggle--open .nav-toggle__bars > span:nth-child(2) {
  opacity: 0;
}

.nav-toggle--open .nav-toggle__bars > span:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

.nav {
  display: flex;
  min-width: 0;
  justify-self: center;
  gap: 0.15rem;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.nav::-webkit-scrollbar {
  display: none;
}

.nav__link {
  flex-shrink: 0;
  padding: 0.45rem 0.7rem;
  border-radius: var(--radius-pill);
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 150ms ease,
    color 150ms ease,
    transform 120ms ease;
}

.nav__link:hover {
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
}

.nav__link:active {
  transform: scale(0.98);
}

.nav__social {
  display: none;
}

@media (max-width: 820px) {
  .header__inner {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding-block: 0.55rem;
  }

  .brand {
    flex: 1 1 auto;
  }

  .brand__text {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }

  .nav-toggle {
    display: inline-flex;
  }

  .nav {
    position: fixed;
    top: calc(var(--header-height) + env(safe-area-inset-top));
    left: 0;
    z-index: 49;
    display: none;
    flex-direction: column;
    gap: 0.25rem;
    width: 100vw;
    max-height: calc(100vh - var(--header-height));
    max-height: calc(100dvh - var(--header-height));
    padding: 0.7rem 0 0.9rem;
    border-bottom: 1px solid var(--color-line);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior-y: contain;
  }

  .nav--open {
    display: flex;
  }

  .nav__link {
    width: 100%;
    padding: 0.8rem 0.9rem;
    border-radius: var(--radius-sm);
    font-size: var(--text-base);
    text-align: right;
  }

  .nav__social {
    display: flex;
    justify-content: flex-end;
    margin-top: 0.4rem;
    padding: 0.9rem 0.9rem 0.2rem;
    border-top: 1px solid var(--color-line);
  }
}

@media (max-width: 820px) {
  .header__social {
    display: none;
  }
}

@media (max-width: 640px) {
  .header__actions {
    gap: 0.35rem;
  }
}

@media (max-width: 380px) {
  .brand {
    gap: 0.55rem;
  }

  .brand__mark {
    width: 2.2rem;
    height: 2.2rem;
    font-size: 0.66rem;
  }

  .brand__name {
    font-size: 0.82rem;
  }

  .brand__meta {
    font-size: 0.68rem;
  }

  .nav-toggle {
    width: 2.5rem;
    height: 2.5rem;
  }
}

/* Larger, easier-to-target navigation on big screens and Smart TVs. */
@media (min-width: 1600px) {
  .nav__link {
    padding: 0.6rem 0.95rem;
    font-size: 1rem;
  }

  .brand__mark {
    width: 3rem;
    height: 3rem;
    font-size: 0.8rem;
  }
}
</style>
