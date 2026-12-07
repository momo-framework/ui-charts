Draws an ECharts chart in an element of your own component, from a function of the tokens, and repaints it when the theme changes.

- `host` is the element ref, `optionOf(tokens)` returns the option or `undefined` while data is missing.
- The engine loads on the first call. With `motion: false` in the kit or reduced motion in the system the chart draws without animation.
