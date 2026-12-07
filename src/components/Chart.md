Any ECharts chart from a raw option or a function of the tokens, for what the typed charts lack.

- `option` is an ECharts option or `(tokens) => option`, so colours still come from the theme.
- Try a typed chart first: it brings labels, empty state and number format.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MChart :label="t('custom.title')" :option="tokens => ({ series: [{ type: 'boxplot', data }] })" />
```
