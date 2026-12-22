import type { EChartsType, init } from 'echarts/core'

export interface Engine {
  init: typeof init
}

export type ChartInstance = EChartsType

type Modules = { modules: unknown[] }

const KINDS = {
  line: () => import('./kinds/line.ts'),
  bar: () => import('./kinds/bar.ts'),
  pie: () => import('./kinds/pie.ts'),
  gauge: () => import('./kinds/gauge.ts'),
  radar: () => import('./kinds/radar.ts'),
  heatmap: () => import('./kinds/heatmap.ts'),
  calendar: () => import('./kinds/calendar.ts'),
  funnel: () => import('./kinds/funnel.ts'),
  scatter: () => import('./kinds/scatter.ts'),
  treemap: () => import('./kinds/treemap.ts'),
  sankey: () => import('./kinds/sankey.ts'),
  candlestick: () => import('./kinds/candlestick.ts'),
  all: () => import('./kinds/all.ts'),
} satisfies Record<string, () => Promise<Modules>>

export type ChartKind = keyof typeof KINDS

export type ChartRenderer = 'svg' | 'canvas'

const loading = new Map<ChartKind | 'core' | 'canvas', Promise<unknown>>()

function once<T>(key: ChartKind | 'core' | 'canvas', load: () => Promise<T>): Promise<T> {
  let pending = loading.get(key) as Promise<T> | undefined
  if (!pending) {
    pending = load().catch((error: unknown) => {
      loading.delete(key)
      throw error
    })
    loading.set(key, pending)
  }
  return pending
}

const loadCore = () => once('core', () => import('./core.ts'))

async function register(load: () => Promise<Modules>): Promise<void> {
  const [core, { modules }] = await Promise.all([loadCore(), load()])
  core.use(modules as Parameters<typeof core.use>[0])
}

export async function loadEngine(kind: ChartKind = 'all', renderer: ChartRenderer = 'svg'): Promise<Engine> {
  const [core] = await Promise.all([
    loadCore(),
    once(kind, () => register(KINDS[kind])),
    renderer === 'canvas' ? once('canvas', () => register(() => import('./kinds/canvas.ts'))) : undefined,
  ])
  return core
}
