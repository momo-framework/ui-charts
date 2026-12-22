Draws an ECharts chart in an element of your own component, from a function of the tokens, and repaints it when the theme changes.

- `host` is the element ref, `optionOf(tokens)` returns the option, or `undefined` while data is missing: the picture and the legend are cleared.
- `kind` and `renderer` of the setup take a value or a function. Another kind is loaded before it is drawn, another renderer starts the chart over.
- The engine loads on the first call. `failed` holds the error of a load or of a later draw, `retry()` tries again, a good option clears it too.
- `hidden` holds the names switched off in the legend. They stay off after an update of the data and of the theme.
- Only a chart whose own tokens changed is repainted. With `motion: false` in the kit or reduced motion in the system the chart draws without animation.
