import { describe, expect, it } from 'vitest'
import { chartTheme } from '../src/theme.ts'
import { readTokens } from '../src/tokens.ts'

const root = document.documentElement

function paint(tokens: Record<string, string>) {
  for (const [name, value] of Object.entries(tokens)) {
    root.style.setProperty(`--m-${name}`, value)
  }
}

describe('tokens of the kit', () => {
  it('falls back to light defaults without a theme', () => {
    const tokens = readTokens(root)
    expect(tokens.dark).toBe(false)
    expect(tokens.surface).toBe('#ffffff')
    expect(tokens.text).toBe('#0f172a')
    expect(tokens.font).toBe('system-ui, sans-serif')
    expect(tokens.fontSize).toBe(12)
    expect(tokens.tones.positive).toBe('#64748b')
  })

  it('reads a dark theme with its fonts and sizes', () => {
    paint({ 'surface-base': 'oklch(0.2 0.01 264)', 'primary-solid': 'oklch(0.7 0.12 183)', 'font-sans': 'Inter, sans-serif', 'font-size-xs': '0.75rem' })
    const tokens = readTokens(root)
    expect(tokens.dark).toBe(true)
    expect(tokens.text).toBe('#f1f5f9')
    expect(tokens.font).toBe('Inter, sans-serif')
    expect(tokens.fontSize).toBe(12)
    expect(tokens.palette[0]).toMatch(/^#[0-9a-f]{6}$/)
    expect(tokens.sunken).toBe(tokens.surface)
  })

  it('takes a size in pixels as it is and a size in rem from the root', () => {
    paint({ 'font-size-xs': '11px' })
    expect(readTokens(root).fontSize).toBe(11)
    root.style.fontSize = '20px'
    paint({ 'font-size-xs': '0.5rem' })
    expect(readTokens(root).fontSize).toBe(10)
  })

  it('builds a theme that differs in the dark', () => {
    const light = chartTheme(readTokens(root))
    paint({ 'surface-base': '#111111' })
    const dark = chartTheme(readTokens(root))
    expect(light.backgroundColor).toBe('transparent')
    expect(JSON.stringify(dark.tooltip)).not.toBe(JSON.stringify(light.tooltip))
    expect(JSON.stringify(dark.dataZoom)).not.toBe(JSON.stringify(light.dataZoom))
  })
})
