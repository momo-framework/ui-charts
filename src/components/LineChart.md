A value over time as lines, with `area`, `smooth`, `stacked` and `zoom`.

- Data: `categories` on the x axis, `series: { name, data, tone?, kind?, axis?: 'end' }[]`. `axis: 'end'` puts a series on a second axis.
- `baseline="data"` starts the value axis near the lowest value instead of zero, for a value that moves little around a large number (an exchange rate, a weight). Amounts and counts keep the zero.
- Use `MBarChart` to compare categories that are not time.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MLineChart :label="t('calls.title')" :categories="days" :series="[{ name: t('calls.answered'), data: answered }, { name: t('calls.missed'), data: missed, tone: 'negative' }]" area />
```
