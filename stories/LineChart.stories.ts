import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { LineChart } from '../src/index.ts'
import { calls, days, months, revenue, visits } from './data.ts'
import { docs, kit, note } from './kit.ts'

const line: Meta<typeof LineChart> = {
  title: 'Charts/LineChart',
  component: LineChart,
  args: {
    label: 'Calls this week',
    categories: days,
    series: [{ name: 'Answered', data: calls.answered }, { name: 'Missed', data: calls.missed, tone: 'negative' }],
    area: false,
    smooth: false,
    stacked: false,
    zoom: false,
    loading: false,
    height: '16rem',
  },
  argTypes: { legend: { control: 'inline-radio', options: ['top', 'bottom', 'none'] } },
  parameters: docs(`
A value over time. Each series takes a \`tone\` of the kit or the next colour of the palette, the axes shorten large numbers by themselves.

- \`area\` fills under the line, \`smooth\` rounds it, \`stacked\` adds series on top of each other.
- \`zoom\` adds a slider under the chart for long ranges.
- \`axis: 'end'\` on a series draws it against a second axis on the right.
- A series with \`kind: 'bar'\` mixes bars into the line chart.
`),
}

export default line
type Story = StoryObj<typeof line>

export const Playground: Story = {}

export const Area: Story = {
  args: { area: true, smooth: true },
  parameters: note('`area` and `smooth`: the fill fades from the colour of the series to the surface.'),
}

export const Stacked: Story = {
  args: {
    area: true,
    stacked: true,
    label: 'Calls by outcome',
    series: [
      { name: 'Answered', data: calls.answered, tone: 'positive' },
      { name: 'Callbacks', data: calls.callbacks, tone: 'info' },
      { name: 'Missed', data: calls.missed, tone: 'negative' },
    ],
  },
}

export const TwoAxes: Story = {
  args: {
    label: 'Revenue and visits by month',
    categories: months,
    series: [
      { name: 'Revenue', data: revenue, kind: 'bar', tone: 'primary' },
      { name: 'Visits', data: visits, axis: 'end', tone: 'warning' },
    ],
  },
  parameters: note('Bars of revenue against the left axis, a line of visits against the right one. `format` applies to both axes, so a chart of money and a count leaves it out.'),
}

export const Zoom: Story = {
  args: {
    label: 'Visits per day',
    categories: Array.from({ length: 90 }, (_, index) => `Day ${index + 1}`),
    series: [{ name: 'Visits', data: Array.from({ length: 90 }, (_, index) => 30 + ((index * 17) % 23) + Math.round(index / 4)) }],
    zoom: true,
    area: true,
  },
}

export const Gaps: Story = {
  args: {
    label: 'Waiting time, minutes',
    series: [{ name: 'Waiting', data: [12, 14, null, 9, 11, null, 7], tone: 'info' }],
    format: { style: 'unit', unit: 'minute' },
  },
  parameters: note('`null` leaves a gap: the clinic was closed, the line does not invent a value.'),
}

export const LegendOnTop: Story = {
  args: { legend: 'top' },
}

export const Loading: Story = {
  args: { loading: true },
}

export const Empty: Story = {
  args: { series: [{ name: 'Answered', data: [null, null, null, null, null, null, null] }], emptyText: 'No calls this week' },
}

export const Select: Story = {
  parameters: note('A click on a point emits `select` with the name, the index, the series and the value.'),
  render: () => ({
    components: kit,
    setup: () => ({ days, calls }),
    data: () => ({ picked: 'Click a point' }),
    template: `
      <div class="sb-stack-sm">
        <LineChart label="Calls this week" :categories="days" :series="[{ name: 'Answered', data: calls.answered }]" @select="picked = $event.seriesName + ', ' + $event.name + ': ' + $event.value" />
        <span class="sb-caption">{{ picked }}</span>
      </div>`,
  }),
}

export const AsTable: Story = {
  args: { view: 'table' } as Story['args'],
  parameters: note('The same data as a table: `v-model:view` or the button that appears on keyboard focus.'),
}
