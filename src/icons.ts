import type { IconData } from '@momo-framework/ui'

const stroke = (paths: string) => `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${paths}</g>`

export const CHART_ICON = {
  empty: { viewBox: '0 0 24 24', body: stroke('<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>') },
  failed: { viewBox: '0 0 24 24', body: stroke('<circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>') },
  up: { viewBox: '0 0 24 24', body: stroke('<path d="m22 7l-8.5 8.5l-5-5L2 17"/><path d="M16 7h6v6"/>') },
  down: { viewBox: '0 0 24 24', body: stroke('<path d="m22 17l-8.5-8.5l-5 5L2 7"/><path d="M16 17h6v-6"/>') },
} satisfies Record<string, IconData>
