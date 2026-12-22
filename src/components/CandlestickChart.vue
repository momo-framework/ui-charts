<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { candlestickOption } from '../options.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  categories: string[]
  values: [number, number, number, number][]
  label: string
  zoom?: boolean
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const empty = computed(() => !props.values.length)
const option: OptionOf = tokens => candlestickOption(tokens, {
  categories: props.categories,
  values: props.values,
  zoom: props.zoom,
  format: formats.value.value,
  axisFormat: formats.axis.value,
})
</script>

<template>
  <Chart kind="candlestick" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
