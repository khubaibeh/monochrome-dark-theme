import { ink, tint } from "./palette.mjs";

const roles = {
  definition: {
    color: tint.blue,
    captures: [
      "function.definition",
      "function.special.definition",
      "type.definition",
      "type.class.definition",
    ],
  },
  controlFlow: {
    color: tint.yellow,
    captures: ["keyword.control"],
  },
  call: {
    color: ink.bright,
    captures: [
      "function",
      "function.method",
      "function.call",
      "function.method.call",
      "function.method.constructor",
      "function.builtin",
      "function.special",
      "constructor",
    ],
  },
  variable: {
    color: ink.bright,
    captures: ["variable", "variable.jsdoc", "primary", "text.jsx"],
  },
  parameter: {
    color: ink.bright,
    captures: ["variable.parameter", "parameter"],
  },
  property: {
    color: ink.bright,
    captures: ["property", "property.json_key", "function.kwargs", "attribute.jsx", "tag.property"],
  },
  type: {
    color: ink.bright,
    captures: [
      "type",
      "type.builtin",
      "type.class",
      "type.interface",
      "type.jsdoc",
      "namespace",
      "enum",
      "variant",
      "tag.component",
      "selector",
    ],
  },
  escape: {
    color: ink.bright,
    captures: ["string.escape", "string.regex", "keyword.operator.regex"],
  },
  literal: {
    color: ink.medium,
    captures: [
      "string",
      "string.special",
      "string.special.symbol",
      "number",
      "boolean",
      "constant",
      "constant.builtin",
    ],
  },
  keyword: {
    color: tint.slate,
    captures: ["keyword", "keyword.declaration", "keyword.definition"],
  },
  importKeyword: {
    color: ink.dim,
    captures: ["keyword.import"],
  },
  wordOperatorAndTag: {
    color: ink.dim,
    captures: ["keyword.operator", "keyword.jsdoc", "tag"],
  },
  operator: {
    color: ink.dim,
    captures: ["operator"],
  },
  selfReference: {
    color: ink.dim,
    captures: ["variable.special"],
  },
  annotation: {
    color: ink.dim,
    captures: [
      "attribute",
      "attribute.builtin",
      "attribute.special",
      "function.decorator",
      "preproc",
      "keyword.directive",
      "lifetime",
      "label",
      "embedded",
    ],
  },
  comment: {
    color: ink.dimmer,
    captures: ["comment", "comment.doc", "string.doc"],
  },
  punctuation: {
    color: ink.dimmest,
    captures: [
      "punctuation",
      "punctuation.bracket",
      "punctuation.delimiter",
      "punctuation.special",
      "tag.punctuation",
    ],
  },
  markdownHeading: {
    color: tint.blue,
    captures: ["title"],
  },
  markdownStrong: {
    color: ink.brightest,
    captures: ["emphasis.strong"],
  },
  markdownEmphasis: {
    color: ink.brighter,
    captures: ["emphasis"],
  },
  markdownLinkText: {
    color: ink.brighter,
    captures: ["link_text"],
  },
  markdownText: {
    color: ink.bright,
    captures: ["text"],
  },
  markdownCode: {
    color: ink.medium,
    captures: ["text.literal"],
  },
  markdownListMarker: {
    color: ink.dim,
    captures: ["punctuation.list_marker"],
  },
  markdownLinkUrl: {
    color: ink.dimmer,
    captures: ["link_uri"],
  },
  markdownStrikethrough: {
    color: ink.dimmer,
    captures: ["strikethrough"],
  },
  markdownPunctuation: {
    color: ink.dimmest,
    captures: ["punctuation.markup", "punctuation.embedded"],
  },
  diffAddition: {
    color: ink.brighter,
    captures: ["diff.plus"],
  },
  diffDeletion: {
    color: ink.dim,
    captures: ["diff.minus"],
  },
  editorInsertion: {
    color: ink.dimmer,
    captures: ["hint", "predictive"],
  },
};

function stylesByCapture() {
  const owners = new Map();
  const styles = {};

  for (const [role, { color, captures }] of Object.entries(roles)) {
    for (const capture of captures) {
      if (owners.has(capture)) {
        throw new Error(`Capture "${capture}" belongs to both ${owners.get(capture)} and ${role}`);
      }
      owners.set(capture, role);
      styles[capture] = { color, font_style: "normal" };
    }
  }

  return styles;
}

export const syntax = stylesByCapture();
