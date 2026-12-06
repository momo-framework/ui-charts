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

const loading = new Map<ChartKind | 'core', Promise<unknown>>()

function once<T>(key: ChartKind | 'core', load: () => Promise<T>): Promise<T> {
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

export async function loadEngine(kind: ChartKind = 'all'): Promise<Engine> {
  const [core, part] = await Promise.all([once('core', () => import('./core.ts')), once(kind, KINDS[kind])])
  core.use(part.modules as Parameters<typeof core.use>[0])
  return core
}
