Reads an ECharts option as a table: the columns are the series, the rows are the categories or the items.

- The second argument writes a number that the option has no `valueFormatter` for.
- Each cell keeps `params` like those of a click on the chart. `MChart` draws this table for "Show as a table" and hands it to its slot `table`.

```ts
const { columns, rows } = tableOf(option, value => String(value))
```
