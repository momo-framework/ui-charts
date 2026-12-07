import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Sparkline } from '../src/index.ts'
import { calls, days } from './data.ts'
import { docs, kit, note } from './kit.ts'

const meta: Meta<typeof Sparkline> = {
  title: 'Charts/Sparkline',
  component: Sparkline,
  args: { label: 'Calls this week', data: calls.answered, labels: days, kind: 'area' },
  argTypes: { kind: { control: 'inline-radio', options: ['area', 'line', 'bar'] }, tone: { control: 'select', options: ['primary', 'neutral', 'positive', 'negative', 'warning', 'info'] } },
  parameters: docs('A tiny trend without axes inside a table cell or a tile. `labels` name the points in the tooltip, `kind` is `area`, `line` or `bar`.'),
  decorators: [(_, context) => ({ template: context.parameters.wide ? '<story />' : '<div style="max-width: 12rem"><story /></div>' })],
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Kinds: Story = {
  render: () => ({
    components: kit,
    setup: () => ({ calls, days }),
    template: `
      <div class="sb-stack-sm">
        <div v-for="kind in ['area', 'line', 'bar']" :key="kind" class="sb-row" style="flex-wrap: nowrap">
          <span class="sb-caption" style="width: 3rem">{{ kind }}</span>
          <Sparkline :label="'Calls, ' + kind" :kind="kind" :data="calls.answered" :labels="days" />
        </div>
      </div>`,
  }),
}

export const Tones: Story = {
  render: () => ({
    components: kit,
    setup: () => ({ calls }),
    template: `
      <div class="sb-stack-sm">
        <Sparkline v-for="tone in ['primary', 'info', 'positive', 'warning', 'negative', 'neutral']" :key="tone" :label="'Trend in ' + tone" :tone="tone" :data="calls.answered" />
      </div>`,
  }),
}

export const InTable: Story = {
  parameters: { wide: true, ...note('In a cell of `DataTable`: a week of calls next to each doctor.') },
  decorators: [() => ({ template: '<div style="max-width: 36rem"><story /></div>' })],
  render: () => ({
    components: kit,
    setup: () => ({
      columns: [{ key: 'name', label: 'Doctor' }, { key: 'calls', label: 'Calls' }, { key: 'trend', label: 'Week' }],
      rows: [
        { id: 1, name: 'Anna', calls: 308, trend: [42, 51, 47, 58, 63, 29, 18] },
        { id: 2, name: 'Armen', calls: 246, trend: [38, 35, 41, 36, 44, 30, 22] },
        { id: 3, name: 'Lilit', calls: 191, trend: [22, 28, 31, 25, 34, 30, 21] },
      ],
    }),
    template: `
      <DataTable :columns="columns" :rows="rows" row-key="id">
        <template #cell-trend="{ row }"><Sparkline :label="'Calls of ' + row.name" :data="row.trend" height="1.75rem" /></template>
      </DataTable>`,
  }),
}

export const Gaps: Story = {
  args: { data: [12, 14, null, 9, 11, null, 7], kind: 'line', label: 'Waiting time' },
}
