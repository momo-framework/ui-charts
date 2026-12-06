import type { ChartTokens } from './tokens.ts'

export function chartTheme(tokens: ChartTokens): Record<string, unknown> {
  const label = { color: tokens.muted, fontFamily: tokens.font, fontSize: tokens.fontSize }
  const axis = {
    axisLine: { show: true, lineStyle: { color: tokens.border } },
    axisTick: { show: false },
    axisLabel: { ...label, hideOverlap: true },
    splitLine: { show: true, lineStyle: { color: tokens.grid } },
    splitArea: { show: false },
    nameTextStyle: label,
  }
  const valueAxis = { ...axis, axisLine: { show: false, lineStyle: { color: tokens.border } } }
  return {
    color: tokens.palette,
    backgroundColor: 'transparent',
    textStyle: { fontFamily: tokens.font, color: tokens.text, fontSize: tokens.fontSize },
    title: { textStyle: { color: tokens.text, fontFamily: tokens.font }, subtextStyle: label },
    legend: { textStyle: label, pageTextStyle: label, pageIconColor: tokens.muted, pageIconInactiveColor: tokens.border, icon: 'roundRect', itemWidth: 10, itemHeight: 10, itemGap: 16 },
    tooltip: {
      backgroundColor: tokens.surface,
      borderColor: tokens.border,
      borderWidth: 1,
      padding: [8, 10],
      textStyle: { color: tokens.text, fontFamily: tokens.font, fontSize: tokens.fontSize },
      extraCssText: 'box-shadow: var(--m-shadow-overlay); border-radius: var(--m-radius-control);',
      axisPointer: {
        lineStyle: { color: tokens.border },
        crossStyle: { color: tokens.border },
        shadowStyle: { color: tokens.dark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)' },
      },
    },
    categoryAxis: axis,
    valueAxis,
    logAxis: valueAxis,
    timeAxis: axis,
    radar: { axisName: label, axisLine: { lineStyle: { color: tokens.grid } }, splitLine: { lineStyle: { color: tokens.grid } }, splitArea: { show: false } },
    line: { symbol: 'circle', symbolSize: 6, showSymbol: false, lineStyle: { width: 2 } },
    bar: { itemStyle: { borderRadius: [3, 3, 0, 0] } },
    pie: { itemStyle: { borderColor: tokens.surface, borderWidth: 2 } },
    gauge: { axisLine: { lineStyle: { color: [[1, tokens.sunken]] } }, title: label, detail: { color: tokens.text, fontFamily: tokens.font } },
    visualMap: { textStyle: label, inRange: { color: [tokens.sunken, tokens.tones.primary] } },
    dataZoom: { textStyle: label, borderColor: tokens.border, fillerColor: tokens.dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)', handleStyle: { color: tokens.surface, borderColor: tokens.border } },
    markLine: { lineStyle: { color: tokens.subtle }, label },
    candlestick: { itemStyle: { color: tokens.tones.positive, color0: tokens.tones.negative, borderColor: tokens.tones.positive, borderColor0: tokens.tones.negative } },
    graph: { lineStyle: { color: tokens.border } },
    sankey: { lineStyle: { color: 'gradient', opacity: 0.35 }, label },
    treemap: { breadcrumb: { itemStyle: { color: tokens.sunken, textStyle: label } }, itemStyle: { borderColor: tokens.surface, gapWidth: 2 } },
  }
}
