<script setup lang="ts">
import { Button, EmptyState, Icon, Skeleton, usePart, VisuallyHidden } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { computed, ref, useId } from 'vue'
import { formatterFor, useLocaleCode } from '../format.ts'
import { CHART_ICON } from '../icons.ts'
import { useChartText } from '../messages.ts'
import { legendEntries } from '../options.ts'
import { tableOf } from '../table.ts'
import type { TableSlot } from '../table.ts'
import { useChart } from '../use-chart.ts'
import ChartLegend from './ChartLegend.vue'
import ChartTable from './ChartTable.vue'
import type { ChartOption, OptionOf } from '../use-chart.ts'
import type { ChartInstance, ChartKind, ChartRenderer } from '../engine.ts'

const props = withDefaults(defineProps<{
  option: ChartOption | OptionOf
  label: string
  description?: string
  kind?: ChartKind
  renderer?: ChartRenderer
  height?: string
  loading?: boolean
  empty?: boolean
  emptyText?: string
  table?: boolean
  pt?: PassThrough<'root' | 'plot' | 'canvas' | 'overlay' | 'toggle' | 'table'>
  unstyled?: boolean
}>(), {
  height: '16rem',
  table: true,
})

const emit = defineEmits<{ select: [params: unknown] }>()

const view = defineModel<'chart' | 'table'>('view', { default: 'chart' })

defineSlots<{ empty?: () => unknown, table?: TableSlot }>()

const part = usePart('chart', props)
const text = useChartText()
const host = ref<HTMLElement>()
const descriptionId = `${useId()}-description`

const optionOf: OptionOf = tokens => (typeof props.option === 'function' ? props.option(tokens) : props.option)
const select = (params: unknown) => emit('select', params)
const { chart, tokens, drawn, failed, hidden, retry } = useChart(host, optionOf, { kind: () => props.kind, renderer: () => props.renderer, click: select })
const locale = useLocaleCode()

const state = computed(() => {
  if (failed.value) {
    return 'failed'
  }
  if (props.loading || !chart.value) {
    return 'loading'
  }
  return props.empty || !drawn.value ? 'empty' : 'ready'
})

const asTable = computed(() => props.table && view.value === 'table' && state.value === 'ready')
const data = computed(() => tableOf(drawn.value, formatterFor(locale(), undefined)))
const legend = computed(() => legendEntries(drawn.value, tokens.value?.palette ?? []))
const byItem = computed(() => ['pie', 'funnel', 'radar'].includes(String((drawn.value?.series as { type?: string }[] | undefined)?.[0]?.type)))

defineExpose({ chart: computed<ChartInstance | undefined>(() => chart.value) })
</script>

<template>
  <div v-bind="part('root', { state, view: asTable ? 'table' : 'chart', legend: legend.entries.length ? legend.placement : undefined })" :style="{ blockSize: height }" :aria-busy="state === 'loading' || undefined">
    <Button v-if="table && state === 'ready'" v-bind="part('toggle')" variant="soft" tone="neutral" size="sm" @click="view = asTable ? 'chart' : 'table'">{{ text(asTable ? 'chart' : 'table') }}</Button>
    <ChartLegend v-if="state === 'ready' && !asTable && legend.entries.length && legend.placement === 'top'" :entries="legend.entries" :chart :by-item="byItem" :hidden :unstyled />
    <div v-bind="part('plot', { state })">
      <div ref="host" v-bind="part('canvas', { state })" role="img" :aria-label="label" :aria-describedby="description ? descriptionId : undefined" />
    </div>
    <ChartLegend v-if="state === 'ready' && !asTable && legend.entries.length && legend.placement === 'bottom'" :entries="legend.entries" :chart :by-item="byItem" :hidden :unstyled />
    <div v-if="asTable" v-bind="part('table')">
      <slot name="table" v-bind="data" :select="select">
        <ChartTable :table="data" :label :unstyled @select="select" />
      </slot>
    </div>
    <VisuallyHidden v-if="description" :id="descriptionId" as="p" :unstyled="unstyled">{{ description }}</VisuallyHidden>
    <div v-if="state === 'loading'" v-bind="part('overlay', { state })">
      <Skeleton height="100%" />
    </div>
    <div v-else-if="state === 'empty' || state === 'failed'" v-bind="part('overlay', { state })">
      <slot v-if="state === 'empty'" name="empty">
        <EmptyState :title="emptyText ?? text('empty')">
          <template #icon><Icon :name="CHART_ICON.empty" /></template>
        </EmptyState>
      </slot>
      <EmptyState v-else :title="text('failed')">
        <template #icon><Icon :name="CHART_ICON.failed" /></template>
        <template #actions><Button variant="soft" tone="neutral" size="sm" @click="retry">{{ text('retry') }}</Button></template>
      </EmptyState>
    </div>
  </div>
</template>
