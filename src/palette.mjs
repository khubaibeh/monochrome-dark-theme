import { gray, tintedGray } from "./color.mjs";

const BACKGROUND_LEVEL = 14;

const level = {
  brightest: 236,
  brighter: 214,
  bright: 190,
  medium: 166,
  dim: 140,
  dimmer: 124,
  dimmest: 98,
};

export const background = gray(BACKGROUND_LEVEL);

export const raised = (step) => gray(BACKGROUND_LEVEL + step);

export const ink = Object.fromEntries(
  Object.entries(level).map(([name, value]) => [name, gray(value)]),
);

export const tint = {
  blue: tintedGray(level.brightest, { hue: 250, chroma: 0.09, lightnessShift: -0.1 }),
  yellow: tintedGray(level.brighter, { hue: 95, chroma: 0.1, lightnessShift: -0.04 }),
  slate: tintedGray(level.dim, { hue: 250, chroma: 0.03 }),
};

export const red = "#d9685e";
