A value by two categories, such as weekday by hour.

- Data: `x`, `y` and `values: [xIndex, yIndex, value][]`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MHeatmapChart :label="t('load.title')" :x="hours" :y="weekdays" :values="load" />
```
