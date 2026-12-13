import { computed, ref } from 'vue'

export function useTabs(tabs, initialId) {
  const activeId = ref(initialId ?? tabs[0]?.id ?? null)

  const activeIndex = computed(() =>
    tabs.findIndex((tab) => tab.id === activeId.value),
  )

  const activeTab = computed(() => tabs[activeIndex.value] ?? null)

  function selectTab(id) {
    if (tabs.some((tab) => tab.id === id)) {
      activeId.value = id
    }
  }

  return { activeId, activeIndex, activeTab, selectTab }
}
