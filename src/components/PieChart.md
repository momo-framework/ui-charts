Parts of a whole, up to six, with `donut`, `half` and `total` in the middle.

- Data: `items: { name, value, tone? }[]`. More than six slices is an `MBarChart`.
- `total` is `true` for the sum or a text.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MPieChart :label="t('sources.title')" :items="sources" donut total />
```
