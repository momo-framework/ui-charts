<script setup lang="ts">
import { EmptyState, Icon, Skeleton, usePart, VisuallyHidden } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { computed, ref, useId } from 'vue'
import { CHART_ICON } from '../icons.ts'
import { useChartText } from '../messages.ts'
import { legendEntries } from '../options.ts'
import { useChart } from '../use-chart.ts'
import ChartLegend from './ChartLegend.vue'
import type { ChartOption, OptionOf } from '../use-chart.ts'
import type { ChartInstance, ChartKind } from '../engine.ts'

const props = withDefaults(defineProps<{
  option: ChartOption | OptionOf
  label: string
  description?: string
  kind?: ChartKind
  height?: string
  loading?: boolean
  empty?: boolean
  emptyText?: string
  pt?: PassThrough<'root' | 'plot' | 'canvas' | 'overlay'>
  unstyled?: boolean
}>(), {
  height: '16rem',
})

const emit = defineEmits<{ select: [params: unknown] }>()

defineSlots<{ empty?: () => unknown }>()

const part = usePart('chart', props)
const text = useChartText()
const host = ref<HTMLElement>()
const descriptionId = `${useId()}-description`

const optionOf: OptionOf = tokens => (typeof props.option === 'function' ? props.option(tokens) : props.option)
const { chart, tokens, drawn, failed } = useChart(host, optionOf, { kind: props.kind, click: params => emit('select', params) })

const state = computed(() => {
  if (failed.value) {
    return 'failed'
  }
  if (props.loading || !chart.value) {
    return 'loading'
  }
  return props.empty ? 'empty' : 'ready'
})

const legend = computed(() => legendEntries(drawn.value, tokens.value?.palette ?? []))
const byItem = computed(() => ['pie', 'funnel', 'radar'].includes(String((drawn.value?.series as { type?: string }[] | undefined)?.[0]?.type)))

defineExpose({ chart: computed<ChartInstance | undefined>(() => chart.value) })
</script>

<template>
  <div v-bind="part('root', { state, legend: legend.entries.length ? legend.placement : undefined })" :style="{ blockSize: height }" :aria-busy="state === 'loading' || undefined">
    <ChartLegend v-if="state === 'ready' && legend.entries.length && legend.placement === 'top'" :entries="legend.entries" :chart :by-item="byItem" :unstyled />
    <div v-bind="part('plot', { state })">
      <div ref="host" v-bind="part('canvas', { state })" role="img" :aria-label="label" :aria-describedby="description ? descriptionId : undefined" />
    </div>
    <ChartLegend v-if="state === 'ready' && legend.entries.length && legend.placement === 'bottom'" :entries="legend.entries" :chart :by-item="byItem" :unstyled />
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
      </EmptyState>
    </div>
  </div>
</template>
