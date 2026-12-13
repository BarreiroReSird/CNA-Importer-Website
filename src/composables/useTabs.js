import { computed, ref, toValue } from 'vue'

export function useTabs(tabs, initialId) {
  const list = computed(() => toValue(tabs) ?? [])
  const activeId = ref(initialId ?? list.value[0]?.id ?? null)

  const activeIndex = computed(() =>
    list.value.findIndex((tab) => tab.id === activeId.value),
  )

  const activeTab = computed(() => list.value[activeIndex.value] ?? null)

  function selectTab(id) {
    if (list.value.some((tab) => tab.id === id)) {
      activeId.value = id
    }
  }

  return { activeId, activeIndex, activeTab, selectTab }
}
