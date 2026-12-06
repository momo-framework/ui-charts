#!/usr/bin/env node
import { cpSync, existsSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('../dist/skills/momo-charts', import.meta.url))
const into = process.argv.slice(2).find(arg => !arg.startsWith('--')) ?? '.'
const target = resolve(into, '.claude', 'skills', 'momo-charts')

if (!existsSync(join(source, 'SKILL.md'))) {
  console.error(`momo-charts-skills: ${source} has no SKILL.md, the package was built without skills`)
  process.exit(1)
}

rmSync(target, { recursive: true, force: true })
cpSync(source, target, { recursive: true })
console.log(`momo-charts-skills: the skill momo-charts is in ${target}`)
