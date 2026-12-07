import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ChartCard } from '../src/index.ts'
import { calls, days, months, revenue, services } from './data.ts'
import { docs, kit, note } from './kit.ts'

const meta: Meta<typeof ChartCard> = {
  title: 'Charts/ChartCard',
  component: ChartCard,
  args: { title: 'Calls', description: 'Answered and missed this week', value: 344, delta: 12.4, invert: false },
  parameters: docs(`
A dashboard card around a chart: the title, the value, the change against the last period, the chart in the default slot.

- \`#actions\` holds the switch of the period, \`#footer\` a link to the report.
- \`delta\` is a percent, \`invert\` paints growth red when growth is bad.
`),
  render: args => ({
    components: kit,
    setup: () => ({ args, calls, days }),
    template: `
      <ChartCard v-bind="args" style="max-width: 40rem">
        <LineChart label="Calls this week" :categories="days" area :series="[{ name: 'Answered', data: calls.answered }, { name: 'Missed', data: calls.missed, tone: 'negative' }]" />
      </ChartCard>`,
  }),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithPeriod: Story = {
  parameters: note('A `SegmentedControl` in `#actions` switches the period, a link in `#footer` opens the report.'),
  render: () => ({
    components: kit,
    setup: () => ({ months, revenue, periods: [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] }),
    data: () => ({ period: 'year' }),
    template: `
      <ChartCard title="Revenue" :value="18400000" :delta="8.9" :format="{ style: 'currency', currency: 'AMD', notation: 'compact' }" style="max-width: 44rem">
        <template #actions><SegmentedControl v-model="period" :options="periods" label="Period" size="sm" /></template>
        <BarChart label="Revenue by month" :categories="months" legend="none" :format="{ style: 'currency', currency: 'AMD', notation: 'compact' }" :series="[{ name: 'Revenue', data: revenue }]" />
        <template #footer><Link href="#">Open the report</Link></template>
      </ChartCard>`,
  }),
}

export const Inverted: Story = {
  args: { title: 'Missed calls', description: undefined, value: 36, delta: 9.1, invert: true },
}

export const WithoutValue: Story = {
  parameters: note('Without `value` and `delta` the card is a titled frame for any chart.'),
  render: () => ({
    components: kit,
    setup: () => ({ services }),
    template: `
      <ChartCard title="Visits by service" description="This month" style="max-width: 28rem">
        <PieChart label="Visits by service" :items="services" donut total />
      </ChartCard>`,
  }),
}
