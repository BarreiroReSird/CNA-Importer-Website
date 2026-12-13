<script setup>
defineProps({
  items: { type: Array, required: true },
  tone: {
    type: String,
    default: 'accent',
    validator: (value) => ['accent', 'neutral', 'warning'].includes(value),
  },
  dense: { type: Boolean, default: false },
})
</script>

<template>
  <ul class="point-list" :class="[`point-list--${tone}`, { 'point-list--dense': dense }]">
    <li v-for="(item, index) in items" :key="`${item.strong}-${index}`" class="point-list__item">
      <span class="point-list__marker" aria-hidden="true">
        <svg v-if="tone === 'accent'" viewBox="0 0 16 16" width="14" height="14" fill="none">
          <path
            d="M3.5 8.4 6.5 11.2 12.5 4.9"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span v-else class="point-list__dot"></span>
      </span>
      <p class="point-list__text">
        <strong v-if="item.strong">{{ item.strong }}</strong>
        <template v-if="item.strong && item.text">{{ ' ' }}</template>
        <template v-if="item.text">{{ item.text }}</template>
      </p>
    </li>
  </ul>
</template>

<style scoped>
.point-list {
  display: grid;
  gap: 0.7rem;
}

.point-list--dense {
  gap: 0.45rem;
}

.point-list__item {
  display: flex;
  min-width: 0;
  align-items: flex-start;
  gap: 0.6rem;
}

.point-list__marker {
  display: inline-grid;
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.16rem;
  place-items: center;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  color: var(--color-accent-strong);
}

.point-list--neutral .point-list__marker {
  background: #eef2f6;
  color: var(--color-muted);
}

.point-list--warning .point-list__marker {
  background: var(--color-highlight-soft);
  color: var(--color-highlight);
}

.point-list__dot {
  width: 0.4rem;
  height: 0.4rem;
  border-radius: var(--radius-pill);
  background: currentColor;
}

.point-list__text {
  min-width: 0;
  font-size: var(--text-sm);
  color: var(--color-ink-soft);
}

.point-list__text strong {
  color: var(--color-ink);
  font-weight: 700;
}
</style>
