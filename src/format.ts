import { useConfig } from '@momo-framework/ui'

export type ValueFormat = Intl.NumberFormatOptions | ((value: number) => string)

export type Formatter = (value: unknown) => string

export function formatterFor(locale: string, format: ValueFormat | undefined): Formatter {
  if (typeof format === 'function') {
    return value => (typeof value === 'number' ? format(value) : String(value ?? ''))
  }
  const numbers = new Intl.NumberFormat(locale, format)
  return value => (typeof value === 'number' ? numbers.format(value) : String(value ?? ''))
}

export function compactFormatter(locale: string, format?: ValueFormat): Formatter {
  if (typeof format === 'function') {
    return formatterFor(locale, format)
  }
  return formatterFor(locale, { ...format, notation: 'compact', maximumFractionDigits: 1, minimumFractionDigits: 0 })
}

export function useLocaleCode(): () => string {
  const config = useConfig()
  return () => config.i18n.locale.value
}
