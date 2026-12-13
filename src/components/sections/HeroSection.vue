<script setup>
import { computed } from 'vue'
import { project } from '../../data/project'
import { useSmoothScroll } from '../../composables/useSmoothScroll'
import Badge from '../ui/Badge.vue'

const hero = computed(() => project.value.hero)
const { onNavClick } = useSmoothScroll()
</script>

<template>
  <section id="inicio" class="hero" aria-labelledby="hero-title">
    <div class="container hero__inner">
      <div class="hero__content" v-reveal>
        <p class="eyebrow">{{ hero.eyebrow }}</p>
        <h1 id="hero-title" class="hero__title">{{ hero.title }}</h1>
        <p class="hero__description">{{ hero.description }}</p>

        <div class="hero__actions">
          <a
            class="hero__button hero__button--primary"
            :href="`#${hero.primaryCta.target}`"
            @click="onNavClick(hero.primaryCta.target, $event)"
          >
            {{ hero.primaryCta.label }}
            <span aria-hidden="true">↓</span>
          </a>
          <a
            class="hero__button hero__button--secondary"
            :href="`#${hero.secondaryCta.target}`"
            @click="onNavClick(hero.secondaryCta.target, $event)"
          >
            {{ hero.secondaryCta.label }}
          </a>
        </div>

        <ul class="hero__badges" :aria-label="hero.badgesLabel">
          <li v-for="badge in hero.badges" :key="badge">
            <Badge :label="badge" tone="neutral" />
          </li>
        </ul>
      </div>

      <aside class="hero__panel" :aria-label="hero.panelLabel" v-reveal="140">
        <p class="hero__panel-eyebrow">{{ hero.panelEyebrow }}</p>
        <ul class="hero__highlights">
          <li v-for="highlight in hero.highlights" :key="highlight.value" class="hero__highlight">
            <span class="hero__value">{{ highlight.value }}</span>
            <span class="hero__label">{{ highlight.label }}</span>
          </li>
        </ul>
        <p class="hero__panel-note">
          {{ hero.panelNote }}
        </p>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: clip;
  padding-block: clamp(3rem, 2rem + 4vw, 5.5rem);
  background:
    radial-gradient(circle at 88% 8%, rgba(11, 107, 138, 0.1), transparent 34%),
    radial-gradient(circle at 4% 92%, rgba(180, 83, 9, 0.05), transparent 28%),
    var(--color-bg);
  border-bottom: 1px solid var(--color-line);
}

.hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.75fr);
  align-items: center;
  gap: clamp(2rem, 1rem + 4vw, 4.5rem);
}

.hero__content {
  min-width: 0;
}

.hero__title {
  max-width: 17ch;
  font-size: var(--text-3xl);
}

.hero__description {
  max-width: 46rem;
  margin-top: 1.2rem;
  font-size: var(--text-lg);
  color: var(--color-ink-soft);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.8rem;
}

.hero__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.25rem;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  font-size: var(--text-sm);
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms ease;
}

.hero__button:hover {
  transform: translateY(-1px);
}

.hero__button:active {
  transform: translateY(0);
}

.hero__button--primary {
  background: var(--color-bg-deep);
  color: #ffffff;
}

.hero__button--primary:hover {
  background: var(--color-accent-strong);
}

.hero__button--secondary {
  border-color: var(--color-line-strong);
  background: var(--color-surface);
  color: var(--color-ink);
}

.hero__button--secondary:hover {
  border-color: var(--color-accent);
  color: var(--color-accent-strong);
}

.hero__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1.6rem;
}

.hero__panel {
  min-width: 0;
  padding: clamp(1.15rem, 1rem + 1vw, 1.75rem);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-lg);
  background:
    linear-gradient(160deg, #0c3555 0%, #0b2b47 62%, #0a243c 100%);
  box-shadow: var(--shadow-md);
  color: #dce9f2;
}

.hero__panel-eyebrow {
  margin-bottom: 1rem;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8fd0e6;
}

.hero__highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.hero__highlight {
  padding-top: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.hero__value {
  display: block;
  color: #ffffff;
  font-size: var(--text-lg);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.hero__label {
  display: block;
  margin-top: 0.2rem;
  font-size: var(--text-xs);
  line-height: 1.5;
  color: #a9c6d9;
}

.hero__panel-note {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font-size: var(--text-xs);
  line-height: 1.6;
  color: #a9c6d9;
}

@media (max-width: 1024px) {
  .hero__inner {
    grid-template-columns: 1fr;
  }

  .hero__title {
    max-width: 22ch;
  }

  .hero__highlights {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  }
}

@media (max-width: 480px) {
  .hero__highlights {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 380px) {
  .hero__actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero__button {
    width: 100%;
  }

  .hero__badges {
    gap: 0.35rem;
  }
}

@media (max-height: 500px) and (orientation: landscape) {
  .hero {
    padding-block: clamp(1.75rem, 1.2rem + 3vh, 3rem);
  }
}
</style>
