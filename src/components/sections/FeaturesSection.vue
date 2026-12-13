<script setup>
import { features, featuresSection } from '../../data/features'
import SectionHeader from '../ui/SectionHeader.vue'
import BaseCard from '../ui/BaseCard.vue'
import PointList from '../ui/PointList.vue'
import ExpandableItem from '../ui/ExpandableItem.vue'
</script>

<template>
  <section
    id="funcionalidades"
    class="section section--soft"
    aria-labelledby="funcionalidades-title"
  >
    <div class="container">
      <SectionHeader
        :eyebrow="featuresSection.eyebrow"
        :title="featuresSection.title"
        :description="featuresSection.description"
        title-id="funcionalidades-title"
      />

      <div class="features__grid">
        <BaseCard
          v-for="(feature, index) in features"
          :key="feature.id"
          class="feature-card"
          v-reveal="index * 90"
        >
          <template #header>
            <div class="feature__top">
              <span class="feature__index" aria-hidden="true">{{ feature.index }}</span>
              <h3 class="feature__title">{{ feature.title }}</h3>
            </div>
          </template>

          <p class="feature__summary">{{ feature.summary }}</p>

          <PointList :items="feature.highlights" dense />

          <div class="feature__expand">
            <ExpandableItem :label="feature.detailLabel">
              <ul class="feature__details">
                <li v-for="detail in feature.details" :key="detail">{{ detail }}</li>
              </ul>
            </ExpandableItem>
          </div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  align-items: start;
  gap: 1.25rem;
}

.features__grid > *,
.features__grid .feature-card {
  min-width: 0;
}

.features__grid .feature-card {
  height: auto;
}

.feature-card {
  display: flex;
  flex-direction: column;
}

.feature__top {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.feature__index {
  display: inline-grid;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  place-items: center;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
  font-size: var(--text-xs);
  font-weight: 800;
  letter-spacing: 0.04em;
}

.feature__title {
  padding-top: 0.15rem;
  font-size: var(--text-xl);
}

.feature__summary {
  margin-bottom: 1.1rem;
  font-size: var(--text-sm);
  color: var(--color-ink-soft);
}

.feature__expand {
  margin-top: auto;
}

.feature__details {
  display: grid;
  gap: 0.45rem;
  padding-top: 0.6rem;
}

.feature__details li {
  position: relative;
  padding-left: 1rem;
  font-size: var(--text-sm);
  color: var(--color-ink-soft);
}

.feature__details li::before {
  content: "";
  position: absolute;
  top: 0.62em;
  left: 0;
  width: 0.35rem;
  height: 0.35rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

@media (max-width: 800px) {
  .features__grid {
    grid-template-columns: 1fr;
  }
}
</style>
