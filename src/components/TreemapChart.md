Nested shares as rectangles, `sunburst` for rings.

- Data: `items: { name, value?, tone?, children? }[]`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MTreemapChart :label="t('revenue.by_service')" :items="services" />
```
