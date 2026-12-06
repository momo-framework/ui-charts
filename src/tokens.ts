import { luminance } from '@momo-framework/themes'
import { seriesPalette, toEngineColor } from './colors.ts'

export type Tone = 'primary' | 'neutral' | 'positive' | 'negative' | 'warning' | 'info'

export interface ChartTokens {
  dark: boolean
  font: string
  fontSize: number
  text: string
  muted: string
  subtle: string
  border: string
  grid: string
  surface: string
  sunken: string
  tones: Record<Tone, string>
  palette: string[]
}

const TONES: Tone[] = ['primary', 'neutral', 'positive', 'negative', 'warning', 'info']
const FALLBACK_FONT_SIZE = 12

function toPixels(length: string): number {
  const value = Number.parseFloat(length)
  return /r?em$/.test(length) ? value * Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : value
}

export function readTokens(element: Element): ChartTokens {
  const style = getComputedStyle(element)
  const raw = (name: string) => style.getPropertyValue(`--m-${name}`).trim()
  const color = (name: string, fallback: string) => toEngineColor(raw(name) || fallback)
  const surface = color('surface-base', '#ffffff')
  const dark = luminance(surface) < 0.4
  const tones = Object.fromEntries(TONES.map(tone => [tone, color(`${tone}-solid`, '#64748b')])) as Record<Tone, string>
  tones.neutral = color('border-strong', tones.neutral)
  return {
    dark,
    font: raw('font-sans') || 'system-ui, sans-serif',
    fontSize: toPixels(raw('font-size-xs')) || FALLBACK_FONT_SIZE,
    text: color('text-default', dark ? '#f1f5f9' : '#0f172a'),
    muted: color('text-muted', '#64748b'),
    subtle: color('text-subtle', '#94a3b8'),
    border: color('border-default', '#e2e8f0'),
    grid: color('border-subtle', '#f1f5f9'),
    surface,
    sunken: color('surface-sunken', surface),
    tones,
    palette: seriesPalette(raw('primary-solid') || tones.primary, dark),
  }
}
