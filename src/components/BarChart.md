Categories compared as bars, with `horizontal`, `stacked` and `zoom`.

- Data as `MLineChart`: `categories` and `series`. A series with `kind: 'line'` draws a line on the bars.
- Long category names read better with `horizontal`. Side bars grow with their rows (1.75rem a row, 16rem to 34.5rem); past 16 rows the axis scrolls. A given `height` turns this off.
- The legend is the kit's, outside the canvas: each series is a button that hides it and marks it on hover, past 8 the rest sit in a «+N» menu.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MBarChart :label="t('visits.by_doctor')" :categories="doctors" :series="[{ name: t('visits.title'), data: visits }]" horizontal />
```
