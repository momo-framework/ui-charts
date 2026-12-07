Open, close, low and high per period.

- Data: `categories` and `values: [open, close, low, high][]`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MCandlestickChart :label="t('rate.title')" :categories="days" :values="rates" />
```
