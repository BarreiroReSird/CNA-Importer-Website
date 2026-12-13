<script setup>
import { socialLinks } from '../../data/social'

defineProps({
  variant: {
    type: String,
    default: 'dark',
    validator: (value) => ['dark', 'light'].includes(value),
  },
})

const icons = {
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  github:
    'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.15c0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
  globe:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.93 9h-2.95a15.65 15.65 0 0 0-1.38-5.24A8.02 8.02 0 0 1 19.93 11zM12 4.06c.83 1.2 1.48 2.53 1.91 3.94h-3.82c.43-1.41 1.08-2.74 1.91-3.94zM4.07 13a8.02 8.02 0 0 1 4.33-5.24A15.65 15.65 0 0 0 7.02 13H4.07zm0 2h2.95c.32 2.05.83 3.96 1.46 5.55A8.02 8.02 0 0 1 4.07 15zm7.93 5.94c-.83-1.2-1.48-2.53-1.91-3.94h3.82c-.43 1.41-1.08 2.74-1.91 3.94zm2.4-5.94h-4.8c-.05-1.29-.05-2.64 0-3.94h4.8c.05 1.3.05 2.65 0 3.94zm.48 5.55c.63-1.59 1.14-3.5 1.46-5.55h2.95a8.02 8.02 0 0 1-4.41 5.55zM16.98 13a15.65 15.65 0 0 0 1.38-5.24A8.02 8.02 0 0 1 19.93 13h-2.95z',
}
</script>

<template>
  <nav class="social" :class="`social--${variant}`" :aria-label="socialLinks.linksLabel">
    <a
      v-for="link in socialLinks.items"
      :key="link.key"
      class="social__link"
      :href="link.url"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="link.label"
      :title="link.label"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path :d="icons[link.icon]" />
      </svg>
    </a>
  </nav>
</template>

<style scoped>
.social {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
}

.social__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  margin: -0.5rem;
  color: #98b0c3;
  transition:
    color 0.15s ease,
    transform 0.15s ease;
}

.social__link:hover,
.social__link:focus-visible {
  color: #ffffff;
  transform: scale(1.15);
}

.social--light .social__link {
  color: var(--color-muted);
}

.social--light .social__link:hover,
.social--light .social__link:focus-visible {
  color: var(--color-ink);
}
</style>
