<script setup lang="ts">
import type { ValueFormat } from '../format.ts'
import { gaugeOption } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = withDefaults(defineProps<{
  value: number
  label: string
  min?: number
  max?: number
  caption?: string
  tone?: Tone
  format?: ValueFormat
  height?: string
  loading?: boolean
}>(), {
  min: 0,
  max: 100,
  height: '12rem',
})

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const option: OptionOf = tokens => gaugeOption(tokens, {
  value: props.value,
  min: props.min,
  max: props.max,
  tone: props.tone,
  label: props.caption,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="gauge" :option :label :height :loading>
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
