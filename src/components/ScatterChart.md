Two measures per point, `bubble` with a third for the size.

- Data: `series: { name, data: [x, y, size?][] }[]`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MScatterChart :label="t('price.vs_time')" :series="[{ name: t('visits.title'), data: points }]" />
```
