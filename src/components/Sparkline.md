A tiny trend inside a table cell or a tile, as `area`, `line` or `bar`.

- Data: `data` and optional `labels`. Inside a KPI tile use `MStatTrend`, which draws one.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MSparkline :data="row.week" :label="t('calls.week')" />
```
