import type { Formatter } from './format.ts'
import type { ChartOption } from './use-chart.ts'
import type { ChartTokens, Tone } from './tokens.ts'

export interface ChartSeries {
  name: string
  data: (number | null)[]
  tone?: Tone
  kind?: 'line' | 'bar' | 'area'
  stack?: string
  axis?: 'start' | 'end'
}

export interface ChartItem {
  name: string
  value: number
  tone?: Tone
}

export type LegendPlacement = 'top' | 'bottom' | 'none'

export interface CartesianInput {
  categories: (string | number)[]
  series: ChartSeries[]
  kind: 'line' | 'bar' | 'area'
  stacked?: boolean
  smooth?: boolean
  horizontal?: boolean
  zoom?: boolean
  rows?: number
  legend?: LegendPlacement
  baseline?: Baseline
  format: Formatter
  axisFormat: Formatter
}

export type Baseline = 'zero' | 'data'

const toneColor = (tokens: ChartTokens, tone: Tone | undefined) => (tone ? tokens.tones[tone] : undefined)

export interface Legend {
  show: false
  placement: LegendPlacement
}

export function legendOf(count: number, placement: LegendPlacement | undefined): Legend {
  return { show: false, placement: placement ?? (count > 1 ? 'bottom' : 'none') }
}

export interface LegendEntry {
  name: string
  color: string
}

type Drawn = { itemStyle?: { color?: unknown }, name?: string }
type DrawnSeries = Drawn & { type?: string, data?: unknown[] }

const BY_ITEM = new Set(['pie', 'funnel', 'radar'])

export function legendEntries(option: ChartOption | undefined, palette: string[]): { placement: LegendPlacement, entries: LegendEntry[] } {
  const legend = option?.legend as Partial<Legend> | undefined
  const placement = legend?.placement ?? 'none'
  if (placement === 'none') {
    return { placement, entries: [] }
  }
  const series = (option?.series ?? []) as DrawnSeries[]
  const first = series[0]
  const drawn = (first && BY_ITEM.has(first.type ?? '') ? first.data ?? [] : series) as Drawn[]
  const entries = drawn.map((item, index) => ({
    name: String(item.name ?? ''),
    color: typeof item.itemStyle?.color === 'string' ? item.itemStyle.color : palette[index % palette.length] ?? '',
  }))
  return { placement, entries }
}

function gridOf(zoom: boolean | undefined, side = false): Record<string, unknown> {
  return {
    left: 0,
    right: side ? 28 : 8,
    top: 8,
    bottom: zoom ? 40 : 0,
    outerBoundsMode: 'same',
    outerBoundsContain: 'axisLabel',
  }
}

const HEX = /^#[0-9a-f]{6}$/i

function areaFill(color: string | undefined, dark: boolean) {
  if (!color || !HEX.test(color)) {
    return { opacity: dark ? 0.24 : 0.16 }
  }
  return {
    color: {
      type: 'linear',
      x: 0,
      y: 0,
      x2: 0,
      y2: 1,
      colorStops: [{ offset: 0, color: `${color}${dark ? '4d' : '33'}` }, { offset: 1, color: `${color}00` }],
    },
  }
}

function rowZoom(rows: number): Record<string, unknown>[] {
  return [
    { type: 'inside', yAxisIndex: 0, startValue: 0, endValue: rows - 1, zoomOnMouseWheel: false, moveOnMouseWheel: true, moveOnMouseMove: false },
    { type: 'slider', yAxisIndex: 0, startValue: 0, endValue: rows - 1, right: 0, width: 12, showDetail: false, brushSelect: false, zoomLock: true },
  ]
}

export function cartesianOption(tokens: ChartTokens, input: CartesianInput): ChartOption {
  const legend = legendOf(input.series.length, input.legend)
  const scrolls = Boolean(input.horizontal && input.rows && input.categories.length > input.rows)
  const twoAxes = input.series.some(series => series.axis === 'end')
  const category = { type: 'category', data: input.categories, boundaryGap: input.kind === 'bar' || input.series.some(series => series.kind === 'bar') }
  const values = (twoAxes ? ['start', 'end'] : ['start']).map((side, index) => ({
    type: 'value',
    scale: input.baseline === 'data',
    axisLabel: { formatter: (value: number) => input.axisFormat(value) },
    splitLine: { show: index === 0 },
    position: input.horizontal ? (side === 'start' ? 'bottom' : 'top') : (side === 'start' ? 'left' : 'right'),
  }))
  const series = input.series.map((item, index) => {
    const kind = item.kind ?? input.kind
    const color = toneColor(tokens, item.tone) ?? tokens.palette[index % tokens.palette.length]
    return {
      name: item.name,
      type: kind === 'bar' ? 'bar' : 'line',
      data: item.data,
      stack: item.stack ?? (input.stacked ? 'total' : undefined),
      smooth: kind !== 'bar' && input.smooth ? 0.3 : false,
      yAxisIndex: input.horizontal ? undefined : (item.axis === 'end' ? 1 : 0),
      xAxisIndex: input.horizontal ? (item.axis === 'end' ? 1 : 0) : undefined,
      itemStyle: {
        color,
        borderRadius: kind === 'bar' ? (input.horizontal ? [0, 3, 3, 0] : [3, 3, 0, 0]) : undefined,
      },
      areaStyle: kind === 'area' ? areaFill(color, tokens.dark) : undefined,
      barMaxWidth: kind === 'bar' ? 32 : undefined,
      emphasis: { focus: 'series' },
    }
  })
  return {
    legend,
    grid: gridOf(input.zoom, scrolls),
    tooltip: { trigger: 'axis', axisPointer: { type: input.kind === 'bar' ? 'shadow' : 'line' }, valueFormatter: input.format },
    xAxis: input.horizontal ? values : category,
    yAxis: input.horizontal ? { ...category, inverse: true } : values,
    dataZoom: scrolls ? rowZoom(input.rows as number) : (input.zoom ? [{ type: 'inside' }, { type: 'slider', height: 24, bottom: 8 }] : undefined),
    series,
  }
}

export interface PieInput {
  items: ChartItem[]
  donut?: boolean
  half?: boolean
  legend?: LegendPlacement
  center?: string
  format: Formatter
}

export function pieOption(tokens: ChartTokens, input: PieInput): ChartOption {
  const legend = legendOf(input.items.length, input.legend)
  const inner = input.donut || input.center !== undefined ? '62%' : 0
  const middle = input.half ? '75%' : '50%'
  return {
    legend,
    tooltip: { trigger: 'item', valueFormatter: input.format },
    title: input.center === undefined
      ? undefined
      : { text: input.center, left: '50%', top: input.half ? '58%' : middle, textAlign: 'center', textVerticalAlign: 'middle', padding: 0, textStyle: { color: tokens.text, fontSize: tokens.fontSize * 1.75, fontWeight: 600 } },
    series: [{
      type: 'pie',
      radius: [inner, input.half ? '100%' : '82%'],
      center: ['50%', middle],
      startAngle: input.half ? 180 : 90,
      endAngle: input.half ? 360 : 'auto',
      avoidLabelOverlap: true,
      label: { show: false },
      labelLine: { show: false },
      emphasis: { scale: true, scaleSize: 4 },
      data: input.items.map(item => ({ name: item.name, value: item.value, itemStyle: item.tone ? { color: tokens.tones[item.tone] } : undefined })),
    }],
  }
}

export interface GaugeInput {
  value: number
  min: number
  max: number
  tone?: Tone
  label?: string
  format: Formatter
}

export function gaugeOption(tokens: ChartTokens, input: GaugeInput): ChartOption {
  const color = toneColor(tokens, input.tone) ?? tokens.tones.primary
  return {
    series: [{
      type: 'gauge',
      min: input.min,
      max: input.max,
      startAngle: 200,
      endAngle: -20,
      radius: '100%',
      center: ['50%', '60%'],
      progress: { show: true, roundCap: true, width: 12, itemStyle: { color } },
      axisLine: { roundCap: true, lineStyle: { width: 12, color: [[1, tokens.sunken]] } },
      pointer: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      anchor: { show: false },
      title: { show: input.label !== undefined, offsetCenter: [0, '30%'], color: tokens.muted, fontSize: tokens.fontSize },
      detail: { valueAnimation: true, offsetCenter: [0, '-5%'], color: tokens.text, fontSize: tokens.fontSize * 2.25, fontWeight: 600, formatter: (value: number) => input.format(value) },
      data: [{ value: input.value, name: input.label ?? '' }],
    }],
  }
}

export interface RadarInput {
  indicators: { name: string, max?: number }[]
  series: { name: string, data: number[], tone?: Tone }[]
  legend?: LegendPlacement
  format: Formatter
}

export function radarOption(tokens: ChartTokens, input: RadarInput): ChartOption {
  const legend = legendOf(input.series.length, input.legend)
  return {
    legend,
    tooltip: { trigger: 'item', valueFormatter: input.format },
    radar: { indicator: input.indicators, radius: '68%', center: ['50%', '50%'] },
    series: [{
      type: 'radar',
      symbol: 'none',
      data: input.series.map((item, index) => {
        const color = toneColor(tokens, item.tone) ?? tokens.palette[index % tokens.palette.length]
        return { name: item.name, value: item.data, itemStyle: { color }, lineStyle: { color, width: 2 }, areaStyle: { color, opacity: 0.12 } }
      }),
    }],
  }
}

export interface HeatmapInput {
  x: string[]
  y: string[]
  values: [number, number, number][]
  tone?: Tone
  format: Formatter
}

function scaleOf(values: number[]): { min: number, max: number } {
  return values.length ? { min: Math.min(...values), max: Math.max(...values) } : { min: 0, max: 1 }
}

export function heatmapOption(tokens: ChartTokens, input: HeatmapInput): ChartOption {
  const color = toneColor(tokens, input.tone) ?? tokens.tones.primary
  return {
    tooltip: { trigger: 'item', valueFormatter: input.format },
    grid: { left: 0, right: 0, top: 0, bottom: 32, outerBoundsMode: 'same', outerBoundsContain: 'axisLabel' },
    xAxis: { type: 'category', data: input.x, splitArea: { show: false }, axisLine: { show: false } },
    yAxis: { type: 'category', data: input.y, splitArea: { show: false }, axisLine: { show: false } },
    visualMap: { ...scaleOf(input.values.map(value => value[2])), calculable: false, orient: 'horizontal', left: 'center', bottom: 0, itemHeight: 120, itemWidth: 10, inRange: { color: [tokens.sunken, color] }, formatter: (value: number) => input.format(value) },
    series: [{ type: 'heatmap', data: input.values, itemStyle: { borderColor: tokens.surface, borderWidth: 2, borderRadius: 3 }, emphasis: { itemStyle: { borderColor: tokens.text } } }],
  }
}

export interface CalendarInput {
  range: string | [string, string]
  values: [string, number][]
  tone?: Tone
  locale: string
  format: Formatter
}

export function calendarOption(tokens: ChartTokens, input: CalendarInput): ChartOption {
  const color = toneColor(tokens, input.tone) ?? tokens.tones.primary
  const firstDay = weekStart(input.locale)
  return {
    tooltip: { trigger: 'item', formatter: (params: { value: [string, number] }) => `${params.value[0]}: ${input.format(params.value[1])}` },
    visualMap: { ...scaleOf(input.values.map(value => value[1])), show: false, inRange: { color: [tokens.sunken, color] } },
    calendar: {
      range: input.range,
      top: 24,
      left: 48,
      right: 8,
      bottom: 8,
      cellSize: ['auto', 14],
      splitLine: { show: false },
      itemStyle: { color: tokens.sunken, borderColor: tokens.surface, borderWidth: 3 },
      yearLabel: { show: false },
      dayLabel: { firstDay, nameMap: weekdays(input.locale), color: tokens.muted, fontSize: tokens.fontSize },
      monthLabel: { nameMap: months(input.locale), color: tokens.muted, fontSize: tokens.fontSize },
    },
    series: [{ type: 'heatmap', coordinateSystem: 'calendar', data: input.values }],
  }
}

type WeekInfoLocale = Intl.Locale & { getWeekInfo?: () => { firstDay: number }, weekInfo?: { firstDay: number } }

export function weekStart(locale: string): number {
  const info = new Intl.Locale(locale) as WeekInfoLocale
  const firstDay = info.getWeekInfo?.().firstDay ?? info.weekInfo?.firstDay ?? 1
  return firstDay % 7
}

export function weekdays(locale: string): string[] {
  const names = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' })
  return Array.from({ length: 7 }, (_, day) => names.format(new Date(Date.UTC(2023, 0, 1 + day))))
}

export function months(locale: string): string[] {
  const names = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
  return Array.from({ length: 12 }, (_, month) => names.format(new Date(Date.UTC(2023, month, 1))))
}

export interface FunnelInput {
  items: ChartItem[]
  legend?: LegendPlacement
  format: Formatter
}

export function funnelOption(tokens: ChartTokens, input: FunnelInput): ChartOption {
  const legend = legendOf(input.items.length, input.legend ?? 'none')
  return {
    legend,
    tooltip: { trigger: 'item', valueFormatter: input.format },
    series: [{
      type: 'funnel',
      left: '10%',
      right: '10%',
      top: 8,
      bottom: 8,
      minSize: '20%',
      gap: 2,
      sort: 'descending',
      label: { show: true, position: 'inside', color: '#fff', formatter: (params: { name: string, value: number }) => `${params.name}\n${input.format(params.value)}` },
      itemStyle: { borderWidth: 0 },
      data: input.items.map(item => ({ name: item.name, value: item.value, itemStyle: item.tone ? { color: tokens.tones[item.tone] } : undefined })),
    }],
  }
}

export interface ScatterInput {
  series: { name: string, data: [number, number, number?][], tone?: Tone }[]
  legend?: LegendPlacement
  bubble?: boolean
  format: Formatter
  axisFormat: Formatter
}

export function scatterOption(tokens: ChartTokens, input: ScatterInput): ChartOption {
  const legend = legendOf(input.series.length, input.legend)
  const sizes = input.series.flatMap(series => series.data.map(point => point[2] ?? 0))
  const largest = Math.max(1, ...sizes)
  return {
    legend,
    grid: gridOf(false),
    tooltip: { trigger: 'item', formatter: (params: { seriesName: string, value: [number, number, number?] }) => `${params.seriesName}<br>${input.format(params.value[0])} · ${input.format(params.value[1])}` },
    xAxis: { type: 'value', scale: true, axisLabel: { formatter: (value: number) => input.axisFormat(value) }, splitLine: { show: false } },
    yAxis: { type: 'value', scale: true, axisLabel: { formatter: (value: number) => input.axisFormat(value) } },
    series: input.series.map((item, index) => ({
      name: item.name,
      type: 'scatter',
      data: item.data,
      symbolSize: input.bubble ? (value: [number, number, number?]) => 8 + 32 * Math.sqrt((value[2] ?? 0) / largest) : 8,
      itemStyle: { color: toneColor(tokens, item.tone) ?? tokens.palette[index % tokens.palette.length], opacity: 0.8 },
      emphasis: { focus: 'series' },
    })),
  }
}

export interface TreeNode {
  name: string
  value?: number
  tone?: Tone
  children?: TreeNode[]
}

export interface TreemapInput {
  items: TreeNode[]
  sunburst?: boolean
  format: Formatter
}

function paintTree(tokens: ChartTokens, nodes: TreeNode[]): Record<string, unknown>[] {
  return nodes.map(node => ({
    name: node.name,
    value: node.value,
    itemStyle: node.tone ? { color: tokens.tones[node.tone] } : undefined,
    children: node.children ? paintTree(tokens, node.children) : undefined,
  }))
}

export function treemapOption(tokens: ChartTokens, input: TreemapInput): ChartOption {
  const data = paintTree(tokens, input.items)
  if (input.sunburst) {
    return {
      tooltip: { trigger: 'item', valueFormatter: input.format },
      series: [{ type: 'sunburst', data, radius: ['18%', '95%'], sort: undefined, itemStyle: { borderColor: tokens.surface, borderWidth: 2 }, label: { color: '#fff', minAngle: 12 } }],
    }
  }
  return {
    tooltip: { trigger: 'item', valueFormatter: input.format },
    series: [{
      type: 'treemap',
      data,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      roam: false,
      nodeClick: false,
      breadcrumb: { show: false },
      label: { show: true, color: '#fff', fontFamily: tokens.font, fontSize: tokens.fontSize },
      upperLabel: { show: false },
      itemStyle: { borderColor: tokens.surface, borderWidth: 2, gapWidth: 2, borderRadius: 3 },
      levels: [{ itemStyle: { borderWidth: 0, gapWidth: 2 } }, { itemStyle: { borderColor: tokens.surface, borderWidth: 0, gapWidth: 2 } }],
    }],
  }
}

export interface SankeyInput {
  nodes: { name: string, tone?: Tone }[]
  links: { source: string, target: string, value: number }[]
  format: Formatter
}

export function sankeyOption(tokens: ChartTokens, input: SankeyInput): ChartOption {
  return {
    tooltip: { trigger: 'item', valueFormatter: input.format },
    series: [{
      type: 'sankey',
      left: 8,
      right: 96,
      top: 8,
      bottom: 8,
      nodeGap: 12,
      nodeWidth: 12,
      emphasis: { focus: 'adjacency' },
      label: { color: tokens.text, fontFamily: tokens.font, fontSize: tokens.fontSize },
      lineStyle: { color: 'gradient', opacity: 0.3, curveness: 0.5 },
      itemStyle: { borderWidth: 0 },
      data: input.nodes.map((node, index) => ({ name: node.name, itemStyle: { color: toneColor(tokens, node.tone) ?? tokens.palette[index % tokens.palette.length] } })),
      links: input.links,
    }],
  }
}

export interface CandlestickInput {
  categories: string[]
  values: [number, number, number, number][]
  zoom?: boolean
  format: Formatter
  axisFormat: Formatter
}

export function candlestickOption(tokens: ChartTokens, input: CandlestickInput): ChartOption {
  return {
    grid: gridOf(input.zoom),
    tooltip: { trigger: 'axis', axisPointer: { type: 'cross' }, valueFormatter: input.format },
    xAxis: { type: 'category', data: input.categories, boundaryGap: true },
    yAxis: { type: 'value', scale: true, axisLabel: { formatter: (value: number) => input.axisFormat(value) } },
    dataZoom: input.zoom ? [{ type: 'inside' }, { type: 'slider', height: 24, bottom: 8 }] : undefined,
    series: [{ type: 'candlestick', data: input.values, itemStyle: { color: tokens.tones.positive, color0: tokens.tones.negative, borderColor: tokens.tones.positive, borderColor0: tokens.tones.negative } }],
  }
}

export interface SparklineInput {
  data: (number | null)[]
  kind: 'line' | 'area' | 'bar'
  tone?: Tone
  format: Formatter
  labels?: string[]
}

export function sparklineOption(tokens: ChartTokens, input: SparklineInput): ChartOption {
  const color = toneColor(tokens, input.tone) ?? tokens.tones.primary
  return {
    animation: false,
    grid: { left: 1, right: 1, top: 2, bottom: 1 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' }, valueFormatter: input.format, confine: true },
    xAxis: { type: 'category', data: input.labels ?? input.data.map((_, index) => index + 1), show: false, boundaryGap: input.kind === 'bar' },
    yAxis: { type: 'value', show: false, scale: input.kind !== 'bar' },
    series: [{
      type: input.kind === 'bar' ? 'bar' : 'line',
      data: input.data,
      smooth: 0.3,
      symbol: 'none',
      lineStyle: { width: 1.5, color },
      itemStyle: { color, borderRadius: 1 },
      areaStyle: input.kind === 'area' ? areaFill(color, tokens.dark) : undefined,
      barCategoryGap: '30%',
    }],
  }
}
