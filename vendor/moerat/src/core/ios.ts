import type { CSSProperties } from "react";
import type { TintAmount } from "./material";

// iOS 27.0 simulator, sRGB on black, #808080 and white. Interpolate the
// measured anchors, not a constant overlay: the dark face rolls off sharply.
function sample(t: number, clear: number, normal: number, tinted: number) {
  return (
    normal + (t < 0.5 ? clear - normal : tinted - normal) * Math.abs(2 * t - 1)
  );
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

// Keeping the moving center in the browser compositor avoids pulling a
// stale frame over live video. The worker draws the refracting rim and lens.
export function trackStyle(
  light: boolean,
  floating: boolean,
  value?: TintAmount,
  tint?: string | null,
): CSSProperties {
  const t =
    typeof value === "number" && Number.isFinite(value)
      ? Math.max(0, Math.min(1, value))
      : value === "clear"
        ? 0
        : value === "tinted"
          ? 1
          : 0.5;
  const black = light ? sample(t, 103, 133, 169) : 52;
  const white = light ? 234 : sample(t, 167, 167, 109);
  const gray = light ? sample(t, 170, 191, 203) : sample(t, 129, 129, 90);
  const alpha = 1 - (white - black) / 255;
  const fill = black / alpha;
  const brightness = (gray - black) / 128 / (1 - alpha);
  const blur = sample(t, 5, 10, 16);
  const chroma = light ? 1.48 : 1.33;
  return {
    "--lg-track-tint": tint
      ? `color-mix(in srgb, ${tint} ${light ? 90 : 66}%, transparent)`
      : "transparent",
    "--lg-track-fill": floating
      ? `rgba(${fill},${fill},${fill + (light ? 1 : 3) / alpha},${alpha})`
      : "rgba(120,120,128,.24)",
    "--lg-track-filter": floating
      ? `blur(${blur}px) saturate(${chroma}) brightness(${brightness})`
      : "blur(8px)",
  } as CSSProperties;
}
