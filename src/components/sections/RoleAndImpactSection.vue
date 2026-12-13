<script setup>
import { roleSection } from '../../data/role'
import { project } from '../../data/project'
import SectionHeader from '../ui/SectionHeader.vue'
import BaseCard from '../ui/BaseCard.vue'
import Badge from '../ui/Badge.vue'
import PointList from '../ui/PointList.vue'

const roles = roleSection.roles.map((role) => ({
  ...role,
  points: role.points.map((text) => ({ text })),
}))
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
        <BaseCard v-for="role in roles" :key="role.label" class="role-card">
          <template #header>
            <div class="role-card__top">
              <h3 class="role-card__title">{{ role.label }}</h3>
              <Badge
                :label="role.badge"
                :tone="role.badge === 'Individual' ? 'accent' : 'neutral'"
              />
            </div>
            <p class="role-card__description">{{ role.description }}</p>
          </template>
          <PointList :items="role.points" dense />
        </BaseCard>
      </div>

      <ul class="impact-grid" aria-label="Impacto da plataforma">
        <li v-for="(impact, index) in roleSection.impacts" :key="impact.title">
          <BaseCard tone="soft" class="impact-card">
            <span class="impact-card__index" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="impact-card__title">{{ impact.title }}</h3>
            <p class="impact-card__description">{{ impact.description }}</p>
          </BaseCard>
        </li>
      </ul>

      <div class="role__closing">
        <p class="role__closing-text">{{ roleSection.closing }}</p>
        <div class="role__stack">
          <p class="role__stack-label">Tecnologias principais</p>
          <ul class="role__stack-list">
            <li v-for="technology in project.stack" :key="technology">
              <Badge :label="technology" tone="neutral" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.role__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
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

@media (max-width: 900px) {
  .role__grid,
  .role__closing {
    grid-template-columns: 1fr;
  }

  .impact-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .impact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
