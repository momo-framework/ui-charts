import { describe, expect, it } from 'vitest'
import { compactFormatter, formatterFor } from '../src/format.ts'
import { deltaText, toneOfTrend, trendOf } from '../src/trend.ts'

describe('formats', () => {
  it('formats numbers in the language and passes other values as text', () => {
    const money = formatterFor('en', { style: 'currency', currency: 'AMD', maximumFractionDigits: 0 })
    expect(money(1500)).toContain('1,500')
    expect(money('—')).toBe('—')
    expect(money(null)).toBe('')
  })

  it('takes a function of its own', () => {
    const minutes = formatterFor('en', value => `${value} min`)
    expect(minutes(5)).toBe('5 min')
    expect(minutes('x')).toBe('x')
    expect(minutes(undefined)).toBe('')
  })

  it('shortens large numbers on an axis and keeps the currency', () => {
    expect(compactFormatter('en')(12_500)).toBe('12.5K')
    expect(compactFormatter('en', { style: 'currency', currency: 'USD' })(300_000)).toBe('$300K')
    expect(compactFormatter('en', value => `${value} min`)(5)).toBe('5 min')
  })
})

describe('trend', () => {
  it('reads the direction and its tone', () => {
    expect(trendOf(undefined)).toBe('flat')
    expect(trendOf(0)).toBe('flat')
    expect(trendOf(3)).toBe('up')
    expect(trendOf(-3)).toBe('down')
    expect(toneOfTrend('flat', false)).toBe('neutral')
    expect(toneOfTrend('up', false)).toBe('positive')
    expect(toneOfTrend('up', true)).toBe('negative')
    expect(toneOfTrend('down', true)).toBe('positive')
  })

  it('writes the change with its sign', () => {
    expect(deltaText(12.5, 'en')).toBe('+12.5%')
    expect(deltaText(-4, 'en')).toBe('-4%')
    expect(deltaText(0, 'en')).toBe('0%')
  })
})
