# Semantic tokens

Zed highlights code with tree-sitter queries. In TypeScript, JavaScript and Go those queries cannot tell a function declaration from a function call, so without more information the name in `function retry()` gets the same capture as the name in `retry()` and stays gray.

Language servers can tell them apart. When semantic tokens are on, Zed keeps the tree-sitter highlighting and lets the language server refine it, which is how declared names turn blue in those languages.

## Turning them on

Add this to your Zed user settings to use semantic tokens everywhere:

```json
"semantic_tokens": "combined"
```

This repository's [`.zed/settings.json`](../.zed/settings.json) turns them on for files inside it.

## Mapping tokens to the theme

Zed's default rules already give class, interface, type, enum and struct declarations the definition capture. Functions, methods, macros and type aliases need the rules below. Zed only reads these from the user settings, not from a project's `.zed/settings.json`.

```json
"global_lsp_settings": {
  "semantic_token_rules": [
    { "token_type": "function", "token_modifiers": ["declaration"], "style": ["function.definition", "function"] },
    { "token_type": "function", "token_modifiers": ["definition"], "style": ["function.definition", "function"] },
    { "token_type": "method", "token_modifiers": ["declaration"], "style": ["function.definition", "function.method", "function"] },
    { "token_type": "method", "token_modifiers": ["definition"], "style": ["function.definition", "function.method", "function"] },
    { "token_type": "macro", "token_modifiers": ["declaration"], "style": ["function.special.definition", "function.definition", "function.macro", "function"] },
    { "token_type": "typeAlias", "token_modifiers": ["declaration"], "style": ["type.definition", "type"] },
    { "token_type": "typeParameter", "style": ["type.parameter", "type"] },
    { "token_type": "keyword" },
    { "token_type": "string", "token_modifiers": ["escapeSequence"], "style": ["string.escape", "string"] }
  ]
}
```

| Rule | Why |
|---|---|
| `function` and `method` with `declaration` or `definition` | Marks declared function and method names. The TypeScript server and rust-analyzer use the `declaration` modifier; gopls and ty use `definition`, so both are listed. |
| `macro` with `declaration` | Marks the name in Rust's `macro_rules!`. |
| `typeAlias` with `declaration` | Marks the name in a Rust `type` alias. |
| `typeParameter` | Keeps generic parameters like `<T, E>` at the type color instead of the definition color. |
| `keyword` with no style | Keeps the tree-sitter capture. gopls and rust-analyzer report every keyword as plain `keyword`, which would turn `return` and `if` from yellow to slate. |
| `string` with `escapeSequence` | ty marks escapes inside strings; this keeps them at the escape color. |

Each `style` list is tried in order and Zed uses the first capture the theme defines, so other themes fall back to their usual function and type colors.

Restart the language server after changing either setting.

## Known gaps

- **Unresolved types.** The TypeScript server only reports something as a function when it can resolve its type. In a file whose imports cannot be found, `const run = Effect.fn(...)` stays gray.
- **Rust outside a Cargo workspace.** rust-analyzer needs a workspace to load a file. A stray `.rs` file gets tree-sitter highlighting only, so struct, enum and trait names are not marked as definitions.
