# Monochrome Dark

A dark theme for [Zed](https://zed.dev) that is almost entirely gray.

Code is separated by brightness rather than by color. Declared names are the brightest, then control flow, then ordinary names, then literals, keywords, comments and punctuation. Three tints mark where to look:

| Tint | Hex | Used for |
|---|---|---|
| Blue | `#a4d0ff` | Declared functions, methods, classes and types; Markdown headings |
| Yellow | `#ddc97c` | Control flow: `return`, `if`, `else`, `break` |
| Slate | `#7f8e9e` | Keywords: `function`, `class`, `const`, `fn`, `let`, `def` |

Red (`#d9685e`) appears only for errors. The theme sets no bold or italic styles.

## Install

1. Copy [`themes/monochrome-dark.json`](themes/monochrome-dark.json) into Zed's themes folder: `%APPDATA%\Zed\themes` on Windows, `~/.config/zed/themes` on macOS and Linux. With Node.js installed, `npm run install-theme` does this for you.
2. Open the theme selector (`ctrl-k ctrl-t`, or `cmd-k cmd-t` on macOS) and choose **Monochrome Dark**, or set it in your settings:

   ```json
   "theme": "Monochrome Dark"
   ```

Declared names in TypeScript, JavaScript and Go only turn blue with language server help. See [Semantic tokens](docs/semantic-tokens.md).

### With a coding agent

To have a coding agent do the setup, paste the prompt below into one running on the machine where Zed is installed. Step 3 turns on semantic tokens for every project; leave it out to install the theme alone.

```text
Set up the Monochrome Dark theme for Zed from https://github.com/khubaibeh/monochrome-dark-theme.

1. Download https://raw.githubusercontent.com/khubaibeh/monochrome-dark-theme/main/themes/monochrome-dark.json
   into Zed's themes folder: %APPDATA%\Zed\themes on Windows, ~/.config/zed/themes on macOS and Linux.
   Create the folder if it does not exist.

2. Open Zed's user settings: %APPDATA%\Zed\settings.json on Windows, ~/.config/zed/settings.json on
   macOS and Linux. The file allows comments and trailing commas; keep them. If "theme" is missing
   or a string, set it to "Monochrome Dark". If it is an object, set its "dark" key to
   "Monochrome Dark". Change nothing else in this step.

3. Read https://raw.githubusercontent.com/khubaibeh/monochrome-dark-theme/main/docs/semantic-tokens.md.
   Set "semantic_tokens": "combined" in the same settings file, and add the rules it lists to
   "global_lsp_settings"."semantic_token_rules". Keep any rules already there and do not add a rule
   that is already present.

Zed reloads the theme and settings on its own. Language servers that are already running pick up
step 3 after the "editor: restart language server" action. Tell me what you changed.
```

## Development

The theme is generated from the modules in `src/`. Building needs Node.js 20 or later and has no dependencies.

```sh
npm run build          # write themes/monochrome-dark.json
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
| `scripts/build.mjs` | Writes `themes/monochrome-dark.json` and installs it with `--install` |
| `scripts/watch.mjs` | Rebuilds and installs on every change in `src/` |
| `extension.toml` | The manifest Zed reads when the repository is installed as an extension |

### Releasing

The Zed extension registry builds the extension from this repository's `themes/` folder, so commit the rebuilt `themes/monochrome-dark.json` with every change to `src/`.

1. Raise `version` in `extension.toml` and commit.
2. In a fork of [zed-industries/extensions](https://github.com/zed-industries/extensions), move the `extensions/monochrome-dark-theme` submodule to that commit and set the same `version` in `extensions.toml`.
3. Open a pull request there. The new version is published once it is merged.

Before releasing, the extension can be tried locally with the `zed: install dev extension` action, pointing it at this folder. Remove any copy in Zed's themes folder first, or the theme appears twice in the selector.

## Documentation

- [Design](docs/design.md): the palette, which role each token gets, and what a theme cannot separate
- [Semantic tokens](docs/semantic-tokens.md): settings that let language servers mark declared names
- [Svelte](docs/svelte.md): a patched highlight query that separates branching blocks and snippet names

## License

[MIT](LICENSE)
