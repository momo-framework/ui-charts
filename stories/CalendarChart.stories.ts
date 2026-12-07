import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { CalendarChart } from '../src/index.ts'
import { yearOfVisits } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof CalendarChart> = {
  title: 'Charts/CalendarChart',
  component: CalendarChart,
  args: { label: 'Visits per day in 2026', range: '2026', values: yearOfVisits, loading: false },
  argTypes: { tone: { control: 'select', options: ['primary', 'neutral', 'positive', 'negative', 'warning', 'info'] } },
  parameters: docs('A value per day over a year or a range: `range` is `\'2026\'` or `[from, to]`, `values` are `[isoDate, value]`. Days without a value stay empty.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Quarter: Story = {
  args: { label: 'Visits in the first quarter', range: ['2026-01-01', '2026-03-31'], values: yearOfVisits.slice(0, 90), tone: 'positive' },
}

export const Tones: Story = {
  args: { tone: 'info', label: 'Calls per day in 2026' },
}

export const Empty: Story = {
  args: { values: [], emptyText: 'No visits this year' },
}

export const Loading: Story = {
  args: { loading: true },
}
