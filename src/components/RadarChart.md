A profile over several measures.

- Data: `indicators: { name, max? }[]` and `series: { name, data }[]` in the order of the indicators.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MRadarChart :label="t('skills.title')" :indicators="measures" :series="[{ name: doctor.name, data: scores }]" />
```
