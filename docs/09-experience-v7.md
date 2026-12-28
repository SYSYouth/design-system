# Experience V7
The handwritten theme layer now owns the experience canvas, surface borders, elevation,
active states, brand hero and chart colors. `--sys-experience-*` is the shared
semantic surface contract. Do not edit generated tokens manually.

Native and React controls share the existing sizing scale. React Button now carries
a semantic variant attribute so the primary, outline and ghost appearances match
native controls. Card marks its variant/lift state to apply shared borders and
elevation, and does not handle keyboard events originating in nested controls.
Shared table headers, form focus, overlay surfaces, menu/active-tab states,
mobile navigation, footer and reduced-motion behavior use the same contract.

The CSS heading and icon utilities now cover h5/h6 and xl/2xl; toolbar spacing and
card header icon sizing are connected to their existing tokens. The token validator
passes without suppressing dead-token checks.

## Verify
Run `npm.cmd run lint:tokens`, `npm.cmd run build`, and `npm.cmd run test`.
Review the styleguide, public header/mobile drawer near 1100px, dark mode,
destructive and disabled/loading buttons, nested clickable cards, forms, tabs,
tables and modal keyboard focus before publishing.
