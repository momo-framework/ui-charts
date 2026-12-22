<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { calendarOption } from '../options.ts'
import type { Tone } from '../tokens.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = withDefaults(defineProps<{
  range: string | [string, string]
  values: [string, number][]
  label: string
  tone?: Tone
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>(), {
  height: '10rem',
})

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const empty = computed(() => !props.values.length)
const option: OptionOf = tokens => calendarOption(tokens, {
  range: props.range,
  values: props.values,
  tone: props.tone,
  locale: formats.locale.value,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="calendar" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
