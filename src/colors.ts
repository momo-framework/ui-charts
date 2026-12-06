import { colors, parse, toHex } from '@momo-framework/themes'
import type { ColorName } from '@momo-framework/themes'

const OKLCH = /^oklch\(/i

export function toEngineColor(value: string): string {
  const color = value.trim()
  return OKLCH.test(color) ? toHex(color) : color
}

export function hueOf(value: string): number | undefined {
  return OKLCH.test(value.trim()) ? parse(value.trim()).h : undefined
}

const SERIES_ORDER: ColorName[] = ['blue', 'amber', 'emerald', 'violet', 'rose', 'cyan', 'orange', 'lime', 'fuchsia', 'sky', 'indigo', 'teal']
const HUE_CLEARANCE = 25

function hueDistance(a: number, b: number): number {
  const turn = Math.abs(a - b) % 360
  return turn > 180 ? 360 - turn : turn
}

export function seriesPalette(primary: string, dark: boolean): string[] {
  const primaryHue = hueOf(primary)
  const shift = dark ? 0.12 : 0
  const others = SERIES_ORDER
    .map(name => parse(colors[name]))
    .filter(color => primaryHue === undefined || hueDistance(color.h, primaryHue) > HUE_CLEARANCE)
    .map(color => toHex(`oklch(${Math.min(color.l + shift, 0.85)} ${color.c} ${color.h})`))
  return [toEngineColor(primary), ...others]
}
