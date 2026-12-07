import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { BarChart } from '../src/index.ts'
import { calls, days, months, revenue, visits } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof BarChart> = {
  title: 'Charts/BarChart',
  component: BarChart,
  args: {
    label: 'Calls this week',
    categories: days,
    series: [{ name: 'Answered', data: calls.answered }, { name: 'Missed', data: calls.missed, tone: 'negative' }],
    horizontal: false,
    stacked: false,
    zoom: false,
    loading: false,
  },
  argTypes: { legend: { control: 'inline-radio', options: ['top', 'bottom', 'none'] } },
  parameters: docs(`
Compares categories. Takes the same \`categories\` and \`series\` as \`LineChart\`.

- \`horizontal\` turns the bars for long names, \`stacked\` adds series on top of each other.
- A series with \`kind: 'line'\` and \`axis: 'end'\` mixes in a line against a second axis.
`),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Stacked: Story = {
  args: {
    stacked: true,
    label: 'Calls by outcome',
    series: [
      { name: 'Answered', data: calls.answered, tone: 'positive' },
      { name: 'Callbacks', data: calls.callbacks, tone: 'info' },
      { name: 'Missed', data: calls.missed, tone: 'negative' },
    ],
  },
}

export const Horizontal: Story = {
  args: {
    label: 'Visits by doctor',
    horizontal: true,
    height: '14rem',
    legend: 'none',
    categories: ['Anna', 'Armen', 'Lilit', 'Davit', 'Mariam'],
    series: [{ name: 'Visits', data: [188, 164, 151, 122, 97], tone: 'info' }],
  },
}

export const WithLine: Story = {
  args: {
    label: 'Revenue with the visits',
    categories: months,
    series: [{ name: 'Revenue', data: revenue }, { name: 'Visits', data: visits, kind: 'line', axis: 'end', tone: 'warning' }],
  },
}

export const Zoom: Story = {
  args: {
    label: 'Revenue by month',
    categories: months,
    zoom: true,
    legend: 'none',
    format: { style: 'currency', currency: 'AMD', notation: 'compact' },
    series: [{ name: 'Revenue', data: revenue, tone: 'positive' }],
  },
}

export const Tones: Story = {
  args: {
    label: 'One series per tone',
    categories: ['Q1', 'Q2', 'Q3', 'Q4'],
    series: (['primary', 'info', 'positive', 'warning', 'negative', 'neutral'] as const).map((tone, index) => ({ name: tone, tone, data: [3, 5, 4, 6].map(value => value + index) })),
  },
}

export const Loading: Story = {
  args: { loading: true },
}

export const Empty: Story = {
  args: { series: [], emptyText: 'No calls yet' },
}
