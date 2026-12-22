<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { heatmapOption } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  x: string[]
  y: string[]
  values: [number, number, number][]
  label: string
  tone?: Tone
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const empty = computed(() => !props.values.length)
const option: OptionOf = tokens => heatmapOption(tokens, {
  x: props.x,
  y: props.y,
  values: props.values,
  tone: props.tone,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="heatmap" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
