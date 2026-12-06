import { describe, expect, it } from 'vitest'
import { hueOf, seriesPalette, toEngineColor } from '../src/colors.ts'

describe('colours for the engine', () => {
  it('turns OKLCH into hex and leaves other colours alone', () => {
    expect(toEngineColor(' oklch(0.6 0.2 259) ')).toBe('#287af5')
    expect(toEngineColor('#123456')).toBe('#123456')
    expect(toEngineColor('rgb(1, 2, 3)')).toBe('rgb(1, 2, 3)')
  })

  it('reads the hue of an OKLCH colour only', () => {
    expect(hueOf('oklch(0.6 0.2 259)')).toBe(259)
    expect(hueOf('#287af5')).toBeUndefined()
  })

  it('starts the series with the primary and skips hues too close to it', () => {
    const palette = seriesPalette('oklch(0.6 0.2 259)', false)
    expect(palette[0]).toBe('#287af5')
    expect(palette).toHaveLength(10)
    expect(new Set(palette).size).toBe(palette.length)
  })

  it('keeps every hue when the primary is not OKLCH and lifts them in the dark', () => {
    const light = seriesPalette('#287af5', false)
    const dark = seriesPalette('#287af5', true)
    expect(light).toHaveLength(13)
    expect(dark[1]).not.toBe(light[1])
  })
})
