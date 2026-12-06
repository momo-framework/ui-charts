# @anidzen/momo-charts

[Momo UI](https://github.com/momo-framework/ui)-ի գծապատկերները [ECharts](https://echarts.apache.org)-ի վրա։ Գույները, տառատեսակները և մակերեսները վերցվում են kit-ի տոկեններից, հետևում են պրեսետին, հիմնական գույնին և մուգ սխեմային առանց վերաբեռնման։ ECharts-ը բեռնվում է միայն առաջին գծապատկերի հետ։

```bash
pnpm add @anidzen/momo-charts
```

```ts
import MomoCharts from '@anidzen/momo-charts'
import '@anidzen/momo-charts/styles.css'

app.use(MomoCharts)
```

Nuxt-ում ավելացրեք փաթեթի մոդուլը `@anidzen/momo-nuxt`-ի կողքին․ այն գրանցում է գծապատկերները կիտի նախածանցով, ոճերը և `useChart`-ը։

```ts
export default defineNuxtConfig({
  modules: ['@anidzen/momo-nuxt', '@anidzen/momo-charts/nuxt'],
})
```

`pnpm exec momo-charts-skills`-ը տեղադրում է սկիլը `.claude/skills/momo-charts`-ում։
