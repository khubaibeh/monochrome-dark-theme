# Cairn

A dark theme for [Zed](https://zed.dev) that is almost entirely gray.

## Development

The theme is generated from the modules in `src/`. Building needs Node.js 20 or later and has no dependencies.

```sh
npm run build          # write themes/cairn.json
npm run install-theme  # build, then copy the file into Zed's themes folder
npm run dev            # build and install again whenever a file in src/ changes
```

Zed watches its themes folder and reloads the theme when the file changes, so with `npm run dev` running, saving a file in `src/` updates the open editor. Each rebuild runs in a new Node process, because Node caches imported modules and a rebuild in the same process would keep using the old code.

The themes folder is `%APPDATA%\Zed\themes` on Windows and `~/.config/zed/themes` on macOS and Linux (`$XDG_CONFIG_HOME/zed/themes` when that variable is set). Set `ZED_THEMES_DIR` to install somewhere else.

### Layout

| Path | Contents |
|---|---|
| `src/color.mjs` | Gray, alpha and OKLCH color helpers |
| `src/palette.mjs` | The named grays, tints and red |
| `src/syntax.mjs` | Highlight captures grouped into roles, one color per role |
| `src/ui.mjs` | Interface, terminal and status colors |
| `src/theme.mjs` | The theme family Zed reads |
| `scripts/build.mjs` | Writes `themes/cairn.json` and installs it with `--install` |
| `scripts/watch.mjs` | Rebuilds and installs on every change in `src/` |

## Documentation

- [Design](docs/design.md): the palette, which role each token gets, and what a theme cannot separate
- [Semantic tokens](docs/semantic-tokens.md): settings that let language servers mark declared names
- [Svelte](docs/svelte.md): a patched highlight query that separates branching blocks and snippet names
