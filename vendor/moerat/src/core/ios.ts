import type { CSSProperties } from "react";
import { tintAmountOf, type TintAmount } from "./tint";

// iOS 27.0 simulator, sRGB on black, #808080 and white. Interpolate the
// measured anchors, not a constant overlay: the dark face rolls off sharply.
function sample(t: number, clear: number, normal: number, tinted: number) {
  return (
    normal + (t < 0.5 ? clear - normal : tinted - normal) * Math.abs(2 * t - 1)
  );
}

// Interpolate through the Nsketch feed's 80% stop as well as the three
// system presets. All inputs have been normalized by tintAmountOf.
function sampleButton(t: number, clear: number, normal: number, feed: number, tinted: number) {
  if (t <= 0.5) return clear + (normal - clear) * (t / 0.5);
  if (t < 0.8) return normal + (feed - normal) * ((t - 0.5) / 0.3);
  if (t === 0.8) return feed;
  return tinted + (feed - tinted) * ((1 - t) / 0.2);
}

// Dark Safari on iOS 27 transmits about 45%, 18%, 3% and 0% of the
// contrast of 12 pt stripes at clear, default, high tint and full tint.
// Account for the face's own attenuation before mixing detail into frost.
export function iosDetail(t: number) {
  return sampleButton(t, 0.76, 0.3, 0.1, 0);
}

// Filter opacity blends live detail back into the blur without fading
// the glyph or the rim. The 80% stop reproduces Nsketch's dark buttons.
export function darkIconStyle(amount?: TintAmount): CSSProperties {
  const t = tintAmountOf(amount);
  const fill = sampleButton(t, 67, 73, 57, 49);
  const alpha = sampleButton(t, 0.41, 0.41, 0.64, 0.71);
  return {
    "--lg-icon-fill": `rgb(${fill} ${fill} ${fill} / ${alpha})`,
    "--lg-icon-filter": `blur(18px) saturate(1.55) brightness(1.36) opacity(${1 - iosDetail(t)})`,
  } as CSSProperties;
}

export function iosFace(dark: boolean, t: number, shortSide: number) {
  // A 44 pt button transmits more light than a 128 pt sheet. Blend by the
  // smaller dimension to keep a resizing or morphing surface continuous.
  const small = Math.max(0, Math.min(1, (128 - shortSide) / (128 - 44)));
  const correction = small * (t > 0.5 ? 1.5 - t : 1);
  const black = dark ? 32 : sample(t, 103, 135, 183) - 3 * correction;
  const gray = dark
    ? sample(t, 123, 116, 76) + 18 * correction
    : sample(t, 185, 201, 222) - 6 * correction;
  const white = dark
    ? sample(t, 146, 121, 83) + 64 * correction
    : 254 - correction;
  // Fit a quadratic through the three swatches. Clamp beyond the peak so
  // lighter content cannot turn the face darker.
  const delta = (white - black) / 255;
  const m = 128 / 255;
  const fit = ((gray - black) / 128 - delta) / (1 - m);
  // If a quadratic turns before white, fit its vertex to the white swatch.
  const peak =
    fit > delta ? m / (1 - Math.sqrt((white - gray) / (white - black))) : 1;
  const curve = peak < 1 ? delta / (peak * peak) : fit;
  return {
    lift: black / 255,
    gain: peak < 1 ? (2 * delta) / peak : delta + curve,
    curve,
    frost: sample(t, 6, 10, 17),
    saturation: dark
      ? sample(t, 1.08, 0.91, 0.48) + 0.12 * correction
      : sample(t, 1.08, 0.91, 0.51),
  };
}

// Measured on iOS 27 in the native MaterialSamples card. A SwiftUI picker
// adds an inline rail on top of the glass capsule. Its black floor is 52
// instead of 32 in dark mode, even at the high end of the system tint slider.
// Each triple is black, mid-gray and white, in order of increasing tint.
const faces = {
  picker: {
    dark: [[52,128,167],[52,128,167],[52,128,166],[49,106,135],[52,90,109]],
    light: [[106,170,234],[120,177,234],[133,184,234],[153,193,234],[169,203,234]],
  },
  glass: {
    dark: [[32,132,183],[32,132,183],[32,132,183],[28,103,141],[32,82,107]],
    light: [[105,179,251],[121,186,251],[136,193,251],[158,204,251],[178,215,251]],
  },
} as const;

function trackTone(light: boolean, track: keyof typeof faces, t: number, index: 0 | 1 | 2) {
  const samples = faces[track][light ? "light" : "dark"];
  const step = Math.min(3, Math.floor(t * 4));
  const start = samples[step]![index];
  return start + (samples[step + 1]![index] - start) * (t * 4 - step);
}

// Keeping the moving center in the browser compositor avoids pulling a
// stale frame over live video. The worker draws the refracting rim and lens.
export function trackStyle(
  light: boolean,
  floating: boolean,
  value?: TintAmount,
  tint?: string | null,
  style: "picker" | "glass" | "toolbar" = "picker",
): CSSProperties {
  const t = tintAmountOf(value);
  const track = style === "toolbar" ? "glass" : style;
  const black = trackTone(light, track, t, 0);
  const gray = trackTone(light, track, t, 1);
  const toolbar = style === "toolbar" && light;
  const white = toolbar ? 254 : trackTone(light, track, t, 2);
  const alpha = 1 - (white - black) / 255;
  const fill = black / alpha;
  const detail = iosDetail(t);
  let brightness, chroma, blur;
  if (!light && style === "glass") {
    // Measured on an iOS 27 dark 32 pt capsule. The face already reduces
    // color as tint rises. The sharp fraction contributes its own luma
    // and chroma, so supply the remaining gain through the frost.
    const lumaGain = 1.42;
    const chromaGain = 1.92;
    brightness = (lumaGain - detail) / (1 - detail);
    chroma = (chromaGain - detail) / (lumaGain - detail);
    blur = 13;
  } else {
    brightness = (gray - black) / 128 / (1 - alpha);
    // The light toolbar transmits moving detail even at the default tint.
    blur = toolbar ? sample(t, 3, 4.5, 11) :
      light ? sample(t, 4, 8, 15) : sample(t, 5, 10, 16);
    chroma = toolbar
      ? sample(t, 2.55, 2.25, 1.15)
      : track === "glass"
      ? sample(t, 1.20, 1.03, 0.60)
      : light ? sample(t, 1.60, 1.74, 1.04) : sample(t, 1.33, 1.33, 0.87);
  }
  return {
    "--lg-track-tint": tint
      ? `color-mix(in srgb, ${tint} ${light ? 90 : 66}%, transparent)`
      : "transparent",
    "--lg-track-fill": floating
      ? `rgba(${fill},${fill},${fill + (track === "glass" ? 0 : light ? 1 : 3) / alpha},${alpha})`
      : "rgba(120,120,128,.24)",
    "--lg-track-filter": floating
      ? `blur(${blur}px) saturate(${chroma}) brightness(${brightness}) opacity(${1 - detail})`
      : "blur(8px)",
  } as CSSProperties;
}
