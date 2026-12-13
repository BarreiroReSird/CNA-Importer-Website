<script setup>
import { project } from '../../data/project'
import { ui } from '../../data/ui'
import { useSmoothScroll } from '../../composables/useSmoothScroll'
import SocialLinks from './SocialLinks.vue'

const year = new Date().getFullYear()
const { onNavClick } = useSmoothScroll()
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <p class="footer__name">{{ project.name }}</p>
        <p class="footer__platform">{{ project.platformName }}</p>
        <p class="footer__meta">{{ project.department }}</p>
        <p class="footer__meta">{{ project.institution }}</p>
        <p class="footer__meta">
          {{ project.context }} · {{ project.course }}
        </p>
        <p class="footer__meta footer__meta--note">{{ project.transitionNote }}</p>
      </div>

      <div class="footer__note">
        <p>{{ project.publicNote }}</p>
        <a class="footer__top" href="#inicio" @click="onNavClick('inicio', $event)">
          {{ ui.backToTop }}
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} · {{ project.department }}</p>
      <SocialLinks />
      <p>{{ ui.footerNote }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-top: clamp(2.5rem, 2rem + 2vw, 4rem);
  background: var(--color-bg-deep);
  color: #c9d8e5;
}

.footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 2rem;
  padding-bottom: 2.5rem;
}

.footer__grid > * {
  min-width: 0;
}

.footer__name {
  margin-bottom: 0.2rem;
  color: #ffffff;
  font-size: var(--text-lg);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.footer__platform {
  margin-bottom: 0.7rem;
  color: #8fd0e6;
  font-size: var(--text-sm);
  font-weight: 600;
}

.footer__meta {
  font-size: var(--text-sm);
  color: #a9bfd1;
}

.footer__meta--note {
  margin-top: 0.6rem;
  padding-top: 0.6rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font-size: var(--text-xs);
  color: #98b0c3;
}

.footer__note p {
  max-width: 32rem;
  font-size: var(--text-sm);
  color: #c9d8e5;
}

.footer__top {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1rem;
  color: #ffffff;
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
  transition:
    color 0.15s ease,
    transform 0.2s ease;
}

.footer__top:hover {
  transform: translateX(3px);
  text-decoration: underline;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  padding-block: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font-size: var(--text-xs);
  color: #98b0c3;
}

@media (max-width: 760px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
