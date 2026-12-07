A value per day over a year or a range.

- Data: `range: '2026'` or `[from, to]`, `values: [isoDate, value][]`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MCalendarChart :label="t('visits.year')" range="2026" :values="perDay" />
```
