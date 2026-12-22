<script setup lang="ts">
import { Button, Menu, usePart } from '@momo-framework/ui'
import type { MenuItem, PassThrough } from '@momo-framework/ui'
import { computed } from 'vue'
import type { ChartInstance } from '../engine.ts'
import type { LegendEntry } from '../options.ts'
import { useChartText } from '../messages.ts'

const props = defineProps<{
  entries: LegendEntry[]
  chart: ChartInstance | undefined
  byItem: boolean
  hidden: ReadonlySet<string>
  shown?: number
  pt?: PassThrough<'root' | 'item' | 'swatch' | 'more'>
  unstyled?: boolean
}>()

const part = usePart('chart-legend', props)
const text = useChartText()

const limit = computed(() => props.shown ?? 8)
const visible = computed(() => props.entries.slice(0, limit.value))
const rest = computed(() => props.entries.slice(limit.value))

function toggle(name: string) {
  props.chart?.dispatchAction({ type: 'legendToggleSelect', name })
}

function mark(name: string, on: boolean) {
  props.chart?.dispatchAction({ type: on ? 'highlight' : 'downplay', ...(props.byItem ? { name } : { seriesName: name }) })
}

const more = computed<MenuItem[]>(() => rest.value.map(entry => ({
  label: entry.name,
  kind: 'checkbox',
  checked: !props.hidden.has(entry.name),
  onSelect: () => toggle(entry.name),
})))
</script>

<template>
  <ul v-bind="part('root')" :aria-label="text('legend')">
    <li v-for="entry in visible" :key="entry.name" v-bind="part('item', { hidden: hidden.has(entry.name) })">
      <Button
        variant="ghost"
        tone="neutral"
        size="sm"
        :aria-pressed="!hidden.has(entry.name)"
        :title="entry.name"
        :unstyled
        @click="toggle(entry.name)"
        @pointerenter="mark(entry.name, true)"
        @pointerleave="mark(entry.name, false)"
        @focus="mark(entry.name, true)"
        @blur="mark(entry.name, false)"
      >
        <template #leading><span v-bind="part('swatch')" :style="{ background: entry.color }" aria-hidden="true" /></template>
        {{ entry.name }}
      </Button>
    </li>
    <li v-if="rest.length" v-bind="part('more')">
      <Menu :items="more" :label="text('more')" :unstyled>
        <template #trigger="{ props: trigger }">
          <Button v-bind="trigger" variant="ghost" tone="neutral" size="sm" :aria-label="`${text('more')}: +${rest.length}`" :unstyled>+{{ rest.length }}</Button>
        </template>
      </Menu>
    </li>
  </ul>
</template>
