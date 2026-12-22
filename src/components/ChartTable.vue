<script setup lang="ts">
import { usePart } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { computed } from 'vue'
import { useChartText } from '../messages.ts'
import type { ChartTable } from '../table.ts'

const LONGEST = 500

const props = defineProps<{
  table: ChartTable
  label: string
  pt?: PassThrough<'root' | 'grid' | 'cell' | 'rest'>
  unstyled?: boolean
}>()

const emit = defineEmits<{ select: [params: unknown] }>()

const part = usePart('chart-table', props)
const text = useChartText()
const rows = computed(() => props.table.rows.slice(0, LONGEST))
</script>

<template>
  <div v-bind="part('root')" role="region" tabindex="0" :aria-label="label">
    <table v-bind="part('grid')">
      <thead>
        <tr>
          <th scope="col">{{ text('name') }}</th>
          <th v-for="(column, index) in table.columns" :key="index" scope="col">{{ column || text('value') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, at) in rows" :key="at">
          <th scope="row">{{ row.name }}</th>
          <td v-for="(cell, index) in row.cells" :key="index">
            <button v-if="cell?.text" type="button" v-bind="part('cell')" @click="emit('select', cell.params)">{{ cell.text }}</button>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="table.rows.length > rows.length" v-bind="part('rest')">{{ text('rest').replace('{shown}', String(rows.length)).replace('{all}', String(table.rows.length)) }}</p>
  </div>
</template>
