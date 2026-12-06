# @anidzen/momo-charts

Charts of [Momo UI](https://github.com/momo-framework/ui) on [ECharts](https://echarts.apache.org). They take colours, fonts and surfaces from the tokens of the kit, follow the preset, the primary and the dark scheme without a reload, speak the language of the kit and load ECharts only when the first chart mounts.

[Русский](README.ru.md) · [Հայերեն](README.hy.md)

## Install

```bash
pnpm add @anidzen/momo-charts
```

The package needs `@anidzen/momo-ui` 0.15 or later and Vue 3.5.

```ts
import MomoCharts from '@anidzen/momo-charts'
import '@anidzen/momo-charts/styles.css'

app.use(MomoCharts)
```

In Nuxt add the module of the package next to `@anidzen/momo-nuxt`; it registers the charts with the prefix of the kit, the styles and `useChart`:

```ts
export default defineNuxtConfig({
  modules: ['@anidzen/momo-nuxt', '@anidzen/momo-charts/nuxt'],
})
```

## Components

| Component | For |
| --- | --- |
| `MLineChart` | values over time, areas, stacks, two axes, zoom |
| `MBarChart` | columns, bars on their side, stacks, mixed with lines |
| `MPieChart` | pie, donut, half ring with the total in the middle |
| `MGaugeChart` | one value against a range |
| `MRadarChart` | a profile over several measures |
| `MHeatmapChart` | a value by two categories |
| `MCalendarChart` | a value per day |
| `MFunnelChart` | stages that narrow |
| `MScatterChart` | points and bubbles |
| `MTreemapChart` | nested shares, as rectangles or a sunburst |
| `MSankeyChart` | flows between stages |
| `MCandlestickChart` | open, close, low, high |
| `MSparkline` | a tiny trend in a cell or a tile |
| `MChart` | a raw ECharts option |
| `MChartCard` | a dashboard card with the value, the change and a chart |
| `MStatTrend` | a KPI tile with a sparkline |

```vue
<MChartCard title="Calls" :value="1240" :delta="8.5">
  <MLineChart label="Calls by day" :categories="days" :series="[{ name: 'Answered', data: answered }, { name: 'Missed', data: missed, tone: 'negative' }]" area />
</MChartCard>
```

Every chart takes `label` for screen readers, `height` (`16rem` by default), `loading`, `format` (`Intl.NumberFormatOptions` or a function) and emits `select` on a click. Empty data shows the empty state of the kit.

## For AI agents

`pnpm exec momo-charts-skills` puts the skill into `.claude/skills/momo-charts` of the project.

## License

AGPL-3.0-or-later. ECharts is Apache-2.0.
