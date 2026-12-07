import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ScatterChart } from '../src/index.ts'
import { patients } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof ScatterChart> = {
  title: 'Charts/ScatterChart',
  component: ScatterChart,
  args: { label: 'Age against visits a year', series: patients, bubble: false, loading: false },
  argTypes: { legend: { control: 'inline-radio', options: ['top', 'bottom', 'none'] } },
  parameters: docs('Two measures per point: `data` is `[x, y]` or `[x, y, size]`. `bubble` sizes the points by the third value.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Bubble: Story = {
  args: { bubble: true, label: 'Age, visits a year and spending' },
}

export const OneSeries: Story = {
  args: { series: patients.slice(0, 1), legend: 'none' },
}

export const Empty: Story = {
  args: { series: [{ name: 'New', data: [] }], emptyText: 'No patients in this range' },
}

export const Loading: Story = {
  args: { loading: true },
}
