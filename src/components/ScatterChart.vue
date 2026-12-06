<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { scatterOption } from '../options.ts'
import type { LegendPlacement } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'

const props = defineProps<{
  series: { name: string, data: [number, number, number?][], tone?: Tone }[]
  label: string
  bubble?: boolean
  legend?: LegendPlacement
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

const formats = useFormats(props)
const empty = computed(() => !props.series.some(series => series.data.length))
const option: OptionOf = tokens => scatterOption(tokens, {
  series: props.series,
  bubble: props.bubble,
  legend: props.legend,
  format: formats.value.value,
  axisFormat: formats.axis.value,
})
</script>

<template>
  <Chart kind="scatter" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)" />
</template>
