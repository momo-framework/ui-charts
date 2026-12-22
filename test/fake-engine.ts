import { vi } from 'vitest'

export class FakeChart {
  readonly options: Record<string, unknown>[] = []
  readonly themes: Record<string, unknown>[] = []
  readonly handlers: Record<string, (params: unknown) => void> = {}
  disposed = false
  resize = vi.fn()
  cleared = 0
  broken: Error | undefined
  dispatchAction = vi.fn((action: { type: string, name?: string }) => {
    if (action.type === 'legendToggleSelect') {
      this.selected = { ...this.selected, [action.name!]: this.selected[action.name!] === false }
      this.handlers.legendselectchanged!({ selected: this.selected })
    }
  })

  private selected: Record<string, boolean> = {}

  constructor(readonly element: HTMLElement, readonly theme: Record<string, unknown>, readonly init: Record<string, unknown>) {}

  setOption(option: Record<string, unknown>) {
    if (this.broken) {
      throw this.broken
    }
    const [legend] = [option.legend].flat() as ({ selected?: Record<string, boolean> } | undefined)[]
    this.selected = { ...legend?.selected }
    this.options.push(option)
  }

  clear() {
    this.cleared += 1
  }

  setTheme(theme: Record<string, unknown>) {
    this.themes.push(theme)
  }

  on(name: string, handler: (params: unknown) => void) {
    this.handlers[name] = handler
  }

  dispose() {
    this.disposed = true
  }

  get last(): Record<string, unknown> {
    return this.options.at(-1)!
  }
}

export const charts: FakeChart[] = []

export const engine = {
  init: (element: HTMLElement, theme: Record<string, unknown>, init: Record<string, unknown>) => {
    const chart = new FakeChart(element, theme, init)
    charts.push(chart)
    return chart
  },
}
