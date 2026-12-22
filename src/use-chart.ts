import { useConfig } from '@momo-framework/ui'
import { onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'
import type { Ref, ShallowRef } from 'vue'
import { loadEngine } from './engine.ts'
import type { ChartInstance, ChartKind, ChartRenderer, Engine } from './engine.ts'
import { chartTheme } from './theme.ts'
import { onThemeChange } from './theme-watch.ts'
import { readTokens } from './tokens.ts'
import type { ChartTokens } from './tokens.ts'

export type ChartOption = Record<string, unknown>

export interface ChartSetup {
  kind?: ChartKind | (() => ChartKind | undefined)
  renderer?: ChartRenderer | (() => ChartRenderer | undefined)
  click?: (params: unknown) => void
}

export interface UseChart {
  chart: ShallowRef<ChartInstance | undefined>
  tokens: ShallowRef<ChartTokens | undefined>
  drawn: ShallowRef<ChartOption | undefined>
  failed: ShallowRef<unknown>
  hidden: ShallowRef<ReadonlySet<string>>
  retry: () => Promise<void>
}

export type OptionOf = (tokens: ChartTokens) => ChartOption | undefined

function stillOption(option: ChartOption): ChartOption {
  return { ...option, animation: false }
}

const valueOf = <T>(value: T | (() => T)): T => (typeof value === 'function' ? (value as () => T)() : value)

function withHidden(option: ChartOption, hidden: ReadonlySet<string>): ChartOption {
  if (hidden.size === 0 || !option.legend) {
    return option
  }
  const selected = Object.fromEntries([...hidden].map(name => [name, false]))
  return { ...option, legend: [option.legend].flat().map(legend => ({ ...legend as object, selected })) }
}

export function useChart(host: Ref<HTMLElement | undefined>, optionOf: OptionOf, setup: ChartSetup = {}): UseChart {
  const config = useConfig()
  const chart = shallowRef<ChartInstance>()
  const tokens = shallowRef<ChartTokens>()
  const failed = shallowRef<unknown>()
  const drawn = shallowRef<ChartOption>()
  const hidden = shallowRef<ReadonlySet<string>>(new Set())
  const wanted = () => ({ kind: valueOf(setup.kind), renderer: valueOf(setup.renderer) ?? 'svg' })
  let stops: (() => void)[] = []
  let stopDraw: (() => void) | undefined
  let loaded: ReturnType<typeof wanted> | undefined
  let attempt = 0
  let frame = 0

  function fail(error: unknown): void {
    failed.value = error
    console.error('[momo-charts] the chart did not load:', error)
  }

  function close(): void {
    cancelAnimationFrame(frame)
    stopDraw?.()
    stops.forEach(stop => stop())
    stops = []
    chart.value?.dispose()
    chart.value = undefined
  }

  function repaint(element: HTMLElement, instance: ChartInstance): void {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const next = readTokens(element)
      if (JSON.stringify(next) !== JSON.stringify(tokens.value)) {
        instance.setTheme(chartTheme(next))
        tokens.value = next
      }
    })
  }

  function open(engine: Engine, element: HTMLElement, renderer: ChartRenderer): void {
    close()
    tokens.value = readTokens(element)
    const instance = engine.init(element, chartTheme(tokens.value), { renderer })
    chart.value = instance
    if (setup.click) {
      instance.on('click', setup.click)
    }
    for (const event of ['legendselectchanged', 'legendselectall', 'legendinverseselect']) {
      instance.on(event, (params: unknown) => {
        const { selected } = params as { selected: Record<string, boolean> }
        hidden.value = new Set(Object.keys(selected).filter(name => !selected[name]))
      })
    }
    const resize = new ResizeObserver(() => instance.resize())
    resize.observe(element)
    stops = [() => resize.disconnect(), onThemeChange(element, () => repaint(element, instance))]
  }

  function read(): { option?: ChartOption, error?: unknown } {
    try {
      return { option: optionOf(tokens.value as ChartTokens) }
    }
    catch (error) {
      return { error }
    }
  }

  function draw({ option, error }: ReturnType<typeof read>): void {
    const { kind, renderer } = wanted()
    if (loaded?.kind !== kind || loaded?.renderer !== renderer) {
      return
    }
    try {
      if (error) {
        throw error
      }
      if (option) {
        const still = config.motion === false || matchMedia('(prefers-reduced-motion: reduce)').matches
        chart.value?.setOption(withHidden(still ? stillOption(option) : option, hidden.value), { notMerge: true })
      }
      else {
        chart.value?.clear()
      }
      drawn.value = option
      failed.value = undefined
    }
    catch (caught) {
      fail(caught)
    }
  }

  async function start(): Promise<void> {
    const current = ++attempt
    const next = wanted()
    try {
      const engine = await loadEngine(next.kind, next.renderer)
      if (current !== attempt || !host.value) {
        return
      }
      if (!chart.value || loaded?.renderer !== next.renderer) {
        open(engine, host.value, next.renderer)
      }
      loaded = next
      stopDraw?.()
      stopDraw = watch(read, draw, { immediate: true })
    }
    catch (error) {
      if (current === attempt) {
        fail(error)
      }
    }
  }

  onMounted(() => {
    void start()
    watch(() => Object.values(wanted()).join(), start)
  })

  onBeforeUnmount(() => {
    attempt += 1
    close()
  })

  return { chart, tokens, drawn, failed, hidden, retry: start }
}
