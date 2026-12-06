import * as charts from 'echarts/charts'
import * as components from 'echarts/components'
import { UniversalTransition } from 'echarts/features'

export const modules = [...Object.values(charts), ...Object.values(components), UniversalTransition]
