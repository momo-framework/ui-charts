import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { SankeyChart } from '../src/index.ts'
import { flow } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof SankeyChart> = {
  title: 'Charts/SankeyChart',
  component: SankeyChart,
  args: { label: 'Where visits come from', nodes: flow.nodes, links: flow.links, height: '20rem', loading: false },
  parameters: docs('Flows between stages: `nodes` with an optional tone, `links` from `source` to `target` with a `value`.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Short: Story = {
  args: {
    label: 'Calls and their outcome',
    height: '14rem',
    nodes: [{ name: 'Calls' }, { name: 'Booked', tone: 'positive' }, { name: 'Callback', tone: 'info' }, { name: 'Lost', tone: 'negative' }],
    links: [{ source: 'Calls', target: 'Booked', value: 512 }, { source: 'Calls', target: 'Callback', value: 160 }, { source: 'Calls', target: 'Lost', value: 188 }],
  },
}

export const Empty: Story = {
  args: { links: [], emptyText: 'No flows this month' },
}

export const Loading: Story = {
  args: { loading: true },
}
