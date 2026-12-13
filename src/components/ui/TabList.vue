<script setup>
import { nextTick, ref } from 'vue'

const props = defineProps({
  tabs: { type: Array, required: true },
  activeId: { type: String, required: true },
  label: { type: String, default: 'Sections' },
  tabIdPrefix: { type: String, default: 'tab' },
  panelIdPrefix: { type: String, default: 'panel' },
})

const emit = defineEmits(['select'])
const tabButtons = ref([])

function setTabRef(element, index) {
  if (element) {
    tabButtons.value[index] = element
  } else {
    delete tabButtons.value[index]
  }
}

function selectTab(id) {
  emit('select', id)
}

function onKeydown(event, index) {
  const lastIndex = props.tabs.length - 1
  let nextIndex = index

  switch (event.key) {
    case 'ArrowRight':
      nextIndex = index === lastIndex ? 0 : index + 1
      break
    case 'ArrowLeft':
      nextIndex = index === 0 ? lastIndex : index - 1
      break
    case 'Home':
      nextIndex = 0
      break
    case 'End':
      nextIndex = lastIndex
      break
    default:
      return
  }

  event.preventDefault()
  selectTab(props.tabs[nextIndex].id)
  nextTick(() => tabButtons.value[nextIndex]?.focus())
}
</script>

<template>
  <div class="tabs" role="tablist" :aria-label="label">
    <button
      v-for="(tab, index) in tabs"
      :id="`${tabIdPrefix}-${tab.id}`"
      :key="tab.id"
      :ref="(element) => setTabRef(element, index)"
      type="button"
      role="tab"
      class="tabs__button"
      :class="{ 'tabs__button--active': tab.id === activeId }"
      :aria-selected="tab.id === activeId"
      :aria-controls="`${panelIdPrefix}-${tab.id}`"
      :tabindex="tab.id === activeId ? 0 : -1"
      @click="selectTab(tab.id)"
      @keydown="onKeydown($event, index)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.35rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-pill);
  background: var(--color-bg-soft);
}

.tabs__button {
  min-height: 2.75rem;
  padding: 0.55rem 1rem;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    color 160ms ease,
    box-shadow 160ms ease;
}

.tabs__button:hover {
  background: rgba(255, 255, 255, 0.8);
  color: var(--color-ink);
}

.tabs__button--active {
  background: var(--color-surface);
  color: var(--color-accent-strong);
  box-shadow: var(--shadow-sm);
}

@media (max-width: 560px) {
  .tabs {
    border-radius: var(--radius-md);
  }

  .tabs__button {
    flex: 1 1 auto;
    padding-inline: 0.75rem;
  }
}
</style>
