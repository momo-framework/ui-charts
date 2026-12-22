import type { App, Plugin } from 'vue'
import BarChart from './components/BarChart.vue'
import CalendarChart from './components/CalendarChart.vue'
import CandlestickChart from './components/CandlestickChart.vue'
import Chart from './components/Chart.vue'
import ChartCard from './components/ChartCard.vue'
import FunnelChart from './components/FunnelChart.vue'
import GaugeChart from './components/GaugeChart.vue'
import HeatmapChart from './components/HeatmapChart.vue'
import LineChart from './components/LineChart.vue'
import PieChart from './components/PieChart.vue'
import RadarChart from './components/RadarChart.vue'
import SankeyChart from './components/SankeyChart.vue'
import ScatterChart from './components/ScatterChart.vue'
import Sparkline from './components/Sparkline.vue'
import StatTrend from './components/StatTrend.vue'
import TreemapChart from './components/TreemapChart.vue'

declare module '@momo-framework/ui' {
  interface PartNames {
    'chart': 'root' | 'plot' | 'canvas' | 'overlay' | 'toggle' | 'table'
    'chart-card': 'root' | 'summary' | 'value' | 'delta' | 'chart'
    'chart-delta': 'root'
    'chart-legend': 'root' | 'item' | 'swatch' | 'more'
    'chart-table': 'root' | 'grid' | 'cell' | 'rest'
    'stat-trend': 'root' | 'header' | 'label' | 'value' | 'hint' | 'trend'
  }
}

export const components = {
  BarChart,
  CalendarChart,
  CandlestickChart,
  Chart,
  ChartCard,
  FunnelChart,
  GaugeChart,
  HeatmapChart,
  LineChart,
  PieChart,
  RadarChart,
  SankeyChart,
  ScatterChart,
  Sparkline,
  StatTrend,
  TreemapChart,
}

export type ChartComponentName = keyof typeof components

export interface MomoChartsOptions {
  prefix?: string
}

export const MomoCharts: Plugin<[MomoChartsOptions?]> = {
  install(app: App, options: MomoChartsOptions = {}) {
    const prefix = options.prefix ?? 'M'
    for (const [name, component] of Object.entries(components)) {
      app.component(`${prefix}${name}`, component)
    }
  },
}

export default MomoCharts

export { BarChart, CalendarChart, CandlestickChart, Chart, ChartCard, FunnelChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart, SankeyChart, ScatterChart, Sparkline, StatTrend, TreemapChart }
export { chartTheme } from './theme.ts'
export { readTokens } from './tokens.ts'
export type { ChartTokens, Tone } from './tokens.ts'
export { seriesPalette, toEngineColor } from './colors.ts'
export { loadEngine } from './engine.ts'
export type { ChartInstance, ChartKind, ChartRenderer } from './engine.ts'
export { useChart } from './use-chart.ts'
export type { ChartOption, ChartSetup, OptionOf, UseChart } from './use-chart.ts'
export { tableOf } from './table.ts'
export type { ChartCell, ChartRow, ChartTable } from './table.ts'
export type { ValueFormat } from './format.ts'
export type { Baseline, ChartItem, ChartSeries, LegendPlacement, TreeNode } from './options.ts'
