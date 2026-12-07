import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { StatTrend } from '../src/index.ts'
import { calls, days } from './data.ts'
import { docs, kit, note } from './kit.ts'

const meta: Meta<typeof StatTrend> = {
  title: 'Charts/StatTrend',
  component: StatTrend,
  args: { label: 'Answered calls', value: 308, delta: 12.4, trend: calls.answered, trendLabels: days, hint: 'Last 7 days', invert: false },
  argTypes: { kind: { control: 'inline-radio', options: ['area', 'line', 'bar'] }, tone: { control: 'select', options: ['primary', 'neutral', 'positive', 'negative', 'warning', 'info'] } },
  parameters: docs(`
A KPI tile: the value, the change against the last period and a small trend.

- The line takes the tone of the change: green when it grows, red when it falls.
- \`invert\` when growth is bad: missed calls, waiting time.
- \`tone\` fixes the colour whatever the change.
`),
  decorators: [(_, context) => ({ template: context.parameters.wide ? '<story />' : '<div style="max-width: 18rem"><story /></div>' })],
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Falling: Story = {
  args: { label: 'New patients', value: 41, delta: -8.2, trend: [52, 49, 47, 44, 46, 43, 41] },
}

export const Inverted: Story = {
  args: { label: 'Missed calls', value: 36, delta: 9.1, invert: true, trend: calls.missed },
  parameters: note('More missed calls is bad, so the growth is red.'),
}

export const Money: Story = {
  args: { label: 'Revenue', value: 18_400_000, delta: 8.9, format: { style: 'currency', currency: 'AMD', notation: 'compact' }, kind: 'bar', trend: [12.1, 14.8, 15.2, 16.9, 18.4] },
}

export const NoTrend: Story = {
  args: { trend: undefined, label: 'Rating', value: '4.8', delta: 0.4, hint: 'of 5' },
}

export const Unstyled: Story = {
  args: { unstyled: true },
}

export const Row: Story = {
  parameters: { wide: true, ...note('Four tiles in a `Grid` of cards, as on the first screen of a dashboard.') },
  render: () => ({
    components: kit,
    setup: () => ({ calls, days }),
    template: `
      <Grid min="14rem" gap="md">
        <Card><StatTrend label="Answered calls" :value="308" :delta="12.4" :trend="calls.answered" :trend-labels="days" /></Card>
        <Card><StatTrend label="Missed calls" :value="36" :delta="9.1" invert :trend="calls.missed" :trend-labels="days" /></Card>
        <Card><StatTrend label="Revenue" :value="18400000" :delta="8.9" :format="{ style: 'currency', currency: 'AMD', notation: 'compact' }" kind="bar" :trend="[12, 15, 15, 17, 18]" /></Card>
        <Card><StatTrend label="Waiting, min" :value="7" :delta="-22" invert :trend="[12, 11, 9, 10, 8, 7, 7]" hint="Median" /></Card>
      </Grid>`,
  }),
}
