import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ref } from 'vue'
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

const BRANCHES = ['Abovyan', 'Komitas', 'Tigran Mets', 'Baghramyan', 'Gyumri', 'Vanadzor', 'Dilijan', 'Kapan', 'Ijevan', 'Goris']
const branchVisits = (shift: number) => BRANCHES.map((name, row) => ({ name, data: days.map((_, day) => 20 + ((row * 7 + day * 5 + shift) % 30)) }))

export const ManySeries: Story = {
  parameters: note('Ten series: eight stand in the legend, the menu "+2" holds the rest. A hidden series stays hidden when new data arrives.'),
  render: () => ({
    components: kit,
    setup() {
      const series = ref(branchVisits(0))
      return { days, series, update: () => (series.value = branchVisits(11)) }
    },
    template: `
      <div class="sb-stack-sm">
        <div class="sb-row"><Button variant="outline" @click="update">Load the next week</Button></div>
        <LineChart label="Visits by branch" :categories="days" :series="series" height="20rem" />
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = within(document.body)
    const legend = await canvas.findByRole('list', { name: 'Legend' })
    const first = within(legend).getByRole('button', { name: 'Abovyan' })
    await expect(within(legend).getAllByRole('button')).toHaveLength(9)
    await expect(first).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(first)
    await waitFor(() => expect(first).toHaveAttribute('aria-pressed', 'false'))

    const more = within(legend).getByRole('button', { name: 'More series: +2' })
    more.focus()
    await userEvent.keyboard('{Enter}')
    const goris = await page.findByRole('menuitemcheckbox', { name: 'Goris' })
    await expect(goris).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(goris)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: 'Load the next week' }))
    await expect(within(legend).getByRole('button', { name: 'Abovyan' })).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(more)
    await expect(await page.findByRole('menuitemcheckbox', { name: 'Goris' })).toHaveAttribute('aria-checked', 'false')
    await expect(page.getByRole('menuitemcheckbox', { name: 'Ijevan' })).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(more).toHaveFocus())
  },
}
