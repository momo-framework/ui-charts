import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { FunnelChart } from '../src/index.ts'
import { funnel } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof FunnelChart> = {
  title: 'Charts/FunnelChart',
  component: FunnelChart,
  args: { label: 'From a lead to a payment', items: funnel, loading: false },
  argTypes: { legend: { control: 'inline-radio', options: ['top', 'bottom', 'none'] } },
  parameters: docs('Stages that narrow: leads, calls, bookings, visits, payments. Takes `items` like `PieChart`, sorted from the widest stage.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Tones: Story = {
  args: { legend: 'top', items: funnel.map((item, index) => ({ ...item, tone: (['primary', 'info', 'warning', 'positive', 'positive'] as const)[index] })) },
}

export const Percent: Story = {
  args: { label: 'Share of leads at each stage', format: { style: 'percent' }, items: funnel.map(item => ({ ...item, value: item.value / 1240 })) },
}

export const Empty: Story = {
  args: { items: [], emptyText: 'No leads this month' },
}

export const Loading: Story = {
  args: { loading: true },
}
