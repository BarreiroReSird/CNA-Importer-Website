<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  titleId: { type: String, default: undefined },
  align: {
    type: String,
    default: 'start',
    validator: (value) => ['start', 'center'].includes(value),
  },
})
</script>

<template>
  <header class="section-header" :class="`section-header--${align}`" v-reveal>
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h2 :id="titleId" class="section-header__title">{{ title }}</h2>
    <p v-if="description" class="section-header__description">{{ description }}</p>
  </header>
</template>

<style scoped>
.section-header {
  max-width: 48rem;
  margin-bottom: clamp(1.75rem, 1.2rem + 1.8vw, 2.75rem);
}

.section-header--center {
  margin-inline: auto;
  text-align: center;
}

.section-header--center .eyebrow {
  justify-content: center;
}

.section-header__title {
  font-size: var(--text-2xl);
}

.section-header__description {
  margin-top: 0.9rem;
  font-size: var(--text-lg);
  color: var(--color-ink-soft);
}
</style>
