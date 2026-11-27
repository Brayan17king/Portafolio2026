// WCAG 2.x contrast helpers. Brand colors (tech icons, badges) are fixed by
// each brand, but the surfaces they sit on are ours — these helpers decide
// how to keep them readable instead of hand-tuning each color.

type Rgb = [number, number, number];

const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

const hexToRgb = (hex: string): Rgb => {
  const match = HEX_PATTERN.exec(hex.trim());
  if (!match?.[1]) {
    throw new Error(`Invalid hex color: "${hex}"`);
  }

  const digits = match[1].length === 3 ? [...match[1]].map((c) => c + c).join("") : match[1];
  const value = Number.parseInt(digits, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const rgbToHex = ([r, g, b]: Rgb): string =>
  `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;

const linearChannel = (channel: number): number => {
  const srgb = channel / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
};

export const relativeLuminance = (hex: string): number => {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
};

export const contrastRatio = (a: string, b: string): number => {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [lighter, darker] = la > lb ? [la, lb] : [lb, la];
  return (lighter + 0.05) / (darker + 0.05);
};

/** Linear sRGB mix, `amount` 0 → `from`, 1 → `to` (same as CSS `color-mix(in srgb, …)`). */
export const mixHex = (from: string, to: string, amount: number): string => {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  return rgbToHex([0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * amount) as Rgb);
};

const MIX_STEPS = 20;

/**
 * Returns `hex` unchanged when it already reaches `minRatio` against
 * `background`; otherwise mixes it toward `target` in small steps and returns
 * the first color that passes, so it keeps as much of its hue as possible.
 */
export const ensureContrast = (hex: string, background: string, target: string, minRatio = 4.5): string => {
  for (let step = 0; step <= MIX_STEPS; step++) {
    const candidate = mixHex(hex, target, step / MIX_STEPS);
    if (contrastRatio(candidate, background) >= minRatio) {
      return candidate;
    }
  }
  return rgbToHex(hexToRgb(target));
};
