<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { sankeyOption } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  nodes: { name: string, tone?: Tone }[]
  links: { source: string, target: string, value: number }[]
  label: string
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const empty = computed(() => !props.links.length)
const option: OptionOf = tokens => sankeyOption(tokens, {
  nodes: props.nodes,
  links: props.links,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="sankey" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
