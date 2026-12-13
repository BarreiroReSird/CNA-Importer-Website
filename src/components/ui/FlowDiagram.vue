<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  steps: { type: Array, required: true },
})

const uid = useId()
const titleId = `flow-title-${uid}`
const descriptionId = `flow-description-${uid}`
const markerId = `flow-arrow-${uid}`

const boxWidth = 200
const boxHeight = 104
const gap = 40
const boxY = 30

const nodes = computed(() =>
  props.steps.map((step, index) => ({
    ...step,
    x: index * (boxWidth + gap),
  })),
)

const totalWidth = computed(
  () => props.steps.length * boxWidth + (props.steps.length - 1) * gap,
)
</script>

<template>
  <div class="flow">
    <svg
      class="flow__svg"
      :viewBox="`0 0 ${totalWidth} 164`"
      role="img"
      :aria-labelledby="`${titleId} ${descriptionId}`"
    >
      <title :id="titleId">Fluxo de dados da plataforma</title>
      <desc :id="descriptionId">
        Diagrama em quatro etapas: ficheiros .mdb, SQL Server, API REST em C#
        .NET 10 e interface Vue.js 3.
      </desc>

      <defs>
        <marker
          :id="markerId"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0 L8 4 L0 8 Z" class="flow__arrow-head" />
        </marker>
      </defs>

      <g v-for="(node, index) in nodes" :key="node.title">
        <rect
          :x="node.x"
          :y="boxY"
          :width="boxWidth"
          :height="boxHeight"
          rx="12"
          class="flow__box"
        />
        <circle
          :cx="node.x + 26"
          :cy="boxY + 24"
          r="11"
          class="flow__index"
        />
        <text
          :x="node.x + 26"
          :y="boxY + 28"
          text-anchor="middle"
          class="flow__index-text"
        >
          {{ index + 1 }}
        </text>
        <text
          :x="node.x + boxWidth / 2"
          :y="boxY + 66"
          text-anchor="middle"
          class="flow__title"
        >
          {{ node.title }}
        </text>
        <text
          :x="node.x + boxWidth / 2"
          :y="boxY + 88"
          text-anchor="middle"
          class="flow__subtitle"
        >
          {{ node.subtitle }}
        </text>

        <line
          v-if="index < nodes.length - 1"
          :x1="node.x + boxWidth + 6"
          :y1="boxY + boxHeight / 2"
          :x2="node.x + boxWidth + gap - 8"
          :y2="boxY + boxHeight / 2"
          class="flow__arrow"
          :marker-end="`url(#${markerId})`"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.flow {
  overflow-x: auto;
  padding: 0.75rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background:
    linear-gradient(180deg, #f8fbfd 0%, #ffffff 100%);
}

.flow__svg {
  width: 100%;
  min-width: 700px;
  height: auto;
}

.flow__box {
  fill: #ffffff;
  stroke: var(--color-line-strong);
  stroke-width: 1.5;
}

.flow__index {
  fill: var(--color-accent-soft);
}

.flow__index-text {
  fill: var(--color-accent-strong);
  font-size: 11px;
  font-weight: 700;
}

.flow__title {
  fill: var(--color-ink);
  font-size: 15px;
  font-weight: 700;
}

.flow__subtitle {
  fill: var(--color-muted);
  font-size: 11.5px;
}

.flow__arrow {
  stroke: var(--color-accent);
  stroke-width: 2;
}

.flow__arrow-head {
  fill: var(--color-accent);
}
</style>
