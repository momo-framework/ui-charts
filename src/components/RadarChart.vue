<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { radarOption } from '../options.ts'
import type { LegendPlacement } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  indicators: { name: string, max?: number }[]
  series: { name: string, data: number[], tone?: Tone }[]
  label: string
  legend?: LegendPlacement
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const empty = computed(() => !props.indicators.length || !props.series.length)
const option: OptionOf = tokens => radarOption(tokens, {
  indicators: props.indicators,
  series: props.series,
  legend: props.legend,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="radar" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
