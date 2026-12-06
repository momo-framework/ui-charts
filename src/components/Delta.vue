<script setup lang="ts">
import { Icon, usePart } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { computed } from 'vue'
import { useLocaleCode } from '../format.ts'
import { CHART_ICON } from '../icons.ts'
import { deltaText, toneOfTrend, trendOf } from '../trend.ts'

const props = defineProps<{
  value: number
  label?: string
  invert?: boolean
  pt?: PassThrough<'root'>
  unstyled?: boolean
}>()

const part = usePart('chart-delta', props)
const locale = useLocaleCode()
const trend = computed(() => trendOf(props.value))
const tone = computed(() => toneOfTrend(trend.value, props.invert))
</script>

<template>
  <span v-bind="part('root', { trend, tone })" :data-tone="tone">
    <Icon v-if="trend !== 'flat'" :name="trend === 'up' ? CHART_ICON.up : CHART_ICON.down" />
    <span>{{ label ?? deltaText(value, locale()) }}</span>
  </span>
</template>
