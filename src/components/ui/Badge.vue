<script setup>
defineProps({
  label: { type: String, required: true },
  tone: {
    type: String,
    default: 'neutral',
    validator: (value) => ['neutral', 'accent', 'soft', 'dark'].includes(value),
  },
})
</script>

<template>
  <span class="badge" :class="`badge--${tone}`">{{ label }}</span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.68rem;
  border-radius: var(--radius-pill);
  border: 1px solid transparent;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.4;
  white-space: nowrap;
}

.badge--neutral {
  background: var(--color-bg-soft);
  border-color: var(--color-line);
  color: var(--color-ink-soft);
}

.badge--accent {
  background: var(--color-accent-soft);
  border-color: #c4e3ee;
  color: var(--color-accent-strong);
}

.badge--soft {
  background: var(--color-highlight-soft);
  border-color: #f5d9b8;
  color: var(--color-highlight);
}

.badge--dark {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: #e6f3f8;
}
</style>
