<script setup lang="ts">
import type { ValueFormat } from '../format.ts'
import { sparklineOption } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'

const props = withDefaults(defineProps<{
  data: (number | null)[]
  label: string
  kind?: 'line' | 'area' | 'bar'
  labels?: string[]
  tone?: Tone
  format?: ValueFormat
  height?: string
}>(), {
  kind: 'area',
  height: '2.5rem',
})

const formats = useFormats(props)
const option: OptionOf = tokens => sparklineOption(tokens, {
  data: props.data,
  kind: props.kind,
  tone: props.tone,
  labels: props.labels,
  format: formats.value.value,
})
</script>

<template>
  <Chart :table="false" :kind="kind === 'bar' ? 'bar' : 'line'" :option :label :height :pt="{ root: { 'data-sparkline': '' } }" />
</template>
