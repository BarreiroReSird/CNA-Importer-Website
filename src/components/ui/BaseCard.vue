<script setup>
defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  tone: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'soft', 'accent'].includes(value),
  },
  padding: {
    type: String,
    default: 'normal',
    validator: (value) => ['normal', 'compact'].includes(value),
  },
})
</script>

<template>
  <article class="card" :class="[`card--${tone}`, `card--${padding}`]">
    <header v-if="title || $slots.header" class="card__header">
      <slot name="header">
        <h3 v-if="title" class="card__title">{{ title }}</h3>
        <p v-if="subtitle" class="card__subtitle">{{ subtitle }}</p>
      </slot>
    </header>
    <slot />
  </article>
</template>

<style scoped>
.card {
  height: 100%;
  min-width: 0;
  padding: 1.5rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

@media (hover: hover) and (pointer: fine) {
  .card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
  }
}

.card:active {
  transform: translateY(-1px);
}

.card--soft {
  background: var(--color-bg-soft);
}

.card--compact {
  padding: 1.15rem;
}

.card--accent {
  border-color: #c4e3ee;
  background: linear-gradient(180deg, #f4fbfd 0%, #ffffff 100%);
}

.card__header {
  margin-bottom: 1rem;
}

.card__title {
  font-size: var(--text-lg);
}

.card__subtitle {
  margin-top: 0.35rem;
  font-size: var(--text-sm);
  color: var(--color-muted);
}
</style>
