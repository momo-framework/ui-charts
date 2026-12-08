import { vi } from 'vitest'

export class FakeChart {
  readonly options: Record<string, unknown>[] = []
  readonly themes: Record<string, unknown>[] = []
  readonly handlers: Record<string, (params: unknown) => void> = {}
  disposed = false
  resize = vi.fn()
  dispatchAction = vi.fn()

  constructor(readonly element: HTMLElement, readonly theme: Record<string, unknown>, readonly init: Record<string, unknown>) {}

  setOption(option: Record<string, unknown>) {
    this.options.push(option)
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
