import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { PieChart } from '../src/index.ts'
import { services } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof PieChart> = {
  title: 'Charts/PieChart',
  component: PieChart,
  args: { label: 'Visits by service', items: services, donut: false, half: false, loading: false },
  argTypes: { legend: { control: 'inline-radio', options: ['top', 'bottom', 'none'] } },
  parameters: docs(`
Parts of a whole, up to six. A pie with more slices is a bar chart.

- \`donut\` cuts the middle, \`total\` writes the sum there or any text.
- \`half\` draws a half ring for a single share on a tile.
`),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Donut: Story = {
  args: { donut: true, total: true },
}

export const DonutWithText: Story = {
  args: { donut: true, total: '921 visits' },
}

export const Half: Story = {
  args: { half: true, donut: true, total: true, height: '12rem' },
}

export const Money: Story = {
  args: {
    label: 'Revenue by service',
    donut: true,
    total: true,
    format: { style: 'currency', currency: 'AMD', notation: 'compact' },
    items: services.map(item => ({ ...item, value: item.value * 42_000 })),
  },
}

export const Empty: Story = {
  args: { items: services.map(item => ({ ...item, value: 0 })), emptyText: 'No visits today' },
}

export const Loading: Story = {
  args: { loading: true },
}
