export type Trend = 'up' | 'down' | 'flat'

export function trendOf(delta: number | undefined): Trend {
  if (!delta) {
    return 'flat'
  }
  return delta > 0 ? 'up' : 'down'
}

export function toneOfTrend(trend: Trend, invert: boolean): 'positive' | 'negative' | 'neutral' {
  if (trend === 'flat') {
    return 'neutral'
  }
  return (trend === 'up') !== invert ? 'positive' : 'negative'
}

export function deltaText(delta: number, locale: string): string {
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' })
  return percent.format(delta / 100)
}
