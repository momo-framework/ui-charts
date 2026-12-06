import { LegendScrollComponent, TitleComponent, TooltipComponent } from 'echarts/components'
import { init as initEngine, use } from 'echarts/core'
import { LabelLayout } from 'echarts/features'
import { SVGRenderer } from 'echarts/renderers'

let ready = false

export const init: typeof initEngine = (...args) => {
  if (!ready) {
    use([SVGRenderer, LabelLayout, TooltipComponent, LegendScrollComponent, TitleComponent])
    ready = true
  }
  return initEngine(...args)
}

export { use }
