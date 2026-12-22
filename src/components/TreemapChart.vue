<script setup lang="ts">
import { computed } from 'vue'
import type { ValueFormat } from '../format.ts'
import { treemapOption } from '../options.ts'
import type { TreeNode } from '../options.ts'
import type { OptionOf } from '../use-chart.ts'
import { useFormats } from '../use-formats.ts'
import Chart from './Chart.vue'
import type { TableSlot } from '../table.ts'

const props = defineProps<{
  items: TreeNode[]
  label: string
  sunburst?: boolean
  format?: ValueFormat
  height?: string
  loading?: boolean
  emptyText?: string
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ table?: TableSlot }>()

const formats = useFormats(props)
const empty = computed(() => !props.items.length)
const option: OptionOf = tokens => treemapOption(tokens, {
  items: props.items,
  sunburst: props.sunburst,
  format: formats.value.value,
})
</script>

<template>
  <Chart kind="treemap" :option :label :height :loading :empty :empty-text="emptyText" @select="emit('select', $event)">
    <template v-if="$slots.table" #table="data"><slot name="table" v-bind="data" /></template>
  </Chart>
</template>
