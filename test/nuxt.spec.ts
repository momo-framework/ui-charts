import { beforeEach, describe, expect, it, vi } from 'vitest'
import { components } from '../src/index.ts'
import { chartNames } from '../src/names.ts'

const kit = vi.hoisted(() => ({
  addComponent: vi.fn(),
  addImports: vi.fn(),
  defineNuxtModule: vi.fn((definition: unknown) => definition),
}))
vi.mock('@nuxt/kit', () => kit)

const { chartsSetup, default: module } = await import('../src/nuxt.ts')

function nuxtWith(momoUI?: Record<string, unknown>) {
  return { options: { alias: {} as Record<string, string>, css: [] as string[], build: { transpile: [] as (string | RegExp)[] }, ...(momoUI ? { momoUI } : {}) } }
}

describe('the Nuxt module of the charts', () => {
  beforeEach(() => {
    kit.addComponent.mockClear()
    kit.addImports.mockClear()
  })

  it('names every chart of the package', () => {
    expect([...chartNames].sort()).toEqual(Object.keys(components).sort())
  })

  it('registers the charts with the prefix of the kit, the styles and useChart', () => {
    const nuxt = nuxtWith()
    chartsSetup('/pkg/dist', nuxt)
    expect(kit.addComponent).toHaveBeenCalledTimes(chartNames.length)
    expect(kit.addComponent).toHaveBeenCalledWith({ name: 'MBarChart', export: 'BarChart', filePath: '/pkg/dist/index.js' })
    expect(kit.addImports).toHaveBeenCalledWith({ name: 'useChart', from: '/pkg/dist/index.js' })
    expect(nuxt.options.css).toEqual(['/pkg/dist/styles.css'])
    expect(nuxt.options.alias['@momo-framework/charts']).toBe('/pkg')
    expect(nuxt.options.build.transpile).toEqual(['@momo-framework/charts', '/pkg'])
  })

  it('follows the prefix and the unstyled kit of momo-nuxt', () => {
    const nuxt = nuxtWith({ prefix: 'Ui', unstyled: true })
    chartsSetup('/pkg/dist', nuxt)
    expect(kit.addComponent).toHaveBeenCalledWith({ name: 'UiLineChart', export: 'LineChart', filePath: '/pkg/dist/index.js' })
    expect(nuxt.options.css).toEqual([])
  })

  it('is a module of its own that needs momo-nuxt', () => {
    const definition = module as unknown as { meta: { name: string }, moduleDependencies: Record<string, unknown>, setup: (options: unknown, nuxt: unknown) => void }
    expect(definition.meta.name).toBe('@momo-framework/charts')
    expect(Object.keys(definition.moduleDependencies)).toEqual(['@momo-framework/nuxt'])
    const nuxt = nuxtWith()
    definition.setup({}, nuxt)
    expect(nuxt.options.css[0]).toMatch(/styles\.css$/)
  })
})
