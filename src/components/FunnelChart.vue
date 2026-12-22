<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { funnelOption } from '../options.ts'
import type { ChartItem, LegendPlacement } from '../options.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  items: ChartItem[]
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
const empty = computed(() => !props.items.some(item => item.value > 0))
const option: OptionOf = tokens => funnelOption(tokens, {
  items: props.items,
  legend: props.legend,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="funnel" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
