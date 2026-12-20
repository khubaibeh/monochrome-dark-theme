# Design

Cairn separates code by brightness. Most of the palette is gray, three tints mark where to look, and red is kept for errors.

## Palette

All colors live in [`src/palette.mjs`](../src/palette.mjs).

### Grays

| Name | Hex |
|---|---|
| `background` | `#0e0e0e` |
| `ink.brightest` | `#ececec` |
| `ink.brighter` | `#d6d6d6` |
| `ink.bright` | `#bebebe` |
| `ink.medium` | `#a6a6a6` |
| `ink.dim` | `#8c8c8c` |
| `ink.dimmer` | `#7c7c7c` |
| `ink.dimmest` | `#626262` |

`raised(step)` returns a gray `step` levels above the background. Panels, borders and hover states use it so the interface keeps the same neutral tone as the editor.

### Hues

| Name | Hex | Replaces |
|---|---|---|
| `tint.blue` | `#a4d0ff` | `ink.brightest` |
| `tint.yellow` | `#ddc97c` | `ink.brighter` |
| `tint.slate` | `#7f8e9e` | `ink.dim` |
| `red` | `#d9685e` | none |

Each tint is computed from the gray it replaces. The gray's lightness is converted to OKLCH, a hue and chroma are added, and the result is converted back to sRGB. If the color falls outside sRGB, chroma is reduced until it fits, so the tint keeps the lightness and hue it was given. Blue and yellow sit slightly darker than their grays because very light colors cannot hold much saturation.

Red is a fixed color and is not derived from a gray.
