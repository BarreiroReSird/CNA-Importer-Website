<script setup>
import { navigation } from '../../data/navigation'
import { useScrolled } from '../../composables/useScrolled'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const { isScrolled } = useScrolled()
const { onNavClick } = useSmoothScroll()
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }" data-site-header>
    <div class="container header__inner">
      <a class="brand" href="#inicio" @click="onNavClick('inicio', $event)">
        <span class="brand__mark" aria-hidden="true">CNA</span>
        <span class="brand__text">
          <span class="brand__name">Análise Estatística</span>
          <span class="brand__meta">STSI · IPCA</span>
        </span>
      </a>

      <nav class="nav" aria-label="Navegação principal">
        <a
          v-for="item in navigation"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav__link"
          @click="onNavClick(item.id, $event)"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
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
  display: flex;
  min-height: var(--header-height);
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.7rem;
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
  flex-direction: column;
  line-height: 1.2;
}

.brand__name {
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 700;
}

.brand__meta {
  color: var(--color-muted);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.nav {
  display: flex;
  gap: 0.15rem;
  overflow-x: auto;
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
    color 150ms ease;
}

.nav__link:hover {
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
}

@media (max-width: 720px) {
  .header__inner {
    flex-direction: column;
    align-items: stretch;
    gap: 0.35rem;
    padding-block: 0.55rem;
  }

  .brand__text {
    flex-direction: row;
    align-items: baseline;
    gap: 0.45rem;
  }

  .nav {
    margin-inline: -0.25rem;
    padding-bottom: 0.15rem;
  }
}
</style>
