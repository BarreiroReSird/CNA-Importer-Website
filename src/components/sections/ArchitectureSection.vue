<script setup>
import {
  architectureSection,
  architectureTabs,
  architectureChallenges,
  flowSteps,
} from '../../data/architecture'
import { useTabs } from '../../composables/useTabs'
import SectionHeader from '../ui/SectionHeader.vue'
import TabList from '../ui/TabList.vue'
import FlowDiagram from '../ui/FlowDiagram.vue'
import BaseCard from '../ui/BaseCard.vue'
import PointList from '../ui/PointList.vue'

const { activeId, selectTab } = useTabs(architectureTabs)
</script>

<template>
  <section id="arquitetura" class="section" aria-labelledby="arquitetura-title">
    <div class="container">
      <SectionHeader
        :eyebrow="architectureSection.eyebrow"
        :title="architectureSection.title"
        :description="architectureSection.description"
        title-id="arquitetura-title"
      />

      <TabList
        class="arch__tabs"
        :tabs="architectureTabs"
        :active-id="activeId"
        :label="architectureSection.tabsLabel"
        @select="selectTab"
      />

      <div
        v-for="tab in architectureTabs"
        v-show="tab.id === activeId"
        :id="`panel-${tab.id}`"
        :key="tab.id"
        class="arch__panel"
        role="tabpanel"
        :aria-labelledby="`tab-${tab.id}`"
        tabindex="0"
      >
        <div class="arch__panel-head">
          <h3 class="arch__panel-title">{{ tab.title }}</h3>
          <p class="arch__panel-description">{{ tab.description }}</p>
        </div>

        <FlowDiagram
          v-if="tab.id === 'fluxo'"
          v-reveal
          :steps="flowSteps"
          :title="architectureSection.flowLabels.title"
          :description="architectureSection.flowLabels.description"
          :list-label="architectureSection.flowLabels.listLabel"
          class="arch__diagram"
        />

        <div v-if="tab.layers" class="layer-grid">
          <BaseCard
            v-for="(layer, index) in tab.layers"
            :key="layer.title"
            padding="compact"
            class="layer-card"
            v-reveal="index * 70"
          >
            <div class="layer-card__top">
              <span class="layer-card__index" aria-hidden="true">
                {{ index + 1 }}
              </span>
              <h4 class="layer-card__title">{{ layer.title }}</h4>
            </div>
            <p class="layer-card__description">{{ layer.description }}</p>
          </BaseCard>
        </div>

        <div v-if="tab.points" class="arch__points">
          <h4 class="arch__subhead">{{ tab.pointsTitle }}</h4>
          <PointList :items="tab.points" dense />
        </div>

        <div v-if="tab.callout" class="arch__callout">
          <span class="arch__callout-label">{{ tab.callout.title }}</span>
          <p>{{ tab.callout.text }}</p>
        </div>

        <div v-if="tab.practices" class="practice-grid">
          <BaseCard
            v-for="(practice, index) in tab.practices"
            :key="practice.title"
            tone="soft"
            padding="compact"
            class="practice-card"
            v-reveal="index * 70"
          >
            <h4 class="practice-card__title">{{ practice.title }}</h4>
            <p class="practice-card__description">{{ practice.description }}</p>
          </BaseCard>
        </div>
      </div>

      <div class="arch__challenges">
        <div class="arch__challenges-head">
          <h3 class="arch__challenges-title">{{ architectureChallenges.title }}</h3>
          <p class="arch__challenges-description">
            {{ architectureChallenges.description }}
          </p>
        </div>
        <div class="challenge-grid">
          <BaseCard
            v-for="(challenge, index) in architectureChallenges.items"
            :key="challenge.title"
            tone="soft"
            padding="compact"
            class="challenge-card"
            v-reveal="index * 70"
          >
            <h4 class="challenge-card__title">{{ challenge.title }}</h4>
            <p class="challenge-card__description">{{ challenge.description }}</p>
          </BaseCard>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.arch__tabs {
  margin-bottom: 1rem;
}

.arch__panel {
  min-width: 0;
  padding: clamp(1.15rem, 0.9rem + 1.2vw, 2rem);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, #fbfdfe 0%, #ffffff 100%);
  box-shadow: var(--shadow-sm);
  animation: panel-in 180ms ease-out;
}

@keyframes panel-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.arch__panel-head {
  max-width: 48rem;
}

.arch__panel-title {
  font-size: var(--text-xl);
}

.arch__panel-description {
  margin-top: 0.5rem;
  font-size: var(--text-sm);
  color: var(--color-ink-soft);
}

.arch__diagram {
  margin-top: 1.5rem;
}

.layer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
  gap: 0.85rem;
  margin-top: 1.5rem;
}

.layer-grid > *,
.practice-grid > *,
.challenge-grid > * {
  min-width: 0;
}

.layer-card__top {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
}

.layer-card__index {
  display: inline-grid;
  flex-shrink: 0;
  width: 1.6rem;
  height: 1.6rem;
  place-items: center;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
  font-size: var(--text-xs);
  font-weight: 800;
}

.layer-card__title {
  padding-top: 0.12rem;
  font-size: var(--text-base);
}

.layer-card__description {
  margin-top: 0.5rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.arch__points {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-line);
}

.arch__subhead {
  margin-bottom: 0.8rem;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.arch__callout {
  margin-top: 1.5rem;
  padding: 1.15rem 1.25rem;
  border-left: 3px solid var(--color-accent);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  background: var(--color-accent-soft);
}

.arch__callout-label {
  display: block;
  margin-bottom: 0.3rem;
  font-size: var(--text-xs);
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.arch__callout p {
  font-size: var(--text-sm);
  color: var(--color-ink-soft);
}

.practice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: 0.85rem;
}

.practice-card__title {
  font-size: var(--text-base);
}

.practice-card__description {
  margin-top: 0.4rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.arch__challenges {
  margin-top: clamp(2.5rem, 2rem + 2vw, 3.5rem);
  padding-top: clamp(2rem, 1.5rem + 1.5vw, 2.75rem);
  border-top: 1px solid var(--color-line);
}

.arch__challenges-head {
  max-width: 44rem;
  margin-bottom: 1.25rem;
}

.arch__challenges-title {
  font-size: var(--text-xl);
}

.arch__challenges-description {
  margin-top: 0.4rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.challenge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.85rem;
}

.challenge-card__title {
  font-size: var(--text-sm);
}

.challenge-card__description {
  margin-top: 0.4rem;
  font-size: var(--text-xs);
  line-height: 1.6;
  color: var(--color-muted);
}
</style>
