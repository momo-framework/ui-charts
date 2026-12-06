import { CONFIG, createConfig } from '@momo-framework/ui'
import { config, enableAutoUnmount } from '@vue/test-utils'
import { afterEach, vi } from 'vitest'

export const resizeCallbacks: (() => void)[] = []
export const schemeListeners: (() => void)[] = []
export const media = { reduced: false }

class TestResizeObserver {
  constructor(private readonly callback: () => void) {
    resizeCallbacks.push(callback)
  }

  observe() {}
  disconnect() {
    resizeCallbacks.splice(resizeCallbacks.indexOf(this.callback), 1)
  }
}

vi.stubGlobal('ResizeObserver', TestResizeObserver)
vi.stubGlobal('matchMedia', (query: string) => ({
  matches: query.includes('reduced-motion') && media.reduced,
  addEventListener: (_: string, listener: () => void) => schemeListeners.push(listener),
  removeEventListener: (_: string, listener: () => void) => schemeListeners.splice(schemeListeners.indexOf(listener), 1),
}))
vi.stubGlobal('requestAnimationFrame', (run: () => void) => setTimeout(run, 0) as unknown as number)
vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))

config.global.provide = { [CONFIG as symbol]: Object.assign(createConfig(), { motion: false }) }

enableAutoUnmount(afterEach)

afterEach(() => {
  media.reduced = false
  document.body.innerHTML = ''
  document.documentElement.removeAttribute('style')
  document.documentElement.removeAttribute('data-theme')
})
