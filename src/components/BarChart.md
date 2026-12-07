Categories compared as bars, with `horizontal`, `stacked` and `zoom`.

- Data as `MLineChart`: `categories` and `series`. A series with `kind: 'line'` draws a line on the bars.
- Long category names read better with `horizontal`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MBarChart :label="t('visits.by_doctor')" :categories="doctors" :series="[{ name: t('visits.title'), data: visits }]" horizontal />
```
