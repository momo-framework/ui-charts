<script setup lang="ts">
import { usePart } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { computed } from 'vue'
import { formatterFor, useLocaleCode } from '../format.ts'
import type { ValueFormat } from '../format.ts'
import type { Tone } from '../tokens.ts'
import { toneOfTrend, trendOf } from '../trend.ts'
import Delta from './Delta.vue'
import Sparkline from './Sparkline.vue'

const props = withDefaults(defineProps<{
  label: string
  value: number | string
  trend?: (number | null)[]
  trendLabels?: string[]
  delta?: number
  deltaLabel?: string
  invert?: boolean
  hint?: string
  kind?: 'line' | 'area' | 'bar'
  tone?: Tone
  format?: ValueFormat
  pt?: PassThrough<'root' | 'header' | 'label' | 'value' | 'hint' | 'trend'>
  unstyled?: boolean
}>(), {
  kind: 'area',
})

const part = usePart('stat-trend', props)
const locale = useLocaleCode()
const shown = computed(() => (typeof props.value === 'number' ? formatterFor(locale(), props.format)(props.value) : props.value))
const lineTone = computed<Tone>(() => {
  if (props.tone) {
    return props.tone
  }
  const tone = toneOfTrend(trendOf(props.delta), props.invert)
  return tone === 'neutral' ? 'primary' : tone
})
</script>

<template>
  <div v-bind="part('root')">
    <div v-bind="part('header')">
      <span v-bind="part('label')">{{ label }}</span>
      <Delta v-if="delta !== undefined" :value="delta" :label="deltaLabel" :invert :unstyled />
    </div>
    <span v-bind="part('value')">{{ shown }}</span>
    <span v-if="hint" v-bind="part('hint')">{{ hint }}</span>
    <div v-if="trend?.length" v-bind="part('trend')">
      <Sparkline :data="trend" :labels="trendLabels" :label :kind :tone="lineTone" :format />
    </div>
  </div>
</template>
