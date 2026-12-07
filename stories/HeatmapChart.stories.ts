import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { HeatmapChart } from '../src/index.ts'
import { days, hours, load } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof HeatmapChart> = {
  title: 'Charts/HeatmapChart',
  component: HeatmapChart,
  args: { label: 'Visits by weekday and hour', x: hours, y: days, values: load, loading: false },
  argTypes: { tone: { control: 'select', options: ['primary', 'neutral', 'positive', 'negative', 'warning', 'info'] } },
  parameters: docs('A value by two categories, here weekday by hour. `values` are `[xIndex, yIndex, value]`, the scale runs from the surface to the tone.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Tones: Story = {
  args: { tone: 'warning', label: 'Waiting time by weekday and hour', format: { style: 'unit', unit: 'minute' } },
}

export const Negative: Story = {
  args: { tone: 'negative', label: 'Missed calls by weekday and hour' },
}

export const Empty: Story = {
  args: { values: [], emptyText: 'No visits in this range' },
}

export const Loading: Story = {
  args: { loading: true },
}
