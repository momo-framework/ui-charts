A KPI tile: a label, the value, the change and a small trend line in the tone of the change.

- `label`, `value`, `delta`, `trend` points, `hint`. `invert` when growth is bad, such as missed calls.

```vue
<MStatTrend :label="t('visits.today')" :value="42" :delta="8" :trend="lastWeek" />
```
