One value against a range, such as load or a plan done.

- Data: `value`, `min`, `max`, `caption`, `tone`.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MGaugeChart :label="t('plan.done')" :value="72" :max="100" :caption="t('plan.percent')" tone="positive" />
```
