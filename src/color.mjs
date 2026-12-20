const GAMUT_TOLERANCE = 1e-6;
const CHROMA_SEARCH_STEPS = 24;

const clampByte = (value) => Math.max(0, Math.min(255, Math.round(value)));
const clampUnit = (value) => Math.max(0, Math.min(1, value));
const toHexByte = (value) => clampByte(value).toString(16).padStart(2, "0");

const srgbToLinear = (channel) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
const linearToSrgb = (channel) =>
  channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;

const grayLightness = (level) => Math.cbrt(srgbToLinear(level / 255));

export const gray = (level) => `#${toHexByte(level).repeat(3)}`;

export const withAlpha = (color, alpha) => `${color.slice(0, 7)}${toHexByte(alpha)}`;

export const translucentWhite = (alpha) => withAlpha("#ffffff", alpha);

function oklchToLinearSrgb(lightness, chroma, hue) {
  const radians = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(radians);
  const b = chroma * Math.sin(radians);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const isInGamut = (channels) =>
  channels.every((channel) => channel >= -GAMUT_TOLERANCE && channel <= 1 + GAMUT_TOLERANCE);

function largestChromaInGamut(lightness, chroma, hue) {
  if (isInGamut(oklchToLinearSrgb(lightness, chroma, hue))) return chroma;

  let inside = 0;
  let outside = chroma;
  for (let step = 0; step < CHROMA_SEARCH_STEPS; step++) {
    const middle = (inside + outside) / 2;
    if (isInGamut(oklchToLinearSrgb(lightness, middle, hue))) inside = middle;
    else outside = middle;
  }
  return inside;
}

export function oklch(lightness, chroma, hue) {
  const fittedChroma = largestChromaInGamut(lightness, chroma, hue);
  const channels = oklchToLinearSrgb(lightness, fittedChroma, hue);
  return `#${channels.map((channel) => toHexByte(linearToSrgb(clampUnit(channel)) * 255)).join("")}`;
}

export const tintedGray = (level, { hue, chroma, lightnessShift = 0 }) =>
  oklch(grayLightness(level) + lightnessShift, chroma, hue);
