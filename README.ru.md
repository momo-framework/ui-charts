# @anidzen/momo-charts

Графики [Momo UI](https://github.com/momo-framework/ui) на [ECharts](https://echarts.apache.org). Цвета, шрифты и поверхности берутся из токенов kit; смена пресета, основного цвета и тёмной схемы применяется без перезагрузки. Язык тот же, что у kit, а ECharts грузится только когда монтируется первый график.

## Установка

```bash
pnpm add @anidzen/momo-charts
```

Нужны `@anidzen/momo-ui` 0.15 или новее и Vue 3.5.

```ts
import MomoCharts from '@anidzen/momo-charts'
import '@anidzen/momo-charts/styles.css'

app.use(MomoCharts)
```

В Nuxt добавьте модуль пакета рядом с `@anidzen/momo-nuxt`: он регистрирует графики с префиксом кита, стили и `useChart`:

```ts
export default defineNuxtConfig({
  modules: ['@anidzen/momo-nuxt', '@anidzen/momo-charts/nuxt'],
})
```

## Компоненты

`MLineChart`, `MBarChart`, `MPieChart`, `MGaugeChart`, `MRadarChart`, `MHeatmapChart`, `MCalendarChart`, `MFunnelChart`, `MScatterChart`, `MTreemapChart`, `MSankeyChart`, `MCandlestickChart`, `MSparkline`, `MChart` для сырой опции ECharts, `MChartCard` для карточки дашборда и `MStatTrend` для плитки с показателем и трендом.

Каждый график принимает `label` для скринридеров, `height` (по умолчанию `16rem`), `loading` и `format`, а по клику отдаёт событие `select`. Без данных показывается пустое состояние kit.

## Для ИИ-агентов

`pnpm exec momo-charts-skills` кладёт скилл в `.claude/skills/momo-charts`.
