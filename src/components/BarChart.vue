<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { cartesianOption } from '../options.ts'
import type { ChartSeries, LegendPlacement } from '../options.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  categories: (string | number)[]
  series: ChartSeries[]
  label: string
  horizontal?: boolean
  stacked?: boolean
  zoom?: boolean
  legend?: LegendPlacement
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

const ROW_REM = 1.75
const AXES_REM = 3
const LEGEND_REM = 2.5
const MIN_REM = 16
const MAX_REM = 32
const ROWS = Math.floor((MAX_REM - AXES_REM) / ROW_REM)

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const legendShown = computed(() => props.legend ? props.legend !== 'none' : props.series.length > 1)
const size = computed(() => {
  if (props.height || !props.horizontal) {
    return props.height
  }
  const rows = Math.min(props.categories.length, ROWS)
  const rem = rows * ROW_REM + AXES_REM + (legendShown.value ? LEGEND_REM : 0)
  return `${Math.min(MAX_REM + LEGEND_REM, Math.max(MIN_REM, rem))}rem`
})
const empty = computed(() => !props.series.some(series => series.data.some(value => value !== null)))
const option: OptionOf = tokens => cartesianOption(tokens, {
  categories: props.categories,
  series: props.series,
  kind: 'bar',
  stacked: props.stacked,
  horizontal: props.horizontal,
  zoom: props.zoom,
  rows: props.horizontal && !props.height ? ROWS : undefined,
  legend: props.legend,
  format: formats.value.value,
  axisFormat: formats.axis.value,
})
</script>

<template>
  <Chart kind="bar" :option :label :height="size" :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
