<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/logo/momo-logo-256.png" height="144px" alt="Momo">
  <h1>
    @momo-framework/charts
  </h1>
</div>

<div align="center">

  <a href="https://github.com/momo-framework/ui-charts/actions/workflows/ci.yml">
    <img src="https://github.com/momo-framework/ui-charts/actions/workflows/ci.yml/badge.svg" alt="CI/CD"/>
  </a>
  <img src="https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5"/>
  <img src="https://img.shields.io/badge/License-AGPL--3.0-lightgrey?style=flat-square" alt="License"/>

</div>

<div align="center">
  <b>[Momo UI](https://github.com/momo-framework/ui)-ի գծապատկերները [ECharts](https://echarts.apache.org)-ի վրա։ Գույները, տառատեսակները և մակերեսները վերցվում են kit-ի տոկեններից, հետևում են պրեսետին, հիմնական գույնին և մուգ սխեմային առանց վերաբեռնման։ ECharts-ը բեռնվում է միայն առաջին գծապատկերի հետ։</b>
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇦🇲 Հայերեն
</div>

---

```bash
pnpm add @momo-framework/charts
```

```ts
import MomoCharts from '@momo-framework/charts'
import '@momo-framework/charts/styles.css'

app.use(MomoCharts)
```

Nuxt-ում ավելացրեք փաթեթի մոդուլը `@momo-framework/nuxt`-ի կողքին․ այն գրանցում է գծապատկերները կիտի նախածանցով, ոճերը և `useChart`-ը։

```ts
export default defineNuxtConfig({
  modules: ['@momo-framework/nuxt', '@momo-framework/charts/nuxt'],
})
```

## Storybook

Յուրաքանչյուր կոմպոնենտ իր բոլոր տարբերակներով [Storybook](https://momo-framework.github.io/ui-charts/)-ում է։ [Կիտի Storybook](https://momo-framework.github.io/ui/)-ը նույնպես ցույց է տալիս այն կողային վահանակում։

## Սքիլ ԱԲ գործակալների համար

Փաթեթում կա `momo-charts` սքիլը `dist/skills/momo-charts`-ում։ Կիտի տեղադրիչը այն պատճենում է `.claude/skills` կիտի սքիլի հետ միասին՝

```bash
pnpm exec momo-ui-skills
```

Յուրաքանչյուր գծապատկերի նշումը նրա կողքին է՝ `src/components/<Name>.md`-ում, build-ը կոդից ավելացնում է API-ն։ Կանոնները [SKILLS-STYLE.md](https://gitlab.com/anidzen/design-assets/-/raw/main/SKILLS-STYLE.md)-ում են։

## Մշակում

```bash
pnpm install
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm test
pnpm storybook
```

`pnpm test`-ը գործարկում է unit թեստերը և յուրաքանչյուր պատմություն Chromium-ում՝ մատչելիության ստուգմամբ, և ձախողվում է 100%-ից ցածր ծածկույթի դեպքում։

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
