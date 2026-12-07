A dashboard card with a title, the value, the change against the last period and a chart in the default slot.

- `title`, `value`, `delta` in percent, `invert` when growth is bad, `#actions` for a period switch, `#footer`.
- A KPI without a chart is `MStatTrend`.

```vue
<MChartCard :title="t('calls.title')" :value="total" :delta="change">
  <template #actions>
    <MSegmentedControl v-model="period" :options="periods" />
  </template>
  <MLineChart :label="t('calls.title')" :categories="days" :series="series" area />
</MChartCard>
```
