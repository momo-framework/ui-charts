<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { pieOption } from '../options.ts'
import type { ChartItem, LegendPlacement } from '../options.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  items: ChartItem[]
  label: string
  donut?: boolean
  half?: boolean
  total?: boolean | string
  legend?: LegendPlacement
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const sum = computed(() => props.items.reduce((total, item) => total + item.value, 0))
const empty = computed(() => sum.value === 0)
const center = computed(() => {
  if (typeof props.total === 'string') {
    return props.total
  }
  return props.total ? formats.value.value(sum.value) : undefined
})
const option: OptionOf = tokens => pieOption(tokens, {
  items: props.items,
  donut: props.donut,
  half: props.half,
  center: center.value,
  legend: props.legend,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="pie" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
