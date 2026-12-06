import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { components } from '../src/index.ts'

const root = join(import.meta.dirname, '..')
const skill = readFileSync(join(root, 'skills', 'momo-charts', 'SKILL.md'), 'utf8')

describe('the skill of the package', () => {
  it('has a name and a description', () => {
    expect(skill).toMatch(/^---\nname: momo-charts\ndescription: .{80,}\n---\n/)
  })

  it('names every component', () => {
    expect(Object.keys(components).filter(name => !skill.includes(`M${name}`))).toEqual([])
  })

  it('ships the installer', () => {
    expect(existsSync(join(root, 'bin', 'momo-charts-skills.mjs'))).toBe(true)
  })
})
