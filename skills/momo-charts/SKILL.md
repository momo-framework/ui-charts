---
name: momo-charts
description: Charts of Momo UI on ECharts, package @momo-framework/charts (MLineChart, MBarChart, MPieChart, MChartCard, MStatTrend and more). Use for any chart, graph, sparkline, dashboard tile or KPI card in a project where @momo-framework/charts is installed, before reaching for ECharts or another chart library directly.
---

# @momo-framework/charts

Vue charts drawn from the tokens of `@momo-framework/ui`: colours, fonts and surfaces of the preset, light and dark, the language of the kit. ECharts loads lazily on the client the first time a chart mounts, so a page without charts pays nothing.

## Rules

1. **A chart lives in `MChartCard`** on a dashboard: title, the value, the change against the last period, the chart, period switch in `#actions`. A KPI tile with a small trend is `MStatTrend`, not a card with a chart.
2. **Colours come from `tone`** (`primary`, `neutral`, `positive`, `negative`, `warning`, `info`) on a series or an item, or from the palette of the theme. Never a hex value.
3. **Every chart takes `label`**: what the chart shows, for screen readers. `description` adds the finding in words ("Calls rose from 40 to 65 this week"), tied to the picture with `aria-describedby`.
4. **Numbers go through `format`**: `Intl.NumberFormatOptions` (`{ style: 'currency', currency: 'AMD' }`) or a function. Axes shorten large numbers by themselves.
5. **No data is not an error**: pass empty arrays, the chart shows its empty state with an icon. `loading` keeps the skeleton while the request runs.
6. **A click on a point** emits `select` with the ECharts params (`name`, `dataIndex`, `seriesName`, `value`).
7. **Height** is a CSS length on `height`, `16rem` by default. Width follows the container.
8. **Anything the typed charts lack** goes to `MChart` with a raw ECharts option or a function of the tokens: `(tokens) => option`.

## Setup

```ts
import MomoCharts from '@momo-framework/charts'
import '@momo-framework/charts/styles.css'

app.use(MomoCharts)
```

In Nuxt add `@momo-framework/charts/nuxt` to `modules` next to `@momo-framework/nuxt`: it registers the charts with the prefix of the kit, the styles and `useChart`. `momo-nuxt` alone brings no charts.

## Components

| Component | Use it for | Data |
| --- | --- | --- |
| `MLineChart` | a value over time; `area`, `smooth`, `stacked`, `zoom` | `categories`, `series: { name, data, tone?, kind?, axis?: 'end' }[]` |
| `MBarChart` | comparing categories; `horizontal`, `stacked`, `zoom`. A series with `kind: 'line'` mixes in a line | same as `MLineChart` |
| `MPieChart` | parts of a whole, up to six; `donut`, `half`, `total` (true or text in the middle) | `items: { name, value, tone? }[]` |
| `MGaugeChart` | one value against a range: load, plan done | `value`, `min`, `max`, `caption`, `tone` |
| `MRadarChart` | a profile over several measures | `indicators: { name, max? }[]`, `series: { name, data }[]` |
| `MHeatmapChart` | a value by two categories: weekday × hour | `x`, `y`, `values: [xIndex, yIndex, value][]` |
| `MCalendarChart` | a value per day over a year or a range | `range: '2026'` or `[from, to]`, `values: [isoDate, value][]` |
| `MFunnelChart` | stages that narrow: leads to visits | `items` |
| `MScatterChart` | two measures per point; `bubble` with a third for size | `series: { name, data: [x, y, size?][] }[]` |
| `MTreemapChart` | nested shares; `sunburst` for rings | `items: { name, value?, tone?, children? }[]` |
| `MSankeyChart` | flows between stages | `nodes: { name, tone? }[]`, `links: { source, target, value }[]` |
| `MCandlestickChart` | open, close, low, high per period | `categories`, `values: [open, close, low, high][]` |
| `MSparkline` | a tiny trend inside a table cell or a tile; `kind`: `area`, `line`, `bar` | `data`, `labels?` |
| `MChart` | anything else, a raw ECharts option | `option` |
| `MChartCard` | a dashboard card: `title`, `value`, `delta` (percent), `invert`, `#actions`, `#footer`, the chart in the default slot | |
| `MStatTrend` | a KPI tile: `label`, `value`, `delta`, `trend` points, `hint`; the line takes the tone of the change | |

## Dashboard

```vue
<MGrid min="14rem" gap="md">
  <MCard v-for="stat in stats" :key="stat.key">
    <MStatTrend :label="stat.label" :value="stat.value" :delta="stat.delta" :trend="stat.days" />
  </MCard>
</MGrid>

<MChartCard :title="t('calls.title')" :value="total" :delta="change">
  <template #actions>
    <MSegmentedControl v-model="period" :options="periods" />
  </template>
  <MLineChart :label="t('calls.title')" :categories="days" :series="[{ name: t('calls.answered'), data: answered }, { name: t('calls.missed'), data: missed, tone: 'negative' }]" area :loading="pending" />
</MChartCard>
```

- `invert` on `delta` when growth is bad: missed calls, waiting time.
- One chart answers one question. Two unrelated measures are two cards, not two axes.
- A pie with more than six slices is a bar chart.

## Theme

Charts read `--m-*` tokens from their own element, so `MThemeScope` and a change of preset, primary or scheme repaint them without a reload. `useChart(host, tokens => option)` gives the same in a component of your own; `chartTheme(readTokens(el))` gives the ECharts theme object. With `motion: false` in the kit or reduced motion in the system, charts draw without animation.
