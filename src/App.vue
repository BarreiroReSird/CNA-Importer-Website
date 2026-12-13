<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import OverviewSection from './components/sections/OverviewSection.vue'
import FeaturesSection from './components/sections/FeaturesSection.vue'
import ArchitectureSection from './components/sections/ArchitectureSection.vue'
import RoleAndImpactSection from './components/sections/RoleAndImpactSection.vue'
</script>

<template>
  <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>

  <AppHeader />

  <main id="conteudo" tabindex="-1">
    <HeroSection />
    <OverviewSection />
    <FeaturesSection />
    <ArchitectureSection />
    <RoleAndImpactSection />
  </main>

  <AppFooter />
</template>

<style scoped>
#conteudo:focus {
  outline: none;
}
</style>
