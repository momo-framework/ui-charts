import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { CandlestickChart } from '../src/index.ts'
import { quoteDays, quotes } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof CandlestickChart> = {
  title: 'Charts/CandlestickChart',
  component: CandlestickChart,
  args: { label: 'Rate of USD in AMD', categories: quoteDays, values: quotes, zoom: false, loading: false },
  parameters: docs('Open, close, low and high per period. `values` are `[open, close, low, high]`, a rise takes the positive tone, a fall the negative one.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Zoom: Story = {
  args: { zoom: true },
}

export const Currency: Story = {
  args: { format: { style: 'currency', currency: 'AMD', maximumFractionDigits: 0 } },
}

export const Empty: Story = {
  args: { values: [], categories: [], emptyText: 'No rates for this range' },
}

export const Loading: Story = {
  args: { loading: true },
}
