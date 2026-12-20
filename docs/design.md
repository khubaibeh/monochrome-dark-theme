# Design

Monochrome Dark separates code by brightness. Most of the palette is gray, three tints mark where to look, and red is kept for errors.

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

## Syntax

[`src/syntax.mjs`](../src/syntax.mjs) groups Zed's highlight captures into roles and gives each role one color. No style sets a font weight, so every token follows the buffer font's weight, and every style sets `font_style` to `normal`, so nothing is italic.

| Role | Color | Examples |
|---|---|---|
| Definitions | `tint.blue` | the name in `fn parse`, `def drain`, `type Item`, `class Queue` |
| Control flow | `tint.yellow` | `return`, `if`, `else`, `match`, `break` |
| Calls, variables, parameters, properties, types | `ink.bright` | `readFile()`, `user`, `config`, `user.active`, `Promise<User>` |
| Escapes and regular expressions | `ink.bright` | `\n`, `/^\d+$/` |
| Literals | `ink.medium` | `"utf8"`, `42`, `true`, `MAX_RETRIES` |
| Keywords | `tint.slate` | `function`, `class`, `const`, `def`, `fn`, `let`, `pub`, `func`, `var` |
| Import keywords | `ink.dim` | `import`, `export`, `from` |
| Word operators and markup tags | `ink.dim` | `and`, `or`, `not`, `@param`, `<div>` |
| Operators | `ink.dim` | `=`, `=>`, `&&` |
| `self` and `this` | `ink.dim` | `self`, `this`, `super` |
| Annotations | `ink.dim` | `#[derive]`, `@dataclass`, `'a`, shebangs |
| Comments | `ink.dimmer` | line, block and doc comments, Python docstrings |
| Punctuation | `ink.dimmest` | `(`, `}`, `,`, `;` |

Strings and numbers are a step below names so that a line's identifiers stand out from its data. Comments stay above a 4.5:1 contrast ratio with the background, so they remain readable.

### Markdown

| Element | Color |
|---|---|
| Headings | `tint.blue` |
| `**strong**` | `ink.brightest` |
| `*emphasis*`, link text | `ink.brighter` |
| Body text | `ink.bright` |
| `` `code` `` | `ink.medium` |
| List markers | `ink.dim` |
| Link URLs, `~~strikethrough~~` | `ink.dimmer` |
| Quote bars, code fences | `ink.dimmest` |

### How captures are matched

Zed resolves a capture by its longest matching prefix: `function.method.call` tries `function.method.call`, then `function.method`, then `function`. Monochrome Dark lists every capture it styles, including the longer ones, so each role controls exactly the captures named in it and nothing inherits a color through a shorter prefix. A capture can belong to only one role. The build fails if two roles claim the same capture.

The capture names come from the highlight queries Zed ships for each language.

### What a theme cannot separate

A theme colors captures, not individual words, so two words with the same capture always share a color. Zed's built-in queries set some limits:

- **Keywords.** Rust, Go and Python put declaration keywords (`fn`, `struct`, `func`, `def`) in the plain `keyword` capture along with `let`, `pub`, `use`, `var` and, in Python, nearly every keyword. Coloring `fn` slate also colors `let` slate. Monochrome Dark accepts this and gives all of them the slate tint, which keeps them a step apart from operators and punctuation.
- **Loops and exceptions.** TypeScript, JavaScript, Rust and Go give `for`, `while`, `loop`, `try`, `catch`, `finally` and `await` the same `keyword.control` capture as `return` and `if`, so they are yellow too.
- **Python control flow.** Python's grammar has no `keyword.control` capture, so `if` and `return` are slate like other keywords.

Extensions cannot replace the queries of a language built into Zed, so these limits cannot be fixed from a theme or an extension.

## Interface

[`src/ui.mjs`](../src/ui.mjs) styles everything outside the code: panels, tabs, the status bar, the terminal and diagnostics.

- **Surfaces** are grays a few steps above the editor background. Panels and tab bars sit 5 levels up, elevated surfaces 10, and hovered or selected elements between 14 and 28. The active tab and the toolbar share the editor background so the open file reads as one piece.
- **Overlays** such as selections, search matches and the active line are translucent white, so they stack on any surface without changing its tone.
- **Errors** are the only status with a hue: red text, a faint red background and a red border. Warnings, hints, info and success are grays of different brightness.
- **Version control** stays gray. Added lines are brighter than deleted ones and conflicts are the brightest.
- **The terminal** maps its eight ANSI colors onto grays, except red, so command output keeps a structure without adding hues. Dim variants are the normal color at about 70% opacity.
- **Collaborators** each get a gray cursor of a different brightness. Zed fills any player slot a theme leaves out with a color, so all eight are set.
