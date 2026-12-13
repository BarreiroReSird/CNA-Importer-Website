<script setup>
import { computed } from 'vue'
import { overview } from '../../data/overview'
import SectionHeader from '../ui/SectionHeader.vue'
import BaseCard from '../ui/BaseCard.vue'
import PointList from '../ui/PointList.vue'

const problem = computed(() => overview.value.problem)
const solution = computed(() => overview.value.solution)
const principles = computed(() => overview.value.principles)
</script>

<template>
  <section id="contexto" class="section" aria-labelledby="contexto-title">
    <div class="container">
      <SectionHeader
        :eyebrow="overview.eyebrow"
        :title="overview.title"
        :description="overview.description"
        title-id="contexto-title"
      />

      <div class="overview__grid">
        <BaseCard tone="soft" v-reveal>
          <template #header>
            <span class="overview__tag overview__tag--warning">{{ overview.beforeLabel }}</span>
            <h3 class="overview__card-title">{{ problem.title }}</h3>
            <p class="overview__card-intro">{{ problem.intro }}</p>
          </template>
          <PointList :items="problem.points" tone="warning" />
        </BaseCard>

        <BaseCard tone="accent" v-reveal="90">
          <template #header>
            <span class="overview__tag overview__tag--accent">{{ overview.afterLabel }}</span>
            <h3 class="overview__card-title">{{ solution.title }}</h3>
            <p class="overview__card-intro">{{ solution.intro }}</p>
          </template>
          <PointList :items="solution.points" tone="accent" />
        </BaseCard>
      </div>

      <ul class="principles" :aria-label="overview.principlesLabel">
        <li
          v-for="(principle, index) in principles"
          :key="principle.label"
          class="principle"
          v-reveal="index * 70"
        >
          <span class="principle__dot" aria-hidden="true"></span>
          <p class="principle__label">{{ principle.label }}</p>
          <p class="principle__description">{{ principle.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.overview__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.overview__grid > *,
.principles > * {
  min-width: 0;
}

.overview__tag {
  display: inline-block;
  margin-bottom: 0.7rem;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.overview__tag--warning {
  background: var(--color-highlight-soft);
  color: var(--color-highlight);
}

.overview__tag--accent {
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
}

.overview__card-title {
  font-size: var(--text-xl);
}

.overview__card-intro {
  margin-top: 0.3rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.principles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: 1rem;
  margin-top: 2rem;
  padding: 1.25rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.principle {
  padding-inline: 0.35rem;
}

.principle__dot {
  display: block;
  width: 0.5rem;
  height: 0.5rem;
  margin-bottom: 0.55rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.principle__label {
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 700;
}

.principle__description {
  margin-top: 0.2rem;
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-muted);
}

@media (max-width: 900px) {
  .overview__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .overview__grid {
    grid-template-columns: 1fr;
  }
}
</style>
