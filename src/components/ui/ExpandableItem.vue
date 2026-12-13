<script setup>
import { useId } from 'vue'
import { useDisclosure } from '../../composables/useDisclosure'

defineProps({
  label: { type: String, required: true },
})

const { isOpen, toggle } = useDisclosure()
const panelId = `expandable-${useId()}`
</script>

<template>
  <div class="expandable">
    <button
      type="button"
      class="expandable__trigger"
      :aria-expanded="isOpen"
      :aria-controls="panelId"
      @click="toggle"
    >
      <span>{{ label }}</span>
      <span class="expandable__icon" :class="{ 'expandable__icon--open': isOpen }" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
          <path
            d="M3.5 6 8 10.5 12.5 6"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </button>
    <Transition name="expandable">
      <div v-if="isOpen" :id="panelId" class="expandable__panel">
        <div class="expandable__panel-inner">
          <slot />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.expandable {
  margin-top: 1.1rem;
  border-top: 1px solid var(--color-line);
}

.expandable__trigger {
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.8rem 0 0.2rem;
  border: 0;
  background: transparent;
  color: var(--color-accent-strong);
  font-size: var(--text-sm);
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.expandable__trigger:hover {
  color: var(--color-ink);
}

.expandable__icon {
  display: inline-flex;
  flex-shrink: 0;
  transition: transform 160ms ease;
}

.expandable__icon--open {
  transform: rotate(180deg);
}

.expandable__panel {
  display: grid;
  grid-template-rows: 1fr;
}

.expandable__panel-inner {
  min-height: 0;
  overflow: hidden;
  padding: 0.35rem 0 0.15rem;
}

.expandable-enter-active,
.expandable-leave-active {
  transition:
    grid-template-rows 0.32s ease,
    opacity 0.28s ease;
}

.expandable-enter-from,
.expandable-leave-to {
  grid-template-rows: 0fr;
  opacity: 0;
}
</style>
