import { computed } from 'vue'
import type { ComputedRef } from 'vue'
import { compactFormatter, formatterFor, useLocaleCode } from './format.ts'
import type { Formatter, ValueFormat } from './format.ts'

export interface Formats {
  locale: ComputedRef<string>
  value: ComputedRef<Formatter>
  axis: ComputedRef<Formatter>
}

export function useFormats(props: { format?: ValueFormat }): Formats {
  const locale = useLocaleCode()
  const code = computed(locale)
  return {
    locale: code,
    value: computed(() => formatterFor(code.value, props.format)),
    axis: computed(() => compactFormatter(code.value, props.format)),
  }
}
