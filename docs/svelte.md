# Svelte

Zed's Svelte extension gives every block word (`{#if}`, `{#each}`, `{#snippet}`, `{@render}`, and the rest) the plain `keyword` capture, so a theme cannot show branching differently from other blocks. [`patches/svelte/highlights.scm`](../patches/svelte/highlights.scm) is the extension's highlight query with two changes:

| Change | Capture | Color in Monochrome Dark |
|---|---|---|
| `{#if}`, `{:else if}`, `{:else}` and `{/if}` | `keyword.control` | `tint.yellow`, the same as `if` and `else` in a script |
| Snippet names, as in `{#snippet row(item)}` | `function.definition` | `tint.blue`, the same as a declared function |

Every other block word keeps the `keyword` capture and is slate. Themes that do not define `keyword.control` or `function.definition` fall back to `keyword` and `function`, so the patch does not change how other themes look.

## Applying the patch

Copy the file over the installed extension's query and restart Zed.

Windows, from Git Bash:

```sh
cp patches/svelte/highlights.scm "$LOCALAPPDATA/Zed/extensions/installed/svelte/languages/svelte/highlights.scm"
```

Linux:

```sh
cp patches/svelte/highlights.scm ~/.local/share/zed/extensions/installed/svelte/languages/svelte/highlights.scm
```

macOS:

```sh
cp patches/svelte/highlights.scm ~/Library/Application\ Support/Zed/extensions/installed/svelte/languages/svelte/highlights.scm
```

Updating the Svelte extension replaces the file, so copy it again after each update.
