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
  <b>Графики [Momo UI](https://github.com/momo-framework/ui) на [ECharts](https://echarts.apache.org). Цвета, шрифты и поверхности берутся из токенов kit; смена пресета, основного цвета и тёмной схемы применяется без перезагрузки. Язык тот же, что у kit, а ECharts грузится только когда монтируется первый график.</b>
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · 🇷🇺 Русский · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## Установка

```bash
pnpm add @momo-framework/charts
```

Нужны `@momo-framework/ui` 0.15 или новее и Vue 3.5.

```ts
import MomoCharts from '@momo-framework/charts'
import '@momo-framework/charts/styles.css'

app.use(MomoCharts)
```

В Nuxt добавьте модуль пакета рядом с `@momo-framework/nuxt`: он регистрирует графики с префиксом кита, стили и `useChart`:

```ts
export default defineNuxtConfig({
  modules: ['@momo-framework/nuxt', '@momo-framework/charts/nuxt'],
})
```

## Компоненты

`MLineChart`, `MBarChart`, `MPieChart`, `MGaugeChart`, `MRadarChart`, `MHeatmapChart`, `MCalendarChart`, `MFunnelChart`, `MScatterChart`, `MTreemapChart`, `MSankeyChart`, `MCandlestickChart`, `MSparkline`, `MChart` для сырой опции ECharts, `MChartCard` для карточки дашборда и `MStatTrend` для плитки с показателем и трендом.

Каждый график принимает `label` для скринридеров, `height` (по умолчанию `16rem`), `loading` и `format`, а по клику отдаёт событие `select`. Без данных показывается пустое состояние kit.

## Storybook

Каждый компонент со всеми вариантами есть в [Storybook](https://momo-framework.github.io/ui-charts/). [Storybook кита](https://momo-framework.github.io/ui/) тоже показывает его в боковой панели.

## Скилл для ИИ-агентов

Пакет поставляет скилл `momo-charts` в `dist/skills/momo-charts`. Установщик кита копирует его в `.claude/skills` вместе со скиллом кита:

```bash
pnpm exec momo-ui-skills
```

Заметка каждого графика лежит рядом с ним в `src/components/<Name>.md`, сборка добавляет API из кода. Правила в [SKILLS-STYLE.md](https://gitlab.com/anidzen/design-assets/-/raw/main/SKILLS-STYLE.md).

## Разработка

```bash
pnpm install
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm test
pnpm storybook
```

`pnpm test` запускает unit-тесты и каждую историю в Chromium с проверкой доступности и падает, если покрытие ниже 100%.

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
