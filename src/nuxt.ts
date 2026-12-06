import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { addComponent, addImports, defineNuxtModule } from '@nuxt/kit'
import type { NuxtModule } from '@nuxt/schema'
import { chartNames } from './names.ts'

interface KitOptions {
  prefix?: string
  unstyled?: boolean
}

export interface ModuleOptions {
  styles: boolean
}

export function chartsSetup(dist: string, nuxt: { options: { alias: Record<string, string>, css: string[], build: { transpile: (string | RegExp)[] } } & Record<string, unknown> }): void {
  const kit = (nuxt.options.momoUI ?? {}) as KitOptions
  const prefix = kit.prefix ?? 'M'
  const root = dirname(dist)
  const entry = join(dist, 'index.js')
  nuxt.options.alias['@momo-framework/charts'] ??= root
  nuxt.options.build.transpile.push('@momo-framework/charts', root)
  if (!kit.unstyled) {
    nuxt.options.css.push(join(dist, 'styles.css'))
  }
  for (const name of chartNames) {
    addComponent({ name: `${prefix}${name}`, export: name, filePath: entry })
  }
  addImports({ name: 'useChart', from: entry })
}

const module: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@momo-framework/charts',
    configKey: 'momoCharts',
    compatibility: { nuxt: '>=4.1.0' },
  },
  moduleDependencies: {
    '@momo-framework/nuxt': {},
  },
  setup(_options, nuxt) {
    chartsSetup(dirname(fileURLToPath(import.meta.url)), nuxt as never)
  },
})

export default module
