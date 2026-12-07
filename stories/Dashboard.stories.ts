import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { calls, days, funnel, hours, load, months, revenue, services } from './data.ts'
import { kit, note } from './kit.ts'

const meta: Meta = {
  title: 'Charts/Patterns/Dashboard',
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
}

export default meta
type Story = StoryObj

export const Clinic: Story = {
  parameters: note('The first screen of a clinic: four KPI tiles, the calls of the week, revenue by month, services and the funnel, the load by hour.'),
  render: () => ({
    components: kit,
    setup: () => ({ calls, days, funnel, hours, load, months, revenue, services, periods: [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] }),
    data: () => ({ period: 'week' }),
    template: `
      <div class="sb-stack">
        <Grid min="14rem" gap="md">
          <Card><StatTrend label="Answered calls" :value="308" :delta="12.4" :trend="calls.answered" :trend-labels="days" /></Card>
          <Card><StatTrend label="Missed calls" :value="36" :delta="9.1" invert :trend="calls.missed" :trend-labels="days" /></Card>
          <Card><StatTrend label="Revenue" :value="18400000" :delta="8.9" :format="{ style: 'currency', currency: 'AMD', notation: 'compact' }" kind="bar" :trend="[12, 15, 15, 17, 18]" /></Card>
          <Card><StatTrend label="Waiting, min" :value="7" :delta="-22" invert :trend="[12, 11, 9, 10, 8, 7, 7]" hint="Median" /></Card>
        </Grid>
        <Grid min="24rem" gap="md">
          <ChartCard title="Calls" :value="344" :delta="12.4">
            <template #actions><SegmentedControl v-model="period" :options="periods" label="Period" size="sm" /></template>
            <LineChart label="Calls this week" :categories="days" area :series="[{ name: 'Answered', data: calls.answered }, { name: 'Missed', data: calls.missed, tone: 'negative' }]" />
          </ChartCard>
          <ChartCard title="Revenue" :value="18400000" :delta="8.9" :format="{ style: 'currency', currency: 'AMD', notation: 'compact' }">
            <BarChart label="Revenue by month" :categories="months" legend="none" :format="{ style: 'currency', currency: 'AMD', notation: 'compact' }" :series="[{ name: 'Revenue', data: revenue }]" />
          </ChartCard>
          <ChartCard title="Services" description="Visits this month">
            <PieChart label="Visits by service" :items="services" donut total />
          </ChartCard>
          <ChartCard title="Funnel" description="From a lead to a payment">
            <FunnelChart label="From a lead to a payment" :items="funnel" />
          </ChartCard>
        </Grid>
        <ChartCard title="Load" description="Visits by weekday and hour">
          <HeatmapChart label="Visits by weekday and hour" :x="hours" :y="days" :values="load" height="18rem" />
        </ChartCard>
      </div>`,
  }),
}
