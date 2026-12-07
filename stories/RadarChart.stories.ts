import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { RadarChart } from '../src/index.ts'
import { doctors, skills } from './data.ts'
import { docs } from './kit.ts'

const meta: Meta<typeof RadarChart> = {
  title: 'Charts/RadarChart',
  component: RadarChart,
  args: { label: 'Doctors by five measures', indicators: skills, series: doctors, loading: false },
  argTypes: { legend: { control: 'inline-radio', options: ['top', 'bottom', 'none'] } },
  parameters: docs('A profile over several measures: one ring per doctor, branch or period. `max` on an indicator sets its scale.'),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const One: Story = {
  args: { label: 'Profile of Anna', series: doctors.slice(0, 1), legend: 'none' },
}

export const Three: Story = {
  args: { series: [...doctors, { name: 'Lilit', data: [85, 70, 95, 90, 68], tone: 'warning' }], legend: 'top' },
}

export const Empty: Story = {
  args: { series: [], emptyText: 'No doctors picked' },
}

export const Loading: Story = {
  args: { loading: true },
}
