import type { Formatter } from './format.ts'
import type { ChartOption } from './use-chart.ts'

export interface ChartCell {
  text: string
  params: { seriesIndex: number, seriesName: string, seriesType: string, dataIndex: number, name: string, value: unknown }
}

export interface ChartRow {
  name: string
  cells: (ChartCell | null)[]
}

export interface ChartTable {
  columns: string[]
  rows: ChartRow[]
}

export type TableSlot = (data: ChartTable & { select: (params: unknown) => void }) => unknown

interface Item {
  name?: string
  value?: unknown
  children?: Item[]
}

interface Series {
  name?: string
  type?: string
  coordinateSystem?: string
  data?: unknown[]
  links?: { source: string, target: string, value: number }[]
}

interface Axis {
  type?: string
  data?: unknown[]
}

type Place = { row: string, value: unknown, shown?: unknown }

const isItem = (point: unknown): point is Item => typeof point === 'object' && point !== null && !Array.isArray(point)
const valueIn = (point: unknown) => (isItem(point) ? point.value : point)
const axisOf = (axis: unknown) => ([axis].flat() as (Axis | undefined)[]).find(one => one?.type === 'category')

function leaves(items: Item[], above: string[] = []): Item[] {
  return items.flatMap((item) => {
    const path = [...above, String(item.name ?? '')]
    return item.children?.length ? leaves(item.children, path) : [{ name: path.join(' / '), value: item.value }]
  })
}

function placesOf(series: Series, option: ChartOption): Place[] {
  const data = series.data ?? []
  const [x, y] = [axisOf(option.xAxis), axisOf(option.yAxis)]
  if (series.links) {
    return series.links.map(link => ({ row: `${link.source} → ${link.target}`, value: link.value }))
  }
  if (series.type === 'treemap' || series.type === 'sunburst') {
    return leaves(data as Item[]).map(item => ({ row: String(item.name), value: item.value }))
  }
  if (series.type === 'heatmap' && series.coordinateSystem !== 'calendar' && x && y) {
    return data.map((point) => {
      const [column, row, value] = valueIn(point) as [number, number, number]
      return { row: `${String(y.data?.[row])}, ${String(x.data?.[column])}`, value: valueIn(point), shown: value }
    })
  }
  if (series.coordinateSystem === 'calendar') {
    return data.map(point => ({ row: String((valueIn(point) as unknown[])[0]), value: valueIn(point), shown: (valueIn(point) as unknown[])[1] }))
  }
  const names = (x ?? y)?.data
  return data.map((point, index) => ({ row: String((isItem(point) ? point.name : undefined) ?? names?.[index] ?? index + 1), value: valueIn(point) }))
}

function radarTable(option: ChartOption, series: Series, text: (value: unknown) => string): ChartTable {
  const items = (series.data ?? []) as { name?: string, value: unknown[] }[]
  const indicators = ([option.radar].flat()[0] as { indicator: { name: string }[] }).indicator
  return {
    columns: items.map(item => String(item.name ?? '')),
    rows: indicators.map((indicator, at) => ({
      name: indicator.name,
      cells: items.map((item, dataIndex) => ({ text: text(item.value[at]), params: { seriesIndex: 0, seriesName: '', seriesType: 'radar', dataIndex, name: String(item.name ?? ''), value: item.value } })),
    })),
  }
}

export function tableOf(option: ChartOption | undefined, format: Formatter): ChartTable {
  const all = [option?.series ?? []].flat() as Series[]
  const own = (option?.tooltip as { valueFormatter?: Formatter } | undefined)?.valueFormatter ?? format
  const text = (value: unknown): string => [value].flat().map(one => own(one)).join(' · ')
  if (option && all[0]?.type === 'radar') {
    return radarTable(option, all[0], text)
  }
  const rows = new Map<string, ChartRow>()
  all.forEach((series, seriesIndex) => {
    const seen = new Map<string, number>()
    placesOf(series, option as ChartOption).forEach(({ row, value, shown }, dataIndex) => {
      const times = seen.get(row) ?? 0
      seen.set(row, times + 1)
      const key = JSON.stringify([row, times])
      const line = rows.get(key) ?? { name: row, cells: all.map(() => null) }
      line.cells[seriesIndex] = { text: text(shown ?? value), params: { seriesIndex, seriesName: series.name ?? '', seriesType: series.type ?? '', dataIndex, name: row, value } }
      rows.set(key, line)
    })
  })
  return { columns: all.map(series => series.name ?? ''), rows: [...rows.values()] }
}
