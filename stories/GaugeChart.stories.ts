import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GaugeChart } from '../src/index.ts'
import { docs, kit, note } from './kit.ts'

const meta: Meta<typeof GaugeChart> = {
  title: 'Charts/GaugeChart',
  component: GaugeChart,
  args: { label: 'Chairs busy now', value: 72, min: 0, max: 100, caption: 'of chairs', loading: false },
  argTypes: { tone: { control: 'select', options: ['primary', 'neutral', 'positive', 'negative', 'warning', 'info'] }, value: { control: { type: 'range', min: 0, max: 100 } } },
  parameters: docs('One value against a range: load of the clinic, the plan of the month done. `min` and `max` set the range, `caption` sits under the number.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Tones: Story = {
  parameters: note('The tone says whether the value is good: green for the plan, red for an overload.'),
  render: () => ({
    components: kit,
    template: `
      <div class="sb-grid" style="grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr))">
        <GaugeChart label="Plan of the month" :value="0.86" :max="1" caption="plan done" tone="positive" :format="{ style: 'percent' }" />
        <GaugeChart label="Chairs busy" :value="94" caption="overload" tone="negative" />
        <GaugeChart label="Waiting list" :value="41" caption="people" tone="warning" :max="60" />
        <GaugeChart label="Rating" :value="4.8" caption="of 5" tone="info" :max="5" :format="{ maximumFractionDigits: 1 }" />
      </div>`,
  }),
}

export const Money: Story = {
  args: { label: 'Revenue against the plan', value: 14_800_000, max: 18_000_000, caption: 'of 18 M AMD', format: { style: 'currency', currency: 'AMD', notation: 'compact' }, tone: 'primary' },
}

export const Loading: Story = {
  args: { loading: true },
}
