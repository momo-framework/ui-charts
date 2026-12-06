import { HeatmapChart } from 'echarts/charts'
import { VisualMapContinuousComponent } from 'echarts/components'
import { grid } from './grid.ts'

export const modules = [HeatmapChart, VisualMapContinuousComponent, ...grid]
