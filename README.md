<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/mark/momo-mark-480.png" height="144px" alt="Momo">
  <h1>
    @momo-framework/charts
  </h1>
</div>

<div align="center">

  <a href="https://github.com/momo-framework/ui-charts/actions/workflows/ci.yml">
    <img src="https://github.com/momo-framework/ui-charts/actions/workflows/ci.yml/badge.svg" alt="CI/CD"/>
  </a>
  <img src="https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5"/>
  <img src="https://img.shields.io/badge/License-AGPL--3.0-lightgrey?style=flat-square" alt="License"/>

</div>

<div align="center">
  <b>Charts of [Momo UI](https://github.com/momo-framework/ui) on [ECharts](https://echarts.apache.org). They take colours, fonts and surfaces from the tokens of the kit, follow the preset, the primary and the dark scheme without a reload, speak the language of the kit and load ECharts only when the first chart mounts.</b>
</div>

<div align="center">
  🇬🇧 English · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

[Русский](README.ru.md) · [Հայերեն](README.hy.md)

## Install

```bash
pnpm add @momo-framework/charts
```

The package needs `@momo-framework/ui` 0.15 or later and Vue 3.5.

```ts
import MomoCharts from '@momo-framework/charts'
import '@momo-framework/charts/styles.css'

app.use(MomoCharts)
```

In Nuxt add the module of the package next to `@momo-framework/nuxt`; it registers the charts with the prefix of the kit, the styles and `useChart`:

```ts
export default defineNuxtConfig({
  modules: ['@momo-framework/nuxt', '@momo-framework/charts/nuxt'],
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

## Storybook

Every component with its variants is in the [Storybook](https://momo-framework.github.io/ui-charts/). The [Storybook of the kit](https://momo-framework.github.io/ui/) shows it in the sidebar too.

## Skill for AI agents

The package ships the skill `momo-charts` in `dist/skills/momo-charts`. The installer of the kit copies it into `.claude/skills` with the skill of the kit:

```bash
pnpm exec momo-ui-skills
```

The note of each chart sits next to it in `src/components/<Name>.md`, the build adds the API from the code. The rules are in [SKILLS-STYLE.md](https://gitlab.com/anidzen/design-assets/-/raw/main/SKILLS-STYLE.md).

## Development

```bash
pnpm install
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm test
pnpm storybook
```

`pnpm test` runs the unit tests and every story in Chromium with an accessibility check, and fails below 100% coverage.

## License

AGPL-3.0-or-later. ECharts is Apache-2.0.

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
