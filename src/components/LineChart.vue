<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { cartesianOption } from '../options.ts'
import type { Baseline, ChartSeries, LegendPlacement } from '../options.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  categories: (string | number)[]
  series: ChartSeries[]
  label: string
  area?: boolean
  smooth?: boolean
  stacked?: boolean
  zoom?: boolean
  baseline?: Baseline
  legend?: LegendPlacement
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const engine = computed(() => (props.series.some(series => series.kind === 'bar') ? 'bar' : 'line'))
const empty = computed(() => !props.series.some(series => series.data.some(value => value !== null)))
const option: OptionOf = tokens => cartesianOption(tokens, {
  categories: props.categories,
  series: props.series,
  kind: props.area ? 'area' : 'line',
  stacked: props.stacked,
  smooth: props.smooth,
  zoom: props.zoom,
  baseline: props.baseline,
  legend: props.legend,
  format: formats.value.value,
  axisFormat: formats.axis.value,
})
</script>

<template>
  <Chart :kind="engine" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
