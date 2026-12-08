import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CONFIG, useConfig } from '@momo-framework/ui'
import { defineComponent, h, nextTick, ref } from 'vue'
import MomoCharts, { BarChart, CalendarChart, CandlestickChart, Chart, ChartCard, FunnelChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart, SankeyChart, ScatterChart, Sparkline, StatTrend, TreemapChart, components, useChart } from '../src/index.ts'
import { charts, engine } from './fake-engine.ts'
import { media, resizeCallbacks, schemeListeners } from './setup.ts'

const load = vi.hoisted(() => ({ next: undefined as undefined | (() => Promise<unknown>) }))

vi.mock('../src/engine.ts', () => ({
  loadEngine: () => (load.next ? load.next() : Promise.resolve(engine)),
}))

const useConfigOutside = () => {
  let config: ReturnType<typeof useConfig> | undefined
  mount(defineComponent(() => {
    config = useConfig()
    return () => null
  })).unmount()
  return config!
}

const moving = () => ({ provide: { [CONFIG as symbol]: { ...useConfigOutside(), motion: {} } } })

const wait = () => new Promise(resolve => setTimeout(resolve, 5))

beforeEach(() => {
  charts.length = 0
  load.next = undefined
})

describe('MChart', () => {
  it('lets the delta of a card and a tile drop the styles of the kit', () => {
    const card = mount(ChartCard, { props: { title: 'Calls', delta: 4, unstyled: true }, slots: { default: () => h('p') } })
    expect(card.find('[data-scope="chart-delta"]').classes()).not.toContain('m-chart-delta')
    const tile = mount(StatTrend, { props: { label: 'Calls', value: 1, delta: -2 } })
    expect(tile.find('[data-scope="chart-delta"]').classes()).toContain('m-chart-delta')
  })

  it('ties a written description to the picture for screen readers', () => {
    const wrapper = mount(Chart, { props: { option: {}, label: 'Calls', description: 'Calls rose from 10 to 40 this week' } })
    const canvas = wrapper.find('[role="img"]')
    const id = canvas.attributes('aria-describedby')!
    expect(wrapper.find(`#${id}`).text()).toBe('Calls rose from 10 to 40 this week')
    const bare = mount(Chart, { props: { option: {}, label: 'Calls' } })
    expect(bare.find('[role="img"]').attributes('aria-describedby')).toBeUndefined()
  })

  it('shows a skeleton, then draws the option with the theme of the kit', async () => {
    const wrapper = mount(Chart, { props: { option: { series: [] }, label: 'Calls' }, global: moving() })
    expect(wrapper.attributes('data-state')).toBe('loading')
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.find('.m-skeleton').exists()).toBe(true)
    await flushPromises()
    expect(wrapper.attributes('data-state')).toBe('ready')
    expect(wrapper.attributes('style')).toContain('block-size: 16rem')
    const chart = charts[0]!
    expect(chart.init).toEqual({ renderer: 'svg' })
    expect(chart.theme.backgroundColor).toBe('transparent')
    expect(chart.last).toEqual({ series: [] })
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toBe('Calls')
    expect((wrapper.vm as unknown as { chart: unknown }).chart).toBe(chart)
  })

  it('redraws when the option changes and resizes with its box', async () => {
    const wrapper = mount(Chart, { props: { option: { a: 1 }, label: 'x' }, global: moving() })
    await flushPromises()
    await wrapper.setProps({ option: { a: 2 } })
    expect(charts[0]!.last).toEqual({ a: 2 })
    resizeCallbacks.at(-1)!()
    expect(charts[0]!.resize).toHaveBeenCalled()
  })

  it('draws without animation when the kit has motion off or the system asks for less motion', async () => {
    mount(Chart, { props: { option: { a: 1 }, label: 'x' }, global: moving() })
    mount(Chart, { props: { option: { a: 1 }, label: 'x' } })
    await flushPromises()
    media.reduced = true
    mount(Chart, { props: { option: { a: 1 }, label: 'x' }, global: moving() })
    await flushPromises()
    expect(charts.map(chart => chart.last)).toEqual([{ a: 1 }, { a: 1, animation: false }, { a: 1, animation: false }])
  })

  it('skips a missing option', async () => {
    const wrapper = mount(Chart, { props: { option: { a: 1 }, label: 'x' }, global: moving() })
    await flushPromises()
    await wrapper.setProps({ option: () => undefined as unknown as Record<string, unknown> })
    expect(charts[0]!.options).toEqual([{ a: 1 }])
  })

  it('starts nothing when the host never rendered', async () => {
    const Hidden = defineComponent(() => {
      useChart(ref<HTMLElement>(), () => ({}))
      return () => h('span')
    })
    mount(Hidden)
    await flushPromises()
    expect(charts).toHaveLength(0)
  })

  it('follows a change of the theme and of the system scheme once per frame', async () => {
    const wrapper = mount(Chart, { props: { option: {}, label: 'x' } })
    await flushPromises()
    document.documentElement.setAttribute('data-theme', 'dark')
    await vi.waitFor(() => expect(charts[0]!.themes).toHaveLength(1))
    schemeListeners.at(-1)!()
    await vi.waitFor(() => expect(charts[0]!.themes).toHaveLength(2))
    wrapper.unmount()
    expect(charts[0]!.disposed).toBe(true)
    expect(schemeListeners).toHaveLength(0)
  })

  it('keeps one observer of the theme for many charts', async () => {
    const first = mount(Chart, { props: { option: {}, label: 'a' } })
    const second = mount(Chart, { props: { option: {}, label: 'b' } })
    await flushPromises()
    first.unmount()
    document.documentElement.setAttribute('data-theme', 'light')
    await vi.waitFor(() => expect(charts[1]!.themes).toHaveLength(1))
    second.unmount()
  })

  it('does not paint a theme after the chart is gone', async () => {
    const wrapper = mount(Chart, { props: { option: {}, label: 'x' } })
    await flushPromises()
    schemeListeners.at(-1)!()
    wrapper.unmount()
    await wait()
    expect(charts[0]!.themes).toHaveLength(0)
  })

  it('emits select on a click of the engine', async () => {
    const wrapper = mount(Chart, { props: { option: {}, label: 'x' } })
    await flushPromises()
    charts[0]!.handlers.click!({ name: 'Mon' })
    expect(wrapper.emitted('select')).toEqual([[{ name: 'Mon' }]])
  })

  it('shows the empty state with an icon, or a slot of its own', async () => {
    const wrapper = mount(Chart, { props: { option: {}, label: 'x', empty: true } })
    await flushPromises()
    expect(wrapper.attributes('data-state')).toBe('empty')
    expect(wrapper.text()).toContain('No data for this period')
    expect(wrapper.find('.m-empty svg').exists()).toBe(true)
    await wrapper.setProps({ emptyText: 'Nothing yet' })
    expect(wrapper.text()).toContain('Nothing yet')
    const custom = mount(Chart, { props: { option: {}, label: 'x', empty: true }, slots: { empty: () => h('p', 'Own') } })
    await flushPromises()
    expect(custom.text()).toBe('Own')
  })

  it('draws a chart of your own through useChart without events', async () => {
    const Own = defineComponent(() => {
      const host = ref<HTMLElement>()
      useChart(host, tokens => ({ color: tokens.palette }))
      return () => h('div', { ref: host })
    })
    mount(Own)
    await flushPromises()
    expect(charts[0]!.handlers.click).toBeUndefined()
    expect(charts[0]!.last.color).toBeDefined()
  })

  it('waits for the engine before drawing a changed option', async () => {
    let resolve!: (value: unknown) => void
    load.next = () => new Promise((done) => {
      resolve = done
    })
    const wrapper = mount(Chart, { props: { option: { a: 1 }, label: 'x' }, global: moving() })
    await nextTick()
    await wrapper.setProps({ option: { a: 2 } })
    resolve(engine)
    await flushPromises()
    expect(charts[0]!.options).toEqual([{ a: 2 }])
  })

  it('keeps the skeleton while loading is set', async () => {
    const wrapper = mount(Chart, { props: { option: {}, label: 'x', loading: true } })
    await flushPromises()
    expect(wrapper.attributes('data-state')).toBe('loading')
  })

  it('says so when the engine fails to load and tells the console why', async () => {
    const error = new Error('offline')
    const logged = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    load.next = () => Promise.reject(error)
    const wrapper = mount(Chart, { props: { option: {}, label: 'x' } })
    await flushPromises()
    expect(wrapper.attributes('data-state')).toBe('failed')
    expect(wrapper.text()).toContain('The chart did not load')
    expect(logged).toHaveBeenCalledWith('[momo-charts] the chart did not load:', error)
    logged.mockRestore()
  })

  it('does not start a chart unmounted before the engine came', async () => {
    let resolve!: (value: unknown) => void
    load.next = () => new Promise((done) => {
      resolve = done
    })
    const wrapper = mount(Chart, { props: { option: {}, label: 'x' } })
    wrapper.unmount()
    resolve(engine)
    await flushPromises()
    expect(charts).toHaveLength(0)
  })

  it('speaks the language of the kit and falls back to English', async () => {
    let locale!: { value: string }
    const Probe = defineComponent(() => {
      locale = useConfig().i18n.locale
      return () => h(Chart, { option: {}, label: 'x', empty: true })
    })
    const wrapper = mount(Probe)
    locale.value = 'ru'
    await flushPromises()
    expect(wrapper.text()).toContain('Нет данных')
    locale.value = 'hy-AM'
    await nextTick()
    expect(wrapper.text()).toContain('տվյալներ չկան')
    locale.value = 'fr'
    await nextTick()
    expect(wrapper.text()).toContain('No data')
    locale.value = 'constructor'
    await nextTick()
    expect(wrapper.text()).toContain('No data')
    locale.value = 'en'
  })
})

describe('typed charts', () => {
  const series = [{ name: 'Calls', data: [1, null] }]

  it.each([
    ['line', LineChart, { categories: ['a', 'b'], series, area: true }],
    ['bar', BarChart, { categories: ['a', 'b'], series, horizontal: true }],
    ['pie', PieChart, { items: [{ name: 'a', value: 2 }], total: true }],
    ['gauge', GaugeChart, { value: 40 }],
    ['radar', RadarChart, { indicators: [{ name: 'a' }], series: [{ name: 'x', data: [1] }] }],
    ['heatmap', HeatmapChart, { x: ['a'], y: ['b'], values: [[0, 0, 1]] }],
    ['calendar', CalendarChart, { range: '2026', values: [['2026-01-01', 1]] }],
    ['funnel', FunnelChart, { items: [{ name: 'a', value: 1 }] }],
    ['scatter', ScatterChart, { series: [{ name: 'a', data: [[1, 2]] }] }],
    ['treemap', TreemapChart, { items: [{ name: 'a', value: 1 }] }],
    ['sankey', SankeyChart, { nodes: [{ name: 'a' }, { name: 'b' }], links: [{ source: 'a', target: 'b', value: 1 }] }],
    ['candlestick', CandlestickChart, { categories: ['a'], values: [[1, 2, 0, 3]] }],
    ['sparkline', Sparkline, { data: [1, 2] }],
  ] as const)('%s draws its data and forwards a click', async (_, component, props) => {
    const wrapper = mount(component as never, { props: { label: 'Chart', ...props } as never })
    await flushPromises()
    expect(wrapper.attributes('data-state')).toBe('ready')
    expect(charts[0]!.last.series).toBeDefined()
    charts[0]!.handlers.click!({ dataIndex: 0 })
    if (component !== GaugeChart && component !== Sparkline) {
      expect(wrapper.emitted('select')).toHaveLength(1)
    }
  })

  it.each([
    ['line', LineChart, { categories: [], series: [{ name: 'a', data: [null] }] }],
    ['bar', BarChart, { categories: [], series: [] }],
    ['pie', PieChart, { items: [{ name: 'a', value: 0 }] }],
    ['radar', RadarChart, { indicators: [], series: [] }],
    ['heatmap', HeatmapChart, { x: [], y: [], values: [] }],
    ['calendar', CalendarChart, { range: '2026', values: [] }],
    ['funnel', FunnelChart, { items: [{ name: 'a', value: 0 }] }],
    ['scatter', ScatterChart, { series: [{ name: 'a', data: [] }] }],
    ['treemap', TreemapChart, { items: [] }],
    ['sankey', SankeyChart, { nodes: [], links: [] }],
    ['candlestick', CandlestickChart, { categories: [], values: [] }],
  ] as const)('%s shows the empty state without data', async (_, component, props) => {
    const wrapper = mount(component as never, { props: { label: 'Chart', ...props } as never })
    await flushPromises()
    expect(wrapper.attributes('data-state')).toBe('empty')
  })

  it('loads the bar engine for a line chart with a bar series, the line engine otherwise', () => {
    const mixed = mount(LineChart, { props: { label: 'x', categories: ['a'], series: [{ name: 'a', data: [1], kind: 'bar' }, { name: 'b', data: [2] }] } })
    const plain = mount(LineChart, { props: { label: 'x', categories: ['a'], series: [{ name: 'b', data: [2] }] } })
    expect(mixed.findComponent(Chart).props('kind')).toBe('bar')
    expect(plain.findComponent(Chart).props('kind')).toBe('line')
  })

  it('starts the value axis at the data of a line chart that asks for it', async () => {
    mount(LineChart, { props: { label: 'x', categories: ['a', 'b'], series: [{ name: 'USD', data: [359.6, 360] }], baseline: 'data' } })
    await flushPromises()
    expect((charts.at(-1)!.last.yAxis as { scale: boolean }[])[0]!.scale).toBe(true)
  })

  it('draws sparkline bars on the bar engine', async () => {
    mount(Sparkline, { props: { label: 'x', data: [1, 2], kind: 'bar' } })
    await flushPromises()
    expect((charts[0]!.last.series as { type: string }[])[0]!.type).toBe('bar')
  })

  it('puts a total of its own or none in the middle of a pie', async () => {
    const own = mount(PieChart, { props: { label: 'x', items: [{ name: 'a', value: 2 }], total: '2 of 5' } })
    await flushPromises()
    expect((charts[0]!.last.title as { text: string }).text).toBe('2 of 5')
    own.unmount()
    mount(PieChart, { props: { label: 'x', items: [{ name: 'a', value: 2 }] } })
    await flushPromises()
    expect(charts[1]!.last.title).toBeUndefined()
  })

  it('formats the axis like the values when a format is given', async () => {
    mount(LineChart, { props: { label: 'x', categories: ['a'], series, format: { style: 'percent' } } })
    await flushPromises()
    const axis = (charts[0]!.last.yAxis as { axisLabel: { formatter: (value: number) => string } }[])[0]!
    expect(axis.axisLabel.formatter(0.5)).toBe('50%')
  })
})

describe('cards', () => {
  it('shows the value, the change against the last period and the chart', async () => {
    const wrapper = mount(ChartCard, {
      props: { title: 'Calls', value: 1234, delta: 12 },
      slots: { default: () => h('div', { class: 'body' }), actions: () => h('button', 'Week'), footer: () => h('small', 'Updated') },
    })
    expect(wrapper.find('[data-part="value"]').text()).toBe('1,234')
    expect(wrapper.find('.m-chart-delta').attributes('data-tone')).toBe('positive')
    expect(wrapper.text()).toContain('+12%')
    expect(wrapper.text()).toContain('vs previous period')
    expect(wrapper.find('.body').exists()).toBe(true)
    expect(wrapper.text()).toContain('Week')
    expect(wrapper.text()).toContain('Updated')
  })

  it('takes a value as text and goes without a summary', () => {
    const text = mount(ChartCard, { props: { title: 'Calls', value: '—', delta: -3, invert: true, deltaLabel: '3 fewer' }, slots: { default: () => 'x' } })
    expect(text.find('[data-part="value"]').text()).toBe('—')
    expect(text.find('.m-chart-delta').attributes('data-tone')).toBe('positive')
    expect(text.text()).toContain('3 fewer')
    const bare = mount(ChartCard, { props: { title: 'Calls' }, slots: { default: () => 'x' } })
    expect(bare.find('[data-part="summary"]').exists()).toBe(false)
    const deltaOnly = mount(ChartCard, { props: { title: 'Calls', delta: 0 }, slots: { default: () => 'x' } })
    expect(deltaOnly.find('[data-part="value"]').exists()).toBe(false)
    expect(deltaOnly.find('.m-chart-delta svg').exists()).toBe(false)
  })

  it('draws a stat with its trend in the tone of the change', async () => {
    const wrapper = mount(StatTrend, { props: { label: 'Missed', value: 42, delta: 8, invert: true, trend: [1, 3, 2], hint: 'Today' } })
    await flushPromises()
    expect(wrapper.find('[data-part="value"]').text()).toBe('42')
    expect(wrapper.find('.m-chart-delta').attributes('data-tone')).toBe('negative')
    expect(wrapper.text()).toContain('Today')
    expect(JSON.stringify(charts[0]!.last)).toContain('#64748b')
  })

  it('uses the primary for a flat trend, a tone of its own, and no chart without points', async () => {
    mount(StatTrend, { props: { label: 'Calls', value: '12', trend: [1, 1] } })
    mount(StatTrend, { props: { label: 'Calls', value: 1, trend: [1], tone: 'info', delta: 0 } })
    const none = mount(StatTrend, { props: { label: 'Calls', value: 1 } })
    await flushPromises()
    expect(charts).toHaveLength(2)
    expect(none.find('.m-chart').exists()).toBe(false)
  })
})

describe('plugin', () => {
  it('registers every component with the prefix of the kit or its own', () => {
    const names: string[] = []
    const app = { component: (name: string) => names.push(name) }
    MomoCharts.install!(app as never)
    expect(names).toContain('MLineChart')
    expect(names).toHaveLength(Object.keys(components).length)
    names.length = 0
    MomoCharts.install!(app as never, { prefix: 'X' })
    expect(names).toContain('XChartCard')
  })
})

describe('MChart legend', () => {
  const series = Array.from({ length: 10 }, (_, index) => ({ name: `s${index}`, data: [index] }))

  it('puts the legend in the kit as buttons that hide and mark a series', async () => {
    const wrapper = mount(BarChart, { props: { label: 'Runs', categories: ['a'], series: series.slice(0, 2) }, attachTo: document.body })
    await flushPromises()
    const chart = charts[0]!
    const root = wrapper.find('[data-scope="chart"][data-part="root"]')
    expect(root.attributes('data-legend')).toBe('bottom')
    const items = wrapper.findAll('[data-scope="chart-legend"][data-part="item"] button')
    expect(items).toHaveLength(2)
    expect(items[0]!.attributes('aria-pressed')).toBe('true')
    await items[0]!.trigger('click')
    expect(chart.dispatchAction).toHaveBeenCalledWith({ type: 'legendToggleSelect', name: 's0' })
    expect(items[0]!.attributes('aria-pressed')).toBe('false')
    expect(wrapper.find('[data-part="item"][data-hidden]').exists()).toBe(true)
    await items[0]!.trigger('click')
    expect(items[0]!.attributes('aria-pressed')).toBe('true')
    await items[1]!.trigger('pointerenter')
    expect(chart.dispatchAction).toHaveBeenCalledWith({ type: 'highlight', seriesName: 's1' })
    await items[1]!.trigger('pointerleave')
    expect(chart.dispatchAction).toHaveBeenCalledWith({ type: 'downplay', seriesName: 's1' })
    await items[1]!.trigger('focus')
    await items[1]!.trigger('blur')
    expect(chart.dispatchAction).toHaveBeenCalledTimes(6)
    wrapper.unmount()
  })

  it('keeps the tail of a long legend in a menu and marks items of a pie by name', async () => {
    const wrapper = mount(PieChart, { props: { label: 'Runs', items: series.map(item => ({ name: item.name, value: 1 })), legend: 'top' }, attachTo: document.body })
    await flushPromises()
    const chart = charts[0]!
    expect(wrapper.findAll('[data-scope="chart-legend"][data-part="item"]')).toHaveLength(8)
    const more = wrapper.find('[data-scope="chart-legend"][data-part="more"] button')
    expect(more.text()).toBe('+2')
    await wrapper.findAll('[data-scope="chart-legend"][data-part="item"] button')[0]!.trigger('pointerenter')
    expect(chart.dispatchAction).toHaveBeenCalledWith({ type: 'highlight', name: 's0' })
    await more.trigger('click')
    await nextTick()
    const options = document.body.querySelectorAll('[role="menuitemcheckbox"]')
    expect(options).toHaveLength(2)
    ;(options[0] as HTMLElement).click()
    await nextTick()
    expect(chart.dispatchAction).toHaveBeenCalledWith({ type: 'legendToggleSelect', name: 's8' })
    await wrapper.setProps({ items: series.slice(0, 3).map(item => ({ name: item.name, value: 1 })) })
    expect(wrapper.find('[data-scope="chart-legend"][data-part="more"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('grows side bars with their rows up to a limit and keeps a given height', async () => {
    const rows = (count: number) => Array.from({ length: count }, (_, index) => `job ${index}`)
    const one = mount(BarChart, { props: { label: 'x', categories: rows(3), series: series.slice(0, 1), horizontal: true } })
    expect(one.attributes('style')).toContain('block-size: 16rem')
    const twelve = mount(BarChart, { props: { label: 'x', categories: rows(12), series: series.slice(0, 2), horizontal: true } })
    expect(twelve.attributes('style')).toContain('block-size: 26.5rem')
    const forty = mount(BarChart, { props: { label: 'x', categories: rows(40), series: series.slice(0, 1), horizontal: true, legend: 'none' } })
    expect(forty.attributes('style')).toContain('block-size: 31rem')
    const given = mount(BarChart, { props: { label: 'x', categories: rows(40), series: series.slice(0, 1), horizontal: true, height: '10rem' } })
    expect(given.attributes('style')).toContain('block-size: 10rem')
    const upright = mount(BarChart, { props: { label: 'x', categories: rows(40), series: series.slice(0, 1) } })
    expect(upright.attributes('style')).toContain('block-size: 16rem')
    await flushPromises()
    expect(charts[2]!.last.dataZoom as unknown[]).toHaveLength(2)
    expect(charts[3]!.last.dataZoom).toBeUndefined()
  })
})
