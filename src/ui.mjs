import { translucentWhite, withAlpha } from "./color.mjs";
import { background, ink, raised, red } from "./palette.mjs";

const TRANSPARENT = "#00000000";
const DIM_ANSI_ALPHA = 0xb0;

const neutralStatus = (color, backgroundAlpha = 0x0f) => ({
  color,
  background: translucentWhite(backgroundAlpha),
  border: raised(36),
});

const quietStatus = (color) => ({
  color,
  background: TRANSPARENT,
  border: raised(24),
});

const player = (color, selectionAlpha) => ({
  cursor: color,
  background: color,
  selection: translucentWhite(selectionAlpha),
});

const status = {
  error: { color: red, background: withAlpha(red, 0x1a), border: withAlpha(red, 0x55) },
  warning: neutralStatus(ink.bright),
  info: neutralStatus(ink.medium),
  hint: neutralStatus(ink.dim),
  success: neutralStatus(ink.bright),
  created: neutralStatus(ink.bright),
  modified: neutralStatus(ink.dim),
  deleted: neutralStatus(ink.medium, 0x07),
  conflict: neutralStatus(ink.brighter),
  renamed: neutralStatus(ink.medium),
  ignored: quietStatus(ink.dimmer),
  hidden: quietStatus(ink.dimmest),
  unreachable: quietStatus(ink.dimmer),
  predictive: quietStatus(ink.dimmer),
};

const ansi = {
  black: { normal: raised(16), bright: ink.dimmer, dim: raised(8) },
  red: { normal: red, bright: red },
  green: { normal: ink.bright, bright: ink.brighter },
  yellow: { normal: ink.brighter, bright: ink.brightest },
  blue: { normal: ink.medium, bright: ink.bright },
  magenta: { normal: ink.bright, bright: ink.brighter },
  cyan: { normal: ink.medium, bright: ink.bright },
  white: { normal: ink.brighter, bright: ink.brightest, dim: ink.medium },
};

const statusColors = Object.fromEntries(
  Object.entries(status).flatMap(([name, colors]) => [
    [name, colors.color],
    [`${name}.background`, colors.background],
    [`${name}.border`, colors.border],
  ]),
);

const ansiColors = Object.fromEntries(
  Object.entries(ansi).flatMap(([name, { normal, bright, dim }]) => [
    [`terminal.ansi.${name}`, normal],
    [`terminal.ansi.bright_${name}`, bright],
    [`terminal.ansi.dim_${name}`, dim ?? withAlpha(normal, DIM_ANSI_ALPHA)],
  ]),
);

export const ui = {
  "background.appearance": "opaque",

  border: raised(30),
  "border.variant": raised(18),
  "border.focused": raised(64),
  "border.selected": raised(48),
  "border.transparent": TRANSPARENT,
  "border.disabled": raised(20),

  background: raised(5),
  "surface.background": raised(5),
  "elevated_surface.background": raised(10),
  "panel.background": raised(5),
  "status_bar.background": raised(5),
  "title_bar.background": raised(5),
  "title_bar.inactive_background": raised(2),
  "toolbar.background": background,
  "tab_bar.background": raised(5),
  "tab.inactive_background": raised(5),
  "tab.active_background": background,

  "element.background": raised(14),
  "element.hover": raised(20),
  "element.active": raised(28),
  "element.selected": raised(24),
  "element.disabled": raised(10),
  "drop_target.background": translucentWhite(0x14),
  "drop_target.border": ink.medium,
  "ghost_element.background": TRANSPARENT,
  "ghost_element.hover": translucentWhite(0x0c),
  "ghost_element.active": translucentWhite(0x18),
  "ghost_element.selected": translucentWhite(0x12),
  "ghost_element.disabled": TRANSPARENT,

  text: ink.brighter,
  "text.muted": ink.medium,
  "text.placeholder": ink.dimmer,
  "text.disabled": ink.dimmest,
  "text.accent": ink.brightest,
  icon: ink.bright,
  "icon.muted": ink.dim,
  "icon.disabled": ink.dimmest,
  "icon.placeholder": ink.dimmer,
  "icon.accent": ink.brightest,
  "link_text.hover": ink.brightest,

  "panel.focused_border": raised(64),
  "panel.indent_guide": raised(20),
  "panel.indent_guide_active": raised(40),
  "panel.indent_guide_hover": raised(54),
  "pane.focused_border": raised(40),
  "pane_group.border": raised(18),

  "scrollbar.thumb.background": translucentWhite(0x18),
  "scrollbar.thumb.hover_background": translucentWhite(0x30),
  "scrollbar.thumb.border": TRANSPARENT,
  "scrollbar.track.background": TRANSPARENT,
  "scrollbar.track.border": TRANSPARENT,

  "search.match_background": translucentWhite(0x2c),
  "search.active_match_background": translucentWhite(0x55),

  "editor.foreground": ink.bright,
  "editor.background": background,
  "editor.gutter.background": background,
  "editor.subheader.background": raised(8),
  "editor.active_line.background": translucentWhite(0x07),
  "editor.highlighted_line.background": translucentWhite(0x0c),
  "editor.debugger_active_line.background": translucentWhite(0x14),
  "editor.line_number": ink.dimmest,
  "editor.active_line_number": ink.bright,
  "editor.hover_line_number": ink.dim,
  "editor.invisible": raised(42),
  "editor.wrap_guide": raised(14),
  "editor.active_wrap_guide": raised(26),
  "editor.indent_guide": raised(18),
  "editor.indent_guide_active": raised(42),
  "editor.document_highlight.read_background": translucentWhite(0x10),
  "editor.document_highlight.write_background": translucentWhite(0x1c),
  "editor.document_highlight.bracket_background": translucentWhite(0x1c),

  ...statusColors,

  "version_control.added": status.created.color,
  "version_control.modified": status.modified.color,
  "version_control.deleted": status.deleted.color,
  "version_control.renamed": status.renamed.color,
  "version_control.conflict": status.conflict.color,
  "version_control.word_added": translucentWhite(0x22),
  "version_control.word_deleted": translucentWhite(0x10),
  "version_control.conflict_marker.ours": translucentWhite(0x10),
  "version_control.conflict_marker.theirs": translucentWhite(0x1a),

  "debugger.accent": ink.brighter,
  "vim.helix_jump_label.foreground": ink.brightest,

  "terminal.background": background,
  "terminal.foreground": ink.brighter,
  "terminal.bright_foreground": ink.brightest,
  "terminal.dim_foreground": ink.dim,
  "terminal.ansi.background": background,
  ...ansiColors,

  players: [
    player(ink.brightest, 0x24),
    player(ink.bright, 0x1a),
    player(ink.medium, 0x16),
    player(ink.dim, 0x14),
    player(ink.brighter, 0x12),
    player(ink.medium, 0x12),
    player(ink.dimmer, 0x10),
    player(ink.bright, 0x10),
  ],
  accents: [ink.bright, ink.medium, ink.dim, ink.dimmer],
};
