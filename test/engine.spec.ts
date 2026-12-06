import { describe, expect, it, vi } from 'vitest'
import type { ChartKind } from '../src/engine.ts'

const SERIES: Record<ChartKind, Record<string, unknown>> = {
  line: { xAxis: { type: 'category', data: ['a'] }, yAxis: {}, series: [{ type: 'line', data: [1] }] },
  bar: { xAxis: { type: 'category', data: ['a'] }, yAxis: {}, series: [{ type: 'bar', data: [1] }, { type: 'line', data: [1] }] },
  pie: { title: { text: '1' }, series: [{ type: 'pie', data: [{ name: 'a', value: 1 }] }] },
  gauge: { series: [{ type: 'gauge', data: [{ value: 1 }] }] },
  radar: { radar: { indicator: [{ name: 'a' }] }, series: [{ type: 'radar', data: [{ value: [1] }] }] },
  heatmap: { xAxis: { type: 'category', data: ['a'] }, yAxis: { type: 'category', data: ['b'] }, visualMap: { min: 0, max: 1 }, series: [{ type: 'heatmap', data: [[0, 0, 1]] }] },
  calendar: { visualMap: { min: 0, max: 1, show: false }, calendar: { range: '2026' }, series: [{ type: 'heatmap', coordinateSystem: 'calendar', data: [['2026-01-01', 1]] }] },
  funnel: { series: [{ type: 'funnel', data: [{ name: 'a', value: 1 }] }] },
  scatter: { xAxis: {}, yAxis: {}, series: [{ type: 'scatter', data: [[1, 2]] }] },
  treemap: { series: [{ type: 'treemap', data: [{ name: 'a', value: 1 }] }, { type: 'sunburst', data: [{ name: 'a', value: 1 }] }] },
  sankey: { series: [{ type: 'sankey', data: [{ name: 'a' }, { name: 'b' }], links: [{ source: 'a', target: 'b', value: 1 }] }] },
  candlestick: { xAxis: { type: 'category', data: ['a'] }, yAxis: {}, series: [{ type: 'candlestick', data: [[1, 2, 0, 3]] }] },
  all: { dataset: { source: [['a', 1]] }, xAxis: { type: 'category' }, yAxis: {}, series: [{ type: 'bar' }] },
}

function host(): HTMLElement {
  const element = document.createElement('div')
  document.body.append(element)
  return element
}

describe('engine', { timeout: 30_000 }, () => {
  it.each(Object.keys(SERIES) as ChartKind[])('loads what %s charts need and draws them in SVG', async (kind) => {
    const { loadEngine } = await import('../src/engine.ts')
    const engine = await loadEngine(kind)
    const chart = engine.init(host(), {}, { renderer: 'svg', width: 400, height: 200 })
    chart.setOption(SERIES[kind])
    expect(chart.getDom().querySelector('svg')).not.toBeNull()
    chart.dispose()
  })

  it('loads every kind by default and only once', async () => {
    const { loadEngine } = await import('../src/engine.ts')
    const first = await loadEngine()
    expect(await loadEngine('all')).toBe(first)
  })

  it('tries again after a failed load', async () => {
    vi.resetModules()
    vi.doMock('../src/kinds/pie.ts', () => {
      throw new Error('offline')
    })
    const { loadEngine } = await import('../src/engine.ts')
    await expect(loadEngine('pie')).rejects.toThrow()
    vi.doUnmock('../src/kinds/pie.ts')
    await expect(loadEngine('pie')).resolves.toHaveProperty('init')
  })
})
