Flows between stages.

- Data: `nodes: { name, tone? }[]` and `links: { source, target, value }[]` by node name.
- Every chart takes `label` for screen readers, `description` for the finding in words, `height` (`16rem`), `loading`, `format` and emits `select` on a click.

```vue
<MSankeyChart :label="t('flow.title')" :nodes="nodes" :links="links" />
```
