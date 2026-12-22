import { describe, expect, it } from 'vitest'
import { tableOf } from '../src/index.ts'

const read = (option: Record<string, unknown> | undefined) => {
  const { columns, rows } = tableOf(option, value => String(value ?? ''))
  return [columns, ...rows.map(row => [row.name, ...row.cells.map(cell => cell?.text)])]
}

describe('tableOf', () => {
  it.each([
    ['nothing', undefined, [[]]],
    ['horizontal bars', { xAxis: [{ type: 'value' }], yAxis: { type: 'category', data: ['Mon'] }, series: [{ name: 'In', type: 'bar', data: [1] }] }, [['In'], ['Mon', '1']]],
    ['items', { tooltip: { valueFormatter: (value: unknown) => `${String(value)} $` }, series: { type: 'pie', data: [{ name: 'a', value: 2 }] } }, [[''], ['a', '2 $']]],
    ['a tree', { series: [{ type: 'treemap', data: [{ name: 'A', children: [{ name: 'x', value: 1 }, { value: 2 }] }, { name: 'B', value: 3, children: [] }] }] }, [[''], ['A / x', '1'], ['A / ', '2'], ['B', '3']]],
    ['flows', { series: [{ type: 'sankey', links: [{ source: 'a', target: 'b', value: 1 }] }] }, [[''], ['a → b', '1']]],
    ['a heatmap', { xAxis: { type: 'category', data: ['10'] }, yAxis: { type: 'category', data: ['Mon'] }, series: [{ type: 'heatmap', data: [[0, 0, 7]] }] }, [[''], ['Mon, 10', '7']]],
    ['a calendar', { series: [{ type: 'heatmap', coordinateSystem: 'calendar', data: [['2026-01-01', 4]] }] }, [[''], ['2026-01-01', '4']]],
    ['points', { xAxis: {}, yAxis: {}, series: [{ name: 'a', type: 'scatter', data: [[1, 2], [3, 4]] }, { name: 'b' }] }, [['a', 'b'], ['1', '1 · 2', undefined], ['2', '3 · 4', undefined]]],
    ['a radar', { radar: { indicator: [{ name: 'Speed' }, { name: 'Care' }] }, series: [{ type: 'radar', data: [{ name: 'Anna', value: [1, 2] }, { value: [3, 4] }] }] }, [['Anna', ''], ['Speed', '1', '3'], ['Care', '2', '4']]],
    ['a radar without data', { radar: [{ indicator: [{ name: 'Speed' }] }], series: [{ type: 'radar' }] }, [[], ['Speed']]],
    ['a series without a type', { series: [{ name: 'raw', data: [5] }] }, [['raw'], ['1', '5']]],
    ['repeated names', { xAxis: { type: 'category', data: ['a', 'a'] }, series: [{ name: 's', type: 'line', data: [1, 2] }] }, [['s'], ['a', '1'], ['a', '2']]],
  ])('reads %s', (_, option, table) => {
    expect(read(option as Record<string, unknown> | undefined)).toEqual(table)
  })
})
