import { useConfig } from '@momo-framework/ui'
import { onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'
import type { WatchHandle } from 'vue'
import type { Ref, ShallowRef } from 'vue'
import { loadEngine } from './engine.ts'
import type { ChartInstance, ChartKind } from './engine.ts'
import { chartTheme } from './theme.ts'
import { readTokens } from './tokens.ts'
import type { ChartTokens } from './tokens.ts'

export type ChartOption = Record<string, unknown>

export interface ChartSetup {
  kind?: ChartKind
  click?: (params: unknown) => void
}

export interface UseChart {
  chart: ShallowRef<ChartInstance | undefined>
  tokens: ShallowRef<ChartTokens | undefined>
  drawn: ShallowRef<ChartOption | undefined>
  failed: ShallowRef<unknown>
}

const THEME_ATTRIBUTES = ['class', 'style', 'data-theme', 'data-preset', 'data-density']
const watchers = new Set<() => void>()
let observer: MutationObserver | undefined

function onThemeChange(refresh: () => void): () => void {
  watchers.add(refresh)
  if (!observer) {
    observer = new MutationObserver(() => watchers.forEach(run => run()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: THEME_ATTRIBUTES })
    observer.observe(document.head, { childList: true, subtree: true, characterData: true })
  }
  const scheme = matchMedia('(prefers-color-scheme: dark)')
  scheme.addEventListener('change', refresh)
  return () => {
    scheme.removeEventListener('change', refresh)
    watchers.delete(refresh)
    if (!watchers.size) {
      observer?.disconnect()
      observer = undefined
    }
  }
}

export type OptionOf = (tokens: ChartTokens) => ChartOption | undefined

function stillOption(option: ChartOption): ChartOption {
  return { ...option, animation: false }
}

export function useChart(host: Ref<HTMLElement | undefined>, optionOf: OptionOf, setup: ChartSetup = {}): UseChart {
  const config = useConfig()
  const chart = shallowRef<ChartInstance>()
  const tokens = shallowRef<ChartTokens>()
  const failed = shallowRef<unknown>()
  const drawn = shallowRef<ChartOption>()
  let resize: ResizeObserver | undefined
  let stopTheme: (() => void) | undefined
  let stopDraw: WatchHandle | undefined
  let alive = true
  let frame = 0

  onMounted(async () => {
    try {
      const engine = await loadEngine(setup.kind)
      if (!alive || !host.value) {
        return
      }
      const element = host.value
      const firstTokens = readTokens(element)
      const instance = engine.init(element, chartTheme(firstTokens), { renderer: 'svg' })
      chart.value = instance
      tokens.value = firstTokens
      if (setup.click) {
        instance.on('click', setup.click)
      }
      stopDraw = watch(() => optionOf(tokens.value as ChartTokens), (next) => {
        if (next) {
          drawn.value = next
          const still = config.motion === false || matchMedia('(prefers-reduced-motion: reduce)').matches
          instance.setOption(still ? stillOption(next) : next, { notMerge: true, lazyUpdate: true })
        }
      }, { immediate: true })
      resize = new ResizeObserver(() => instance.resize())
      resize.observe(element)
      stopTheme = onThemeChange(() => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          tokens.value = readTokens(element)
          instance.setTheme(chartTheme(tokens.value))
        })
      })
    }
    catch (error) {
      failed.value = error
      console.error('[momo-charts] the chart did not load:', error)
    }
  })

  onBeforeUnmount(() => {
    alive = false
    cancelAnimationFrame(frame)
    resize?.disconnect()
    stopTheme?.()
    stopDraw?.()
    chart.value?.dispose()
    chart.value = undefined
  })

  return { chart, tokens, drawn, failed }
}
