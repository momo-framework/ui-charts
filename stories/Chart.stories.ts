import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Chart } from '../src/index.ts'
import type { ChartOption, ChartTokens } from '../src/index.ts'
import { docs, kit, note } from './kit.ts'

const polar = (tokens: ChartTokens): ChartOption => ({
  angleAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  radiusAxis: {},
  polar: {},
  series: [{ type: 'bar', coordinateSystem: 'polar', data: [42, 51, 47, 58, 63, 29, 18], itemStyle: { color: tokens.tones.primary } }],
})

const meta: Meta<typeof Chart> = {
  title: 'Charts/Chart',
  component: Chart,
  args: { label: 'Calls by weekday on a polar axis', description: 'Friday has the most calls, Sunday the fewest.', option: polar, loading: false, empty: false },
  argTypes: { option: { control: false } },
  parameters: docs(`
Anything the typed charts lack: a raw ECharts option or a function of the tokens \`(tokens) => option\`, so colours still follow the theme.

- \`kind\` loads only that part of ECharts, \`line\` or \`bar\` for example. Without it the whole ECharts loads, which the polar chart here needs.
- \`description\` is read by screen readers next to the picture through \`aria-describedby\`.
- \`empty\` and the \`#empty\` slot show a state of your own.
`),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const RawOption: Story = {
  args: {
    label: 'Answered against missed',
    description: undefined,
    kind: 'line',
    option: {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', step: 'middle', data: [42, 51, 47, 58, 63] }],
    },
  },
  parameters: note('A plain object, here a stepped line: the theme of the kit still colours axes and text.'),
}

export const EmptySlot: Story = {
  args: { empty: true },
  render: args => ({
    components: kit,
    setup: () => ({ args }),
    template: `
      <Chart v-bind="args">
        <template #empty>
          <EmptyState title="Connect the telephony" description="Calls show up here after the first day.">
            <template #actions><Button size="sm">Connect</Button></template>
          </EmptyState>
        </template>
      </Chart>`,
  }),
}

export const Loading: Story = {
  args: { loading: true },
}

export const Unstyled: Story = {
  args: { unstyled: true, height: '14rem' },
}
