<script setup lang="ts">
import { Panel, usePart } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { computed } from 'vue'
import { formatterFor, useLocaleCode } from '../format.ts'
import type { ValueFormat } from '../format.ts'
import { useChartText } from '../messages.ts'
import Delta from './Delta.vue'

const props = defineProps<{
  title: string
  description?: string
  value?: number | string
  delta?: number
  deltaLabel?: string
  invert?: boolean
  format?: ValueFormat
  pt?: PassThrough<'root' | 'summary' | 'value' | 'delta' | 'chart'>
  unstyled?: boolean
}>()

defineSlots<{
  default: () => unknown
  actions?: () => unknown
  footer?: () => unknown
}>()

const part = usePart('chart-card', props)
const locale = useLocaleCode()
const text = useChartText()
const shown = computed(() => (typeof props.value === 'number' ? formatterFor(locale(), props.format)(props.value) : props.value))
</script>

<template>
  <Panel v-bind="part('root')" :title :description>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <div v-if="shown !== undefined || delta !== undefined" v-bind="part('summary')">
      <span v-if="shown !== undefined" v-bind="part('value')">{{ shown }}</span>
      <span v-if="delta !== undefined" v-bind="part('delta')">
        <Delta :value="delta" :label="deltaLabel" :invert :unstyled />
        <span>{{ text('previous') }}</span>
      </span>
    </div>
    <div v-bind="part('chart')"><slot /></div>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </Panel>
</template>
