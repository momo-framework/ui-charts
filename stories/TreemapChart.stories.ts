import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { TreemapChart } from '../src/index.ts'
import type { TreeNode } from '../src/index.ts'
import { branches } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof TreemapChart> = {
  title: 'Charts/TreemapChart',
  component: TreemapChart,
  args: { label: 'Visits by city and branch', items: branches, sunburst: false, loading: false },
  parameters: docs('Nested shares: a node has `value` or `children`. `sunburst` draws the same tree as rings.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Sunburst: Story = {
  args: { sunburst: true, height: '20rem' },
}

export const Flat: Story = {
  args: { label: 'Visits by branch', items: branches.flatMap((city: TreeNode) => city.children ?? [city]) },
}

export const Empty: Story = {
  args: { items: [], emptyText: 'No branches yet' },
}

export const Loading: Story = {
  args: { loading: true },
}
