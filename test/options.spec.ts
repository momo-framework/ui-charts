import { describe, expect, it, vi } from 'vitest'
import { calendarOption, candlestickOption, cartesianOption, funnelOption, gaugeOption, heatmapOption, legendEntries, legendOf, months, pieOption, radarOption, sankeyOption, scatterOption, sparklineOption, treemapOption, weekdays, weekStart } from '../src/options.ts'
import { sampleTokens } from './tokens.ts'

const format = (value: unknown) => `v${String(value)}`
const tokens = sampleTokens()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = Record<string, any>

describe('legend', () => {
  it('shows below for many series and hides for one', () => {
    expect(legendOf(2, undefined)).toEqual({ show: false, placement: 'bottom' })
    expect(legendOf(1, undefined)).toEqual({ show: false, placement: 'none' })
    expect(legendOf(1, 'top')).toEqual({ show: false, placement: 'top' })
    expect(legendOf(3, 'none')).toEqual({ show: false, placement: 'none' })
  })

  it('lists series or items with their colours for the kit legend', () => {
    const palette = ['#111111', '#222222']
    const bars = cartesianOption(tokens, { categories: ['a'], series: [{ name: 'A', data: [1] }, { name: 'B', data: [2], tone: 'negative' }], kind: 'bar', format, axisFormat: format })
    expect(legendEntries(bars, palette)).toEqual({ placement: 'bottom', entries: [{ name: 'A', color: '#0088aa' }, { name: 'B', color: '#dd3333' }] })
    const pie = pieOption(tokens, { items: [{ name: 'x', value: 1 }, { name: 'y', value: 2, tone: 'positive' }, { name: 'z', value: 3 }], format })
    expect(legendEntries(pie, palette).entries).toEqual([{ name: 'x', color: '#111111' }, { name: 'y', color: '#00aa55' }, { name: 'z', color: '#111111' }])
    expect(legendEntries({ legend: { placement: 'top' }, series: [{ type: 'pie' }, {}] }, []).entries).toEqual([])
    expect(legendEntries({ legend: { placement: 'top' }, series: [{ itemStyle: {} }] }, []).entries).toEqual([{ name: '', color: '' }])
    expect(legendEntries({ legend: { placement: 'top' } }, palette).entries).toEqual([])
    expect(legendEntries(undefined, palette)).toEqual({ placement: 'none', entries: [] })
    expect(legendEntries({}, palette)).toEqual({ placement: 'none', entries: [] })
  })
})

describe('cartesian', () => {
  const series = [{ name: 'Calls', data: [1, 2] }, { name: 'Missed', data: [0, 1], tone: 'negative' as const, axis: 'end' as const, kind: 'bar' as const }]

  it('draws lines on two axes with a legend and the zoom', () => {
    const option = cartesianOption(tokens, { categories: ['a', 'b'], series, kind: 'area', smooth: true, zoom: true, legend: 'bottom', format, axisFormat: format }) as Loose
    expect(option.yAxis).toHaveLength(2)
    expect(option.yAxis[0].position).toBe('left')
    expect(option.yAxis[1].position).toBe('right')
    expect(option.yAxis[0].axisLabel.formatter(5)).toBe('v5')
    expect(option.yAxis[0].scale).toBe(false)
    const rates = cartesianOption(tokens, { categories: ['a', 'b'], series: [{ name: 'USD', data: [359.6, 360] }], kind: 'line', baseline: 'data', format, axisFormat: format }) as Loose
    expect(rates.yAxis[0].scale).toBe(true)
    expect(option.xAxis.boundaryGap).toBe(true)
    expect(option.series[0].areaStyle.color.colorStops[0].color).toBe('#0088aa33')
    expect(option.series[0].smooth).toBe(0.3)
    expect(option.series[1].itemStyle.color).toBe('#dd3333')
    expect(option.series[1].yAxisIndex).toBe(1)
    expect(option.series[1].smooth).toBe(false)
    expect(option.dataZoom[1].bottom).toBe(8)
    expect(option.grid.bottom).toBe(40)
    expect(option.grid.outerBoundsMode).toBe('same')
    expect(option.tooltip.axisPointer.type).toBe('line')
  })

  it('lays bars on their side and stacks them', () => {
    const option = cartesianOption(tokens, { categories: ['a'], series, kind: 'bar', horizontal: true, stacked: true, legend: 'top', format, axisFormat: format }) as Loose
    expect(option.yAxis.inverse).toBe(true)
    expect(option.xAxis[0].position).toBe('bottom')
    expect(option.xAxis[1].position).toBe('top')
    expect(option.series[0].stack).toBe('total')
    expect(option.series[0].xAxisIndex).toBe(0)
    expect(option.series[1].xAxisIndex).toBe(1)
    expect(option.series[0].itemStyle.borderRadius).toEqual([0, 3, 3, 0])
    expect(option.grid.top).toBe(8)
    expect(option.tooltip.axisPointer.type).toBe('shadow')
    expect(option.dataZoom).toBeUndefined()
  })

  it('scrolls side bars by rows when there are more than fit', () => {
    const categories = Array.from({ length: 20 }, (_, index) => `job ${index}`)
    const option = cartesianOption(tokens, { categories, series: [{ name: 'Runs', data: categories.map(() => 1) }], kind: 'bar', horizontal: true, rows: 16, format, axisFormat: format }) as Loose
    expect(option.dataZoom[0]).toMatchObject({ type: 'inside', yAxisIndex: 0, startValue: 0, endValue: 15 })
    expect(option.dataZoom[1]).toMatchObject({ type: 'slider', yAxisIndex: 0, endValue: 15 })
    expect(option.grid.right).toBe(28)
    const fits = cartesianOption(tokens, { categories: categories.slice(0, 3), series: [{ name: 'Runs', data: [1, 2, 3] }], kind: 'bar', horizontal: true, rows: 16, format, axisFormat: format }) as Loose
    expect(fits.dataZoom).toBeUndefined()
    expect(fits.grid.right).toBe(8)
  })

  it('draws columns one axis high with rounded tops and wraps the palette', () => {
    const many = Array.from({ length: 4 }, (_, index) => ({ name: `s${index}`, data: [index] }))
    const option = cartesianOption(tokens, { categories: ['a'], series: many, kind: 'bar', zoom: true, legend: 'none', format, axisFormat: format }) as Loose
    expect(option.yAxis).toHaveLength(1)
    expect(option.series[0].itemStyle.borderRadius).toEqual([3, 3, 0, 0])
    expect(option.series[3].itemStyle.color).toBe('#0088aa')
    expect(option.dataZoom[1].bottom).toBe(8)
  })

  it('fades an area by opacity when the colour is not hex, stronger in the dark', () => {
    const plain = { ...sampleTokens(true), palette: ['rgb(1, 2, 3)'] }
    const option = cartesianOption(plain, { categories: ['a'], series: [{ name: 'x', data: [1] }], kind: 'area', format, axisFormat: format }) as Loose
    expect(option.series[0].areaStyle).toEqual({ opacity: 0.24 })
    const light = cartesianOption({ ...tokens, palette: ['red'] }, { categories: ['a'], series: [{ name: 'x', data: [1] }], kind: 'area', format, axisFormat: format }) as Loose
    expect(light.series[0].areaStyle).toEqual({ opacity: 0.16 })
    const dark = cartesianOption(sampleTokens(true), { categories: ['a'], series: [{ name: 'x', data: [1] }], kind: 'area', format, axisFormat: format }) as Loose
    expect(dark.series[0].areaStyle.color.colorStops[0].color).toBe('#0088aa4d')
  })
})

describe('pie', () => {
  const items = [{ name: 'a', value: 1, tone: 'positive' as const }, { name: 'b', value: 2 }]

  it('draws a donut with the total in the middle', () => {
    const option = pieOption(tokens, { items, donut: true, center: '3', format }) as Loose
    expect(option.series[0].radius).toEqual(['62%', '82%'])
    expect(option.series[0].center).toEqual(['50%', '50%'])
    expect(option.title.text).toBe('3')
    expect(option.title).toMatchObject({ top: '50%', left: '50%', textAlign: 'center', textVerticalAlign: 'middle', padding: 0 })
    expect(option.series[0].data[0].itemStyle.color).toBe('#00aa55')
    expect(option.series[0].data[1].itemStyle).toBeUndefined()
  })

  it('draws a half ring and a plain pie', () => {
    const half = pieOption(tokens, { items, half: true, center: '3', legend: 'none', format }) as Loose
    expect(half.series[0].startAngle).toBe(180)
    expect(half.series[0].center).toEqual(['50%', '75%'])
    expect(half.title.top).toBe('58%')
    const plain = pieOption(tokens, { items: [items[0]!], format }) as Loose
    expect(plain.series[0].radius).toEqual([0, '82%'])
    expect(plain.series[0].center).toEqual(['50%', '50%'])
    expect(plain.title).toBeUndefined()
  })

  it('keeps the total in the middle of the ring with the legend on top', () => {
    const option = pieOption(tokens, { items, donut: true, center: '3', legend: 'top', format }) as Loose
    expect(option.series[0].center).toEqual(['50%', '50%'])
    expect(option.title.top).toBe('50%')
  })
})

describe('other charts', () => {
  it('draws a gauge with and without a caption', () => {
    const withCaption = gaugeOption(tokens, { value: 40, min: 0, max: 100, tone: 'warning', label: 'Load', format }) as Loose
    expect(withCaption.series[0].progress.itemStyle.color).toBe('#ddaa00')
    expect(withCaption.series[0].title.show).toBe(true)
    expect(withCaption.series[0].detail.formatter(40)).toBe('v40')
    const bare = gaugeOption(tokens, { value: 1, min: 0, max: 2, format }) as Loose
    expect(bare.series[0].progress.itemStyle.color).toBe('#0088aa')
    expect(bare.series[0].data[0].name).toBe('')
  })

  it('draws a radar', () => {
    const option = radarOption(tokens, { indicators: [{ name: 'a' }], series: [{ name: 'x', data: [1] }, { name: 'y', data: [2], tone: 'info' }], format }) as Loose
    expect(option.radar.center).toEqual(['50%', '50%'])
    expect(option.series[0].data[1].itemStyle.color).toBe('#3388ff')
    const single = radarOption(tokens, { indicators: [], series: [{ name: 'x', data: [] }], format }) as Loose
    expect(single.radar.center).toEqual(['50%', '50%'])
  })

  it('draws a heatmap with its scale', () => {
    const option = heatmapOption(tokens, { x: ['a'], y: ['b'], values: [[0, 0, 2], [0, 0, 9]], tone: 'positive', format }) as Loose
    expect(option.visualMap.min).toBe(2)
    expect(option.visualMap.max).toBe(9)
    expect(option.visualMap.inRange.color[1]).toBe('#00aa55')
    expect(option.visualMap.formatter(3)).toBe('v3')
    const empty = heatmapOption(tokens, { x: [], y: [], values: [], format }) as Loose
    expect(empty.visualMap.max).toBe(1)
  })

  it('draws a calendar in the language', () => {
    const option = calendarOption(tokens, { range: '2026', values: [['2026-01-02', 4]], locale: 'ru', format }) as Loose
    expect(option.calendar.dayLabel.nameMap).toHaveLength(7)
    expect(option.calendar.monthLabel.nameMap[0]).toMatch(/янв/)
    expect(option.tooltip.formatter({ value: ['2026-01-02', 4] })).toBe('2026-01-02: v4')
    const toned = calendarOption(tokens, { range: '2026', values: [], tone: 'info', locale: 'en', format }) as Loose
    expect(toned.visualMap.inRange.color[1]).toBe('#3388ff')
  })

  it('reads the first day of the week from either shape of the week info', () => {
    const Locale = Intl.Locale
    const shapes = [{ getWeekInfo: () => ({ firstDay: 7 }) }, { weekInfo: { firstDay: 6 } }, {}]
    const days: number[] = []
    for (const shape of shapes) {
      vi.spyOn(Intl, 'Locale').mockImplementation(function () {
        return shape as Intl.Locale
      } as unknown as typeof Intl.Locale)
      days.push(weekStart('xx'))
    }
    vi.mocked(Intl.Locale).mockRestore()
    expect(Intl.Locale).toBe(Locale)
    expect(days).toEqual([0, 6, 1])
  })

  it('starts the week where the language does', () => {
    expect(weekStart('ru')).toBe(1)
    expect(weekStart('en-US')).toBe(0)
    expect(weekdays('en')[0]).toBe('Sun')
    expect(months('en')[11]).toBe('Dec')
  })

  it('draws a funnel with labels', () => {
    const option = funnelOption(tokens, { items: [{ name: 'Leads', value: 10, tone: 'info' }, { name: 'Won', value: 2 }], format }) as Loose
    expect(option.legend.show).toBe(false)
    expect(option.series[0].bottom).toBe(8)
    expect(option.series[0].label.formatter({ name: 'Won', value: 2 })).toBe('Won\nv2')
    expect(option.series[0].data[0].itemStyle.color).toBe('#3388ff')
    expect(option.series[0].data[1].itemStyle).toBeUndefined()
    const legend = funnelOption(tokens, { items: [], legend: 'bottom', format }) as Loose
    expect(legend.series[0].bottom).toBe(8)
  })

  it('draws scatter and bubbles', () => {
    const option = scatterOption(tokens, { series: [{ name: 'a', data: [[1, 2, 4]] }, { name: 'b', data: [[1, 1]], tone: 'negative' }], bubble: true, format, axisFormat: format }) as Loose
    expect(option.series[0].symbolSize([1, 2, 4])).toBe(40)
    expect(option.series[0].symbolSize([1, 2])).toBe(8)
    expect(option.series[1].itemStyle.color).toBe('#dd3333')
    expect(option.tooltip.formatter({ seriesName: 'a', value: [1, 2] })).toBe('a<br>v1 · v2')
    expect(option.xAxis.axisLabel.formatter(1)).toBe('v1')
    expect(option.yAxis.axisLabel.formatter(2)).toBe('v2')
    const dots = scatterOption(tokens, { series: [{ name: 'a', data: [[1, 2]] }], format, axisFormat: format }) as Loose
    expect(dots.series[0].symbolSize).toBe(8)
  })

  it('draws a treemap and a sunburst of nested items', () => {
    const items = [{ name: 'a', tone: 'positive' as const, children: [{ name: 'b', value: 2 }] }]
    const map = treemapOption(tokens, { items, format }) as Loose
    expect(map.series[0].type).toBe('treemap')
    expect(map.series[0].data[0].itemStyle.color).toBe('#00aa55')
    expect(map.series[0].data[0].children[0].children).toBeUndefined()
    const sun = treemapOption(tokens, { items, sunburst: true, format }) as Loose
    expect(sun.series[0].type).toBe('sunburst')
  })

  it('draws a sankey', () => {
    const option = sankeyOption(tokens, { nodes: [{ name: 'a' }, { name: 'b', tone: 'warning' }], links: [{ source: 'a', target: 'b', value: 1 }], format }) as Loose
    expect(option.series[0].data[0].itemStyle.color).toBe('#0088aa')
    expect(option.series[0].data[1].itemStyle.color).toBe('#ddaa00')
  })

  it('draws candles with and without the zoom', () => {
    const option = candlestickOption(tokens, { categories: ['a'], values: [[1, 2, 0, 3]], zoom: true, format, axisFormat: format }) as Loose
    expect(option.dataZoom).toHaveLength(2)
    expect(option.yAxis.axisLabel.formatter(3)).toBe('v3')
    expect(option.series[0].itemStyle.color0).toBe('#dd3333')
    expect((candlestickOption(tokens, { categories: [], values: [], format, axisFormat: format }) as Loose).dataZoom).toBeUndefined()
  })

  it('draws sparklines of each kind', () => {
    const area = sparklineOption(tokens, { data: [1, 2], kind: 'area', tone: 'positive', format }) as Loose
    expect(area.series[0].type).toBe('line')
    expect(area.series[0].areaStyle).toBeDefined()
    expect(area.xAxis.data).toEqual([1, 2])
    expect(area.yAxis.scale).toBe(true)
    const bar = sparklineOption(tokens, { data: [1], kind: 'bar', labels: ['Mon'], format }) as Loose
    expect(bar.series[0].type).toBe('bar')
    expect(bar.xAxis.data).toEqual(['Mon'])
    expect(bar.series[0].itemStyle.color).toBe('#0088aa')
    expect(bar.yAxis.scale).toBe(false)
    const line = sparklineOption(tokens, { data: [1], kind: 'line', format }) as Loose
    expect(line.series[0].areaStyle).toBeUndefined()
  })
})
