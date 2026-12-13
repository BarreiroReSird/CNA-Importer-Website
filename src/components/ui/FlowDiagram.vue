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

    <ol class="flow__stack" aria-label="Fluxo de dados da plataforma">
      <li v-for="(step, index) in steps" :key="step.title" class="flow__stack-item">
        <span class="flow__stack-index" aria-hidden="true">{{ index + 1 }}</span>
        <span class="flow__stack-text">
          <span class="flow__stack-title">{{ step.title }}</span>
          <span class="flow__stack-subtitle">{{ step.subtitle }}</span>
        </span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.flow {
  min-width: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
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

.flow__stack {
  display: none;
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

@media (max-width: 900px) {
  .flow {
    overflow-x: clip;
  }

  .flow__svg {
    display: none;
  }

  .flow__stack {
    display: grid;
    gap: 0.5rem;
  }

  .flow__stack-item {
    display: flex;
    min-width: 0;
    align-items: flex-start;
    gap: 0.65rem;
    padding: 0.7rem 0.8rem;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    background: #ffffff;
  }

  .flow__stack-index {
    display: inline-grid;
    flex-shrink: 0;
    width: 1.6rem;
    height: 1.6rem;
    place-items: center;
    border-radius: var(--radius-pill);
    background: var(--color-accent-soft);
    color: var(--color-accent-strong);
    font-size: var(--text-xs);
    font-weight: 800;
  }

  .flow__stack-text {
    display: flex;
    min-width: 0;
    flex-direction: column;
  }

  .flow__stack-title {
    color: var(--color-ink);
    font-size: var(--text-sm);
    font-weight: 700;
  }

  .flow__stack-subtitle {
    color: var(--color-muted);
    font-size: var(--text-xs);
  }
}
</style>
