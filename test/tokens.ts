import type { ChartTokens } from '../src/tokens.ts'

export function sampleTokens(dark = false): ChartTokens {
  return {
    dark,
    font: 'Inter',
    fontSize: 12,
    text: '#111111',
    muted: '#555555',
    subtle: '#777777',
    border: '#dddddd',
    grid: '#eeeeee',
    surface: '#ffffff',
    sunken: '#f5f5f5',
    tones: { primary: '#0088aa', neutral: '#666666', positive: '#00aa55', negative: '#dd3333', warning: '#ddaa00', info: '#3388ff' },
    palette: ['#0088aa', '#3388ff', '#ddaa00'],
  }
}
