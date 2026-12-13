<script setup>
import { computed } from 'vue'
import { roleSection } from '../../data/role'
import { project } from '../../data/project'
import SectionHeader from '../ui/SectionHeader.vue'
import BaseCard from '../ui/BaseCard.vue'
import Badge from '../ui/Badge.vue'
import PointList from '../ui/PointList.vue'

const roles = computed(() =>
  roleSection.value.roles.map((role, index) => ({
    ...role,
    revealDelay: index * 90,
    points: role.points.map((text) => ({ text })),
  })),
)
</script>

<template>
  <section id="projeto" class="section section--soft" aria-labelledby="projeto-title">
    <div class="container">
      <SectionHeader
        :eyebrow="roleSection.eyebrow"
        :title="roleSection.title"
        :description="roleSection.description"
        title-id="projeto-title"
      />

      <div class="role__grid">
        <BaseCard v-for="role in roles" :key="role.label" class="role-card" v-reveal="role.revealDelay">
          <template #header>
            <div class="role-card__top">
              <h3 class="role-card__title">{{ role.label }}</h3>
              <Badge :label="role.badge" :tone="role.tone" />
            </div>
            <p class="role-card__description">{{ role.description }}</p>
          </template>
          <PointList :items="role.points" dense />
        </BaseCard>
      </div>

      <ul class="impact-grid" :aria-label="roleSection.impactLabel">
        <li
          v-for="(impact, index) in roleSection.impacts"
          :key="impact.title"
          v-reveal="index * 80"
        >
          <BaseCard tone="soft" class="impact-card">
            <span class="impact-card__index" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="impact-card__title">{{ impact.title }}</h3>
            <p class="impact-card__description">{{ impact.description }}</p>
          </BaseCard>
        </li>
      </ul>

      <div class="role__closing" v-reveal>
        <div>
          <p class="role__closing-text">{{ roleSection.closing }}</p>
          <p class="role__supervision">
            <strong>{{ roleSection.supervision.title }}:</strong>
            {{ ' ' }}{{ roleSection.supervision.name }}. {{ roleSection.supervision.description }}
          </p>
        </div>
        <div class="role__stack">
          <p class="role__stack-label">{{ roleSection.stackLabel }}</p>
          <ul class="role__stack-list">
            <li v-for="technology in project.stack" :key="technology">
              <Badge :label="technology" tone="neutral" />
            </li>
          </ul>
        </div>
      </div>

      <div class="team">
        <p class="team__label">{{ roleSection.team.label }}</p>
        <ul class="team__grid">
          <li
            v-for="(member, index) in roleSection.team.members"
            :key="member.name"
            class="team-card"
            v-reveal="index * 70"
          >
            <p class="team-card__name">{{ member.name }}</p>
            <p class="team-card__role">{{ member.role }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.role__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: 1.25rem;
}

.role__grid > *,
.impact-grid > *,
.role__closing > * {
  min-width: 0;
}

.role-card {
  display: flex;
  flex-direction: column;
}

.role-card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.role-card__title {
  font-size: var(--text-xl);
}

.role-card__description {
  margin-top: 0.5rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.impact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.impact-card {
  display: flex;
  height: 100%;
  flex-direction: column;
}

.impact-card__index {
  display: inline-block;
  margin-bottom: 0.55rem;
  font-size: var(--text-xs);
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--color-accent-strong);
}

.impact-card__title {
  font-size: var(--text-base);
}

.impact-card__description {
  margin-top: 0.35rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.role__closing {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  align-items: center;
  gap: 1.5rem;
  margin-top: 1.25rem;
  padding: clamp(1.25rem, 1rem + 1.2vw, 1.9rem);
  border: 1px solid #c4e3ee;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #f2fafc 0%, #ffffff 70%);
}

.role__closing-text {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-ink);
}

.role__supervision {
  margin-top: 0.7rem;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-muted);
}

.role__supervision strong {
  color: var(--color-ink-soft);
}

.role__stack-label {
  margin-bottom: 0.55rem;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.role__stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.team {
  margin-top: 1.25rem;
}

.team__label {
  margin-bottom: 0.7rem;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.team__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.85rem;
}

.team__grid > * {
  min-width: 0;
}

.team-card {
  padding: 0.9rem 1rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.team-card__name {
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 700;
}

.team-card__role {
  margin-top: 0.2rem;
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-muted);
}

@media (max-width: 900px) {
  .role__closing {
    grid-template-columns: 1fr;
  }
}
</style>
