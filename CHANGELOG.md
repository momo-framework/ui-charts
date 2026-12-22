# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.7.0] - 2026-12-22

### Added

- Every chart but `Sparkline` can be read as a table: a button that appears on keyboard focus, `v-model:view` for a control of your own, the slot `table`. A value is a button that emits `select`, and the focus stays on it when the data change. `tableOf(option, format)` gives the same table in code.
- `renderer` of `Chart`, `ScatterChart` and `useChart`. `ScatterChart` draws more than 2,000 points on a canvas: 10,000 points take 18 ms instead of 140 ms. The canvas is a chunk of its own, 4.5 KB gzip, that other charts do not load.
- "Try again" on a chart that failed, `retry()` and `hidden` of `useChart`.

### Changed

- The Nuxt module needs `@momo-framework/nuxt` 0.12 and shares its base with the other packages of the kit. `@nuxt/kit` is no longer installed with the package, so an app on plain Vue gets no Nuxt.
- Works with `@momo-framework/ui` 0.21 and 0.22.
- `kind` can change on a drawn chart. The new kind is loaded first, the old picture stays until then.
- A chart without an option shows the empty state.
- The package no longer holds source maps, so the archive is 50 KB instead of 80 KB. The sources are in the repository under the tag of the release.

### Fixed

- The button of the legend with the rest of the series is named "More series: +2", so a voice command with the text on the screen reaches it.
- `styles: false` of the Nuxt module leaves out the CSS of the package, and `styles: true` keeps it with `unstyled: true` of the kit. The option used to do nothing.
- An option that turned into `undefined` left the old picture and legend on the screen.
- An option that breaks a later draw, or a function that throws, puts the chart into the failed state instead of an unhandled error; the next good option brings it back.
- A series hidden in the legend stays hidden after an update of the data or of the theme, and `aria-pressed` follows `dispatchAction` of the app.
- A chart follows the theme of the nearest `ThemeScope`. A change of the page title or of another scope no longer repaints charts.
- A kind is registered in ECharts once, not for every chart on the page.

## [0.6.0] - 2026-12-08

### Changed

- The legend is no longer drawn by ECharts on the canvas: charts with a legend show a list of kit buttons above or below the plot. A button hides and shows its series (`aria-pressed`), hover and focus mark it on the chart; names longer than 16rem are cut with the full name in `title`; past 8 entries the rest are checkboxes in a «+N» menu. The scrolling legend of ECharts and its page arrows are gone, so are the gaps the grid kept for it. New part `plot` around the canvas, scope `chart-legend` with `item`, `swatch`, `more`.
- `MBarChart horizontal` sets its own height from the categories: 1.75rem a row plus the axes and the legend, at least 16rem; past 16 rows the category axis scrolls with a thin slider and the wheel. A given `height` keeps the old behaviour.

## [0.5.1] - 2026-12-08

### Added

- `MLineChart baseline="data"` starts the value axis near the lowest value instead of zero, so a rate that moves by tenths around 360 is a line that moves, not a flat one at the top. Bars and the default keep the zero. Type `Baseline`.

### Changed

- Works with `@momo-framework/ui` 0.20: the peer range takes `^0.20.0` too.
- The logo in the READMEs is the mark of Momo again, `png/mark/momo-mark-480.png` from `momo-framework/design-assets`.

### Fixed

- Storybook opens the stories on the colours of the preset again: Primary and Surface start on `default` and switch the colours of the components. `noir` and `neutral` stay in the sidebar, the toolbar and the docs pages of Storybook.

## [0.5.0] - 2026-12-07

### Added

- The skill `momo-charts` gets a page per chart and per function with the props, events, slots and signatures read from the code. The note of each chart sits next to it in `src/components/<Name>.md`.

### Changed

- Storybook opens on neutral greys and a black primary colour, shows the drawn logo of Momo, and the Language switch translates Storybook itself into Russian.
- Works with `@momo-framework/ui` 0.19.

### Removed

- `momo-charts-skills`: `pnpm exec momo-ui-skills` of the kit installs the skill of the charts with every other skill of Momo.

## [0.4.6] - 2026-12-07

### Added

- Storybook with every component and its variants at https://momo-framework.github.io/ui-charts/, also shown in the Storybook of the kit. `pnpm test` runs each story in Chromium with an accessibility check.

### Changed

- Works with `@momo-framework/ui` 0.18.

### Fixed

- A `LineChart` with a series of `kind: 'bar'` threw in ECharts and drew nothing: it loaded the line part of ECharts only. It loads the bar part, which holds both, as soon as a series is a bar.

## [0.4.5] - 2026-12-06

### Changed

- Works with `@momo-framework/ui` 0.17 and draws from the tokens of `@momo-framework/themes` 0.4.
- `SECURITY.md`: how to report a vulnerability privately on GitHub.

## [0.4.4] - 2026-12-04

### Fixed

- The total of a donut stands in the middle of the ring: the ring moves up for a legend below and down for a legend above, and the total now follows it.

## [0.4.3] - 2026-12-04

### Fixed

- The skill told agents that `momo-nuxt` brings the charts; it now names the module of the package.

## [0.4.2] - 2026-12-04

### Fixed

- 0.4.1 never reached the registry: on a slow runner the first load of ECharts took longer than the test allowed and a theme change was checked after a fixed 5 ms. The engine tests wait up to 30 s, the theme tests until the change is painted.

## [0.4.1] - 2026-12-04

### Changed

- Works with `@momo-framework/ui` 0.16, the kit without the phone input.

## [0.4.0] - 2026-12-04

### Added

- `@momo-framework/charts/nuxt`: the Nuxt module of the package. It needs `@momo-framework/nuxt` and registers the charts with the prefix of the kit, the styles (none with an unstyled kit) and `useChart`. An app without charts no longer gets ECharts: `momo-nuxt` stops bringing it.

## [0.3.1] - 2026-11-26

### Fixed

- A chart reads theme colours written as `lab()`, `lch()`, `oklab()` or `rgb()`, as a production build minifies them. Every chart said "The chart did not load" in a built app and worked under `nuxt dev`. Needs `momo-themes` ^0.3.3.
- A chart that fails to load tells the console why, next to the message on the screen.

## [0.3.0] - 2026-11-18

### Added

- `description` on every chart: the finding in words, tied to the picture with `aria-describedby` for screen readers.
- The delta of `ChartCard` and `StatTrend` takes `pt` and follows `unstyled`.

### Changed

- On `@momo-framework/ui` 0.15.

### Fixed

- The texts of a chart follow a regional language (`hy-AM`, `ru-RU`) and fall back to English for any unknown code.

## [0.2.1] - 2026-11-17

### Fixed

- 0.2.0 never reached the registry: a GSAP tick of the empty state of the kit fired after the test environment was gone. Tests run with the motion of the kit off, and the ones that check the animation of a chart turn it on. Same charts as 0.2.0.

## [0.2.0] - 2026-11-17

### Changed

- On `@momo-framework/ui` 0.13.0. The kit leaves an `svg` with its own size alone, so the rule that stretched the SVG of ECharts back to the box is gone.
- Charts draw without animation when the kit has `motion: false` or the system asks for reduced motion.
- `@momo-framework/nuxt` brings the charts itself.

## [0.1.0] - 2026-11-17

### Added

- Charts on ECharts 6 with the SVG renderer, loaded once on the client when the first chart mounts: `MLineChart`, `MBarChart`, `MPieChart`, `MGaugeChart`, `MRadarChart`, `MHeatmapChart`, `MCalendarChart`, `MFunnelChart`, `MScatterChart`, `MTreemapChart`, `MSankeyChart`, `MCandlestickChart`, `MSparkline` and `MChart` for a raw option.
- `MChartCard`, a dashboard card with the value, the change against the last period and the chart, and `MStatTrend`, a KPI tile with a sparkline in the tone of the change.
- The look comes from the `--m-*` tokens of `@momo-framework/ui`: the series start with the primary and go on with hues of `@momo-framework/themes` far from it, lighter in the dark. A change of preset, primary, scheme or `MThemeScope` repaints through `setTheme` without a reload.
- Skeleton while loading, the empty state of the kit with an icon, a message when ECharts fails to load; texts in en, ru and hy.
- `useChart`, `readTokens` and `chartTheme` for charts of your own.
- A skill for AI agents: `pnpm exec momo-charts-skills`.
