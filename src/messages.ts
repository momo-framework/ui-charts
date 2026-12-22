import { useConfig } from '@momo-framework/ui'

const MESSAGES = {
  en: { empty: 'No data for this period', failed: 'The chart did not load', previous: 'vs previous period', legend: 'Legend', more: 'More series', retry: 'Try again', table: 'Show as a table', chart: 'Show as a chart', name: 'Name', value: 'Value', rest: 'The first {shown} rows of {all}' },
  ru: { empty: 'Нет данных за этот период', failed: 'График не загрузился', previous: 'к прошлому периоду', legend: 'Легенда', more: 'Остальные ряды', retry: 'Повторить', table: 'Показать таблицей', chart: 'Показать графиком', name: 'Название', value: 'Значение', rest: 'Первые {shown} строк из {all}' },
  hy: { empty: 'Այս ժամանակահատվածի համար տվյալներ չկան', failed: 'Գծապատկերը չբեռնվեց', previous: 'նախորդ ժամանակահատվածի համեմատ', legend: 'Լեգենդ', more: 'Մնացած շարքերը', retry: 'Կրկնել', table: 'Ցույց տալ աղյուսակով', chart: 'Ցույց տալ գծապատկերով', name: 'Անվանում', value: 'Արժեք', rest: 'Առաջին {shown} տողը {all}-ից' },
}

export type ChartMessage = keyof typeof MESSAGES.en

export function useChartText(): (key: ChartMessage) => string {
  const config = useConfig()
  return (key) => {
    const language = config.i18n.locale.value.toLowerCase().split('-')[0] as string
    return (Object.hasOwn(MESSAGES, language) ? MESSAGES[language as keyof typeof MESSAGES] : MESSAGES.en)[key]
  }
}
