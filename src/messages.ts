import { useConfig } from '@momo-framework/ui'

const MESSAGES = {
  en: { empty: 'No data for this period', failed: 'The chart did not load', previous: 'vs previous period', legend: 'Legend', more: 'More series' },
  ru: { empty: 'Нет данных за этот период', failed: 'График не загрузился', previous: 'к прошлому периоду', legend: 'Легенда', more: 'Остальные ряды' },
  hy: { empty: 'Այս ժամանակահատվածի համար տվյալներ չկան', failed: 'Գծապատկերը չբեռնվեց', previous: 'նախորդ ժամանակահատվածի համեմատ', legend: 'Լեգենդ', more: 'Մնացած շարքերը' },
}

export type ChartMessage = keyof typeof MESSAGES.en

export function useChartText(): (key: ChartMessage) => string {
  const config = useConfig()
  return (key) => {
    const language = config.i18n.locale.value.toLowerCase().split('-')[0] as string
    return (Object.hasOwn(MESSAGES, language) ? MESSAGES[language as keyof typeof MESSAGES] : MESSAGES.en)[key]
  }
}
