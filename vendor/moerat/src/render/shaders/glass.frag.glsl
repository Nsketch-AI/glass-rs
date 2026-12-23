#version 300 es
// The base image of one glass surface. Lifted tabs disperse this image in a second pass.
//
// Coordinates: "local" is the surface's own untransformed CSS px (0, 0 at the border box's top
// left, y down), where shapes live. The backdrop is a viewport-sized texture in screen CSS px;
// local maps to screen by the surface's current transform (a scale and an offset).
//
// Shapes come in three groups, in this order in the arrays:
//   body   [0, uBodyEnd)          glass melted together with smooth-min: bodies and buttons
//   lenses [uBodyEnd, uLensEnd)   glass above the bodies that refracts them (tab lens, thumbs)
//   pills  [uLensEnd, uPillEnd)   flat ink laid on the body under its labels (selection pill)
//
// Variants compiled from this source via #define (selected per surface by shape composition):
//   GLASS_SINGLE   1 body, 0 lenses, 0 pills (surfaces, buttons, dialogs, settled menus/selects)
//   GLASS_PILLS    1 body, 0 lenses, >=1 pills (resting tab bar / segmented)
//   GLASS_SLIDER   0 bodies, 1 slider thumb, 0 pills
//   GLASS_SWITCH   0 bodies, 1 switch toggle thumb, 0 pills
//   GLASS_BAR      1 body, 1 non-thumb lens, >=0 pills (lifted tab bar / segmented)
//   GLASS_MULTI    0 or >1 bodies, 0 lenses, 0 pills (groups, split toolbars, morphing menus)
//   GLASS_PICKER   1 live compositor track, optional lifted capsule and pills
//   GLASS_EXTENDED general fallback
//
// Functions keep a single return and set every out parameter up front. With early returns in
// `shapeDistance`, D3D11's compiler (FXC) emits bytecode its own validator rejects (X8000), and
// ANGLE then compiles the variant up to three times and keeps an unoptimized one. Textures have
// no mips, so textureLod reads what texture would, without gradients inside the branches.
//
// Output is premultiplied. Inside glass it is opaque; outside, shadows and the outline are
// black with the alpha that darkens whatever is behind by the right amount, so the canvas can
// sit over the live page.
precision highp float;
precision highp int;

#ifdef GLASS_COMPACT_BAR
#define GLASS_PILLS
float lensSelection = 0.0;
vec2 lensLabelAt;
#endif

out vec4 outColor;

uniform vec4 uFragToLocal;
// local to the backdrop's uv and to the frost's uv: uv = local * xy + zw
uniform vec4 uLocalToBackdrop;
uniform vec4 uLocalToFrost;
// local CSS px per output pixel, the width of the anti-aliasing ramp
uniform float uPixel;

uniform sampler2D uBackdrop;
uniform sampler2D uFrost;
uniform int uFrosted;
// 1 / the gamma the frost was averaged in
uniform float uInvFrostGamma;

uniform sampler2D uLabels;
uniform int uLabeled; // 0 none, 1 native colors, 2 moving selection accent, -1 selection without labels
uniform vec4 uSelectionColor;
uniform vec4 uLabelMap;

const int MAX_SHAPES = 8;
uniform int uBodyEnd;
uniform int uLensEnd;
uniform int uLensKind; // 0 other lens, 1 slider, 2 switch, 3 tab
uniform int uPillEnd;
// center, half size
uniform vec4 uBox[MAX_SHAPES];
// clockwise from the top left
uniform vec4 uRadii[MAX_SHAPES];
// precomputed axis split coordinates per shape: (splitLeft, splitRight, splitTop, splitBottom)
uniform vec4 uSplits[MAX_SHAPES];
// lift, magnify, alpha, merge radius with the shapes before it in its group
uniform vec4 uShape[MAX_SHAPES];
// straight RGBA, alpha 0 for none
uniform vec4 uShapeTint[MAX_SHAPES];
uniform float uShapeLight[MAX_SHAPES];
// 0 for circular corners, 1 for continuous ones
uniform float uSmoothing[MAX_SHAPES];

// 1 for dark glass, then the rim's bend: depth it runs (CSS px), inward pull at the edge as a
// share of the corner radius, and the falloff's power
uniform vec4 uOptics;
// The rim's red/blue split, the dimming layer between the backdrop and the glass (0..1, clear
// glass over bright content), and the shadow's alpha
uniform vec3 uParams;
// The face's tone on luma: lift, gain, curve, saturation
uniform vec4 uFace;
// Lighting: specular rims, sheen, hairline on the flanks, hairline kept at top and bottom
uniform vec4 uLighting;
// Frosted glass's sharp share: in the middle, and added towards the rim
uniform vec2 uSharp;
// The light: its axis on screen (y down) and the strength of specular glass's highlight (0: none)
uniform vec2 uLight;
uniform vec4 uTint;
// x, y, sigma, spread
uniform vec4 uShadow;
uniform float uOpacity;

// The iOS system recipe (core/system.ts). x: 0 when off, else 1 + how much of a panel it is;
// then how much of the wide blur replaces lighter, darker and all detail.
uniform vec4 uSystem;
// white, black, saturation, fill
uniform vec4 uSystemFace;
// highlight shade, bleed, inset shade, tint cover
uniform vec4 uSystemEdge;
// 1 dark, 0 light, and between while an adaptive surface flips
uniform float uSystemDark;
// A narrow blur of the backdrop: the detail a panel lets through. Read only when uSystem.x > 1.
uniform sampler2D uSoft;
uniform vec4 uLocalToSoft;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

struct Field {
  float d;
  vec2 n;
  vec2 c;
  vec2 h;
  // the corner radius where the point is
  float r;
  float alpha;
  float lift;
  float magnify;
  float light;
  vec4 tint;
};

// Continuous corners: a squircle at smoothing 0.8125. A corner of radius r keeps a circular arc around its middle
// and eases into each edge over a transition that reaches (1 + s) r from the corner along that
// edge. A side that is too short for its full reach gives up smoothing on that side only, so a
// capsule's ends stay a half circle while its long sides still ease in (its shoulders).
//
// The curve is drawn in polar form around the arc's centre C (r in from both edges): rho = r on
// the arc, and over a transition a cubic Hermite from the arc to the edge's tangent line, plus
// two terms fitted to the Bezier transition (within 0.03% of r for any smoothing up to 0.8125).
const float SQUIRCLE = 0.8125;
const float HALF_PI = 1.5707963;
// The transition's terms below at s = SQUIRCLE, the smoothing of nearly every corner.
const float SQUIRCLE_PA = 0.932660263;
const float SQUIRCLE_INV_SPAN = 0.757316094;
const float SQUIRCLE_ROOT = 1.28847051;
const float SQUIRCLE_M1 = 1.38235843;
const float SQUIRCLE_K1 = -0.0616609565;
const float SQUIRCLE_K2 = 0.5811269;

// A transition of smoothing s, at polar angle psi from the edge's own axis: rho / r and its
// derivative with psi. psi runs from the arc's end (pi/2 - pi/4 s) to the edge (pi/2 + atan s).
vec2 transition(float s, float psi) {
  bool squircle = abs(s - SQUIRCLE) < 1e-6;
  float pa = squircle ? SQUIRCLE_PA : HALF_PI - 0.7853982 * s;
  vec2 result = vec2(1.0, 0.0);
  if (s >= 1e-3 && psi > pa) {
    float invSpan, root, m1, k1, k2;
    if (squircle) {
      invSpan = SQUIRCLE_INV_SPAN;
      root = SQUIRCLE_ROOT;
      m1 = SQUIRCLE_M1;
      k1 = SQUIRCLE_K1;
      k2 = SQUIRCLE_K2;
    } else {
      float span = HALF_PI + atan(s) - pa;
      invSpan = 1.0 / span;
      root = sqrt(1.0 + s * s);
      m1 = s * root * span;
      float s2 = s * s;
      k1 = s2 * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
      k2 = s2 * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
    }
    float u = clamp((psi - pa) * invSpan, 0.0, 1.0);
    float u2 = u * u;
    float v = 1.0 - u;
    float rootMinus1 = root - 1.0;
    float hermite = 1.0 + u2 * ((3.0 - 2.0 * u) * rootMinus1 + (u - 1.0) * m1);
    float dHermite = u * (6.0 * v * rootMinus1 + (3.0 * u - 2.0) * m1);
    float bump = u2 * v * v;
    float dBump = 2.0 * u * v * v - 2.0 * u2 * v;
    float value = hermite + k1 * bump + k2 * bump * u;
    float slope = dHermite + k1 * dBump + k2 * (dBump * u + bump);
    result = vec2(value, slope * invSpan);
  }
  return result;
}

// Where a point lies against shape i: in the frame of the corner that owns it (q: the point
// measured from that corner's arc centre, r in from both edges), with the corner's smoothing
// along each of its edges.
struct Corner {
  vec2 q;
  vec2 side;
  float r;
  float sTop;
  float sSide;
  float edge;
  float span;
  // Field.r: the radius of the corner on the point's side of the centre
  float quadrant;
};

Corner cornerOf(int i, vec2 p) {
  vec4 box = uBox[i];
  vec2 rel = p - box.xy;
  vec2 h = box.zw;
  vec4 radii = uRadii[i];
  vec4 splits = uSplits[i];
  // Each corner owns the part of the shape nearest it. Splits are precomputed per shape on the
  // CPU (0 on all sides for equal nonzero radii, proportional otherwise).
  float splitY = rel.x < 0.0 ? splits.x : splits.y;
  bool top = rel.y < splitY;
  float splitX = top ? splits.z : splits.w;
  bool left = rel.x < splitX;
  float r = left ? (top ? radii.x : radii.w) : (top ? radii.y : radii.z);
  float shareY = top ? splitY + h.y : h.y - splitY;
  float shareX = left ? splitX + h.x : h.x - splitX;
  Corner c;
  c.r = min(r, min(shareX, shareY));
  float qr = rel.x < 0.0 ? (rel.y < 0.0 ? radii.x : radii.w) : (rel.y < 0.0 ? radii.y : radii.z);
  c.quadrant = min(qr, min(h.x, h.y));
  float most = SQUIRCLE * clamp(uSmoothing[i], 0.0, 1.0);
  // Smoothing along the horizontal edge (it eases into the top or bottom) and the vertical one.
  c.sTop = c.r > 1e-3 ? clamp(shareX / c.r - 1.0, 0.0, most) : 0.0;
  c.sSide = c.r > 1e-3 ? clamp(shareY / c.r - 1.0, 0.0, most) : 0.0;
  // Measured from the owning corner, not mirrored about the middle: a corner's region can
  // reach past the middle when it is the larger of the two on its side.
  c.side = vec2(left ? -1.0 : 1.0, top ? -1.0 : 1.0);
  c.q = rel * c.side - (h - c.r);
  c.edge = max(c.q.x, c.q.y) - c.r;
  c.span = length(c.q);
  return c;
}

// The corner lies between the rays (1, -sSide) and (-sTop, 1).
bool inCurve(Corner c) {
  return c.r > 1e-3 && c.span > 1e-4 && c.q.y >= -c.sSide * c.q.x && c.q.x >= -c.sTop * c.q.y;
}

// Circular on both sides, the curve is the arc itself: rho = r, no slope.
bool circular(Corner c) {
  return c.sTop < 1e-3 && c.sSide < 1e-3;
}

// The curve in polar form around the arc's centre, at the point: rho and its slope relative to rho.
vec2 curveAt(Corner c) {
  float phi = atan(c.q.y, c.q.x);
  // The top's transition is measured from the x axis, the side's (mirrored) from the y axis.
  bool useTop = phi > 0.7853982;
  vec2 shape = transition(useTop ? c.sTop : c.sSide, useTop ? phi : HALF_PI - phi);
  return vec2(c.r * shape.x, (useTop ? shape.y : -shape.y) / shape.x);
}

// Signed distance to shape i, the outward normal of its nearest edge, and the corner radius on
// the point's side (Field.r). Exact along the straight edges; in a corner, the distance to the
// curve along its normal, to first order, and never deeper than the nearest edge's line.
float shapeDistance(int i, vec2 p, out vec2 normal, out float radius) {
  Corner c = cornerOf(i, p);
  radius = c.quadrant;
  normal = vec2(0.0, -1.0);
  float d = c.edge;
  if (inCurve(c)) {
    vec2 u = c.q / c.span;
    if (circular(c)) {
      normal = u * c.side;
      d = max(c.span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      float invStretch = inversesqrt(1.0 + curve.y * curve.y);
      normal = (u - curve.y * vec2(-u.y, u.x)) * invStretch * c.side;
      d = max((c.span - curve.x) * invStretch, c.edge);
    }
  } else if (max(c.q.x, c.q.y) > 0.0) {
    // Beside one straight edge.
    normal = (c.q.x > c.q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * c.side;
  } else {
    // Along the straight edges, lean towards every edge that is nearly as close, so the bend
    // turns smoothly around tight corners instead of folding along the diagonal.
    vec2 w = exp((c.q - max(c.q.x, c.q.y)) / max(uOptics.y * 0.35, 1.0));
    normal = normalize(w * c.side);
  }
  return d;
}

// The same distance as shapeDistance, without the normal.
float shapeDistanceOnly(int i, vec2 p) {
  Corner c = cornerOf(i, p);
  float d = c.edge;
  if (inCurve(c)) {
    if (circular(c)) {
      d = max(c.span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      d = max((c.span - curve.x) * inversesqrt(1.0 + curve.y * curve.y), c.edge);
    }
  }
  return d;
}

Field fieldWithStyle(int i, float d, vec2 normal, float radius) {
  Field f;
  f.d = d;
  f.n = normal;
  f.r = radius;
  f.c = uBox[i].xy;
  f.h = uBox[i].zw;
  f.lift = uShape[i].x;
  f.magnify = uShape[i].y;
  f.alpha = uShape[i].z;
  f.light = uShapeLight[i];
  f.tint = uShapeTint[i];
  return f;
}

Field shapeField(int i, vec2 p) {
  vec2 normal;
  float radius;
  float d = shapeDistance(i, p, normal, radius);
  return fieldWithStyle(i, d, normal, radius);
}

#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Polynomial smooth-min. Every attribute blends with the same share, so the refraction of
// the melted shape stays continuous where two shapes meet.
float shareOf(float a, float b, float k) {
  return k > 1e-3 ? clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0) : (a <= b ? 1.0 : 0.0);
}

// A group is never empty (to > from). Keeping a single shapeField call site avoids duplicating
// the corner SDF twice in HLSL/FXC, which halves shader compile time.
Field groupField(int from, int to, vec2 p) {
  Field a;
  a.d = 1e6;
  a.n = vec2(0.0, -1.0);
  a.c = vec2(0.0);
  a.h = vec2(1.0);
  a.r = 0.0;
  a.alpha = 0.0;
  a.lift = 0.0;
  a.magnify = 1.0;
  a.light = 0.0;
  a.tint = vec4(0.0);
  for (int i = from; i < to; i += 1) {
    Field b = shapeField(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a.d, b.d, k);
      a.d = mix(b.d, a.d, s) - k * s * (1.0 - s);
      a.n = mix(b.n, a.n, s);
      a.c = mix(b.c, a.c, s);
      a.h = mix(b.h, a.h, s);
      a.r = mix(b.r, a.r, s);
      a.alpha = mix(b.alpha, a.alpha, s);
      a.lift = mix(b.lift, a.lift, s);
      a.magnify = mix(b.magnify, a.magnify, s);
      a.light = mix(b.light, a.light, s);
      a.tint = mix(b.tint, a.tint, s);
    }
  }
  float length2 = dot(a.n, a.n);
  a.n = length2 > 1e-8 ? a.n * inversesqrt(length2) : vec2(0.0, -1.0);
  return a;
}

float groupDistance(int from, int to, vec2 p) {
  float a = 1e6;
  for (int i = from; i < to; i += 1) {
    float b = shapeDistanceOnly(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a, b, k);
      a = mix(b, a, s) - k * s * (1.0 - s);
    }
  }
  return a;
}
#endif

float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float e = 1.0 - 1.0 / (t * t * t * t);
  return 0.5 * (1.0 + sign(x) * e);
}

float coverage(float d) {
  // A soft pixel footprint in local units, including at fractional display scales.
  return 1.0 - smoothstep(-0.8 * uPixel, 0.8 * uPixel, d);
}

// Coverage of a thin stroke that fades from the boundary toward positive d. Average
// three nested strokes to approximate a smoothstep falloff across its width. Subtract
// the same silhouette each time so the stroke never overlaps the opposite side.
float rimCoverage(float d, float width) {
  float stroke = 0.0;
  if (d > -0.8 * uPixel && d < width + 0.8 * uPixel) {
    float inner = coverage(d - width * 0.173);
    float middle = coverage(d - width * 0.5);
    float outer = coverage(d - width * 0.827);
    stroke = max((7.0 * (inner + outer) + 16.0 * middle) / 30.0 - coverage(d), 0.0);
  }
  return stroke;
}

vec3 sharpAt(vec2 local) {
  return textureLod(uBackdrop, local * uLocalToBackdrop.xy + uLocalToBackdrop.zw, 0.0).rgb;
}

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
// The frost as stored, in its averaging gamma.
vec3 frostAt(vec2 local) {
  return textureLod(uFrost, local * uLocalToFrost.xy + uLocalToFrost.zw, 0.0).rgb;
}

vec3 behindAt(vec2 local) {
  vec3 seen;
  if (uFrosted == 1) seen = pow(frostAt(local), vec3(uInvFrostGamma));
  else seen = sharpAt(local);
  return seen;
}

// The face's tone: a milky lift of the darks and a gain on luma, then saturation around the
// toned luma. Clear glass is the identity.
vec3 face(vec3 seen) {
  if (uFace.x == 0.0) return seen; // Clear glass.
  float l = dot(seen, LUMA);
  // iOS dark has a soft ceiling. Beyond its peak keep highlights level.
  float level = uFace.z > 0.0 && 2.0 * uFace.z > uFace.y ? min(l, uFace.y / (2.0 * uFace.z)) : l;
  float tl = uFace.x + level * (uFace.y - uFace.z * level);
  // Recover subtle colors lost to frost, easing off on vivid pixels before channels clip.
  float chroma = max(max(seen.r, seen.g), seen.b) - min(min(seen.r, seen.g), seen.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  return clamp(vec3(tl) + (seen - vec3(l)) * saturation, 0.0, 1.0);
}

// Colored glass keeps some of the light and dark of what is behind it.
vec3 tinted(vec3 seen, vec4 tint) {
  float l = dot(seen, LUMA);
  return mix(seen, clamp(tint.rgb * (0.75 + 0.5 * l), 0.0, 1.0), tint.a);
}
#endif

// The light comes from straight above (y is down); specular glass turns the same highlights to
// `uLight`, so they slide around the rim toward the pointer and stay exactly as subtle.
const vec2 LIGHT_AXIS = vec2(0.0, -1.0);
const float BEVEL = 1.2;
const float SHADE_DEPTH = 18.0;
const float SHEEN_DEPTH = 6.0;
const float SHADE = 0.019;
const float HAIRLINE_WIDTH = 0.85;

// The lighting on the face: a faint shade inside the lit edge and along the flanks, a sheen
// screen-blended just inside the top and bottom, and two thin specular rims on the bevel.
vec3 finish(vec3 seen, vec2 n, float d) {
  if (d > -SHADE_DEPTH) {
    float within = max(-d, 0.0);
    float facing = dot(n, uLight.xy);
    float alignment = abs(facing);
    // Only one of the opposing lights contributes at a time.
    float shine = alignment * alignment * alignment;
    float flank = 1.0 - alignment;
    float bump = smoothstep(0.0, 7.0, within) * (1.0 - smoothstep(7.0, SHADE_DEPTH, within));
    float flankBand = 1.0 - smoothstep(5.0, 17.0, within);
    seen *= 1.0 - (SHADE * max(facing, 0.0) * bump + SHADE * flank * flankBand);
    // The caller multiplies by face coverage. Keep the highlight's weight relative to
    // the covered part of the pixel. 0.85 gives the same area as the old cos^3 bevel.
    float bevel = rimCoverage(-d, 0.85 * BEVEL) / max(coverage(d), 1e-4);
    float gleam = uLighting.x * shine * bevel;
    float carried = 1.0 - clamp(within / SHEEN_DEPTH, 0.0, 1.0);
    float sheen = uLighting.y * shine * carried;
    seen += (1.0 - seen) * sheen;
    seen = min(seen + gleam, vec3(1.0));
  }
  return seen;
}

// Darken only the part of the pixel occupied by the outer hairline. Bound the opacity
// before weighting it, so shades near black cannot turn a sliver into a solid dot.
float hairline(vec2 p, vec2 n, float d) {
  float band = rimCoverage(d, HAIRLINE_WIDTH);
  float dark = 0.0;
  if (band > 0.0) {
    float flank = 1.0 - abs(dot(n, LIGHT_AXIS));
    float strength = uLighting.z * mix(uLighting.w, 1.0, flank);
    float luma = dot(sharpAt(p), LUMA);
    dark = band * min(strength / max(luma, 0.35), 0.9);
  }
  return dark;
}

// How far the rim pulls a point inward, at `within` px inside an edge of corner radius `radius`.
float rimPull(float within, float radius) {
  float band = clamp(uOptics.y, 1.0, radius);
  float depth = clamp(within / band, 0.0, 1.0);
  // Past the band the pull is pow(0, falloff) = 0 (falloff >= 0.5): the whole interior.
  return depth < 1.0 ? radius * uOptics.z * pow(1.0 - depth, uOptics.w) : 0.0;
}

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
// iOS regular glass. The recipe, its values and the shape of its bend, inset and rim are ported
// from UiUi and IPR (https://github.com/ktiays/UiUi, MIT, (c) 2025-2026 ktiays), then tuned
// against iOS 27. See NOTICE.
const float SYSTEM_BEND_DEPTH = 20.0;
// How deep the inset shade reaches.
const float SYSTEM_EDGE_DEPTH = 22.0;

// A circular bevel's bend: 1 at the edge, 0 from `depth` px inward.
float bevel(float within, float depth) {
  float u = clamp(within / depth, 0.0, 1.0);
  return 1.0 - sqrt(max(u * (2.0 - u), 0.0));
}

vec3 systemTone(vec3 seen, vec4 tone) {
  float l = dot(seen, LUMA);
  return mix(vec3(tone.y + (tone.x - tone.y) * l) + (seen - l) * tone.z, vec3(1.0), tone.w);
}

// The face at one point. Only the detail bends (`bent`); the wide blur behind it stays put.
vec3 systemFace(vec2 at, vec2 bent) {
  // Even a small panel's detail is mostly soft: sharp grain showing through looks dirty.
  float sharp = 2.0 - uSystem.x;
  sharp *= sharp;
  sharp *= sharp;
  vec3 haze = frostAt(at);
  vec3 seen = vec3(0.0);
  if (sharp > 0.02) seen = sharpAt(bent);
  if (sharp < 1.0) {
    vec3 soft = textureLod(uSoft, bent * uLocalToSoft.xy + uLocalToSoft.zw, 0.0).rgb;
    seen = sharp > 0.02 ? mix(soft, seen, sharp) : soft;
  }
  vec3 body = uSystem.y * min(seen, haze) + uSystem.z * max(seen, haze) + (1.0 - uSystem.y - uSystem.z) * seen;
  body = mix(body, haze, uSystem.w);
  // Hold bright content down before toning it, so white behind dark glass stays readable.
  body = systemTone(body * (1.0 - uParams.y) * (1.0 - uSystemEdge.x * dot(body, LUMA)), uSystemFace);
  if (uSystemEdge.y > 0.0) {
    vec4 tone = mix(vec4(1.0, 0.9, 1.2, 0.0), vec4(0.5, 0.125, 1.0, 0.0), uSystemDark);
    float l = clamp(dot(body, LUMA), 0.0, 1.0);
    float weight = mix(l, 1.0 - l, uSystemDark);
    body = mix(body, systemTone(haze, tone), weight * weight * weight * uSystemEdge.y);
  }
  // The system's tint lays a flat layer over the finished glass.
  body = mix(body, vec3(mix(1.0, 0.125, uSystemDark)), uSystemEdge.w);
  return clamp(body, 0.0, 1.0);
}

vec3 systemEdge(vec3 seen, vec2 n, float d, float size) {
  float depth = -d;
  if (depth < SYSTEM_EDGE_DEPTH) {
    // A band of shade cast 8 px down from the edge, so it shows inside the top and the shoulders.
    float fallen = d - 8.0 * n.y;
    float band = gaussianEdge((fallen + 4.0) / 5.0) - gaussianEdge(fallen / 5.0);
    seen *= 1.0 - uSystemEdge.z * clamp(band, 0.0, 1.0);
  }
  if (depth < 1.0 + uPixel) {
    // Light from above and below wraps a little further around larger glass.
    float spread = cos(radians(80.0 + 10.0 * clamp((size - 96.0) / 96.0, 0.0, 1.0)));
    float lobe = clamp((abs(dot(n, uLight)) - spread) / (1.0 - spread), 0.0, 1.0);
    float t = clamp(depth, 0.0, 1.0);
    float curve = t < 1.0 ? 1.0 - 0.75 * t : 0.0;
    float within = coverage(depth - 1.0);
    // The highlight is a brighter, more vivid copy of the glass, not plain white.
    vec3 vivid = clamp(1.1765 * seen - 0.2645 * dot(seen, LUMA) + 0.147, 0.0, 1.0);
    seen = mix(seen, vivid, lobe * curve * within);
  }
  return seen;
}

vec3 systemBody(vec2 p, Field f, vec2 at) {
  float size = 2.0 * max(min(f.h.x, f.h.y), 0.5);
  float within = max(-f.d, 0.0);
  float panel = uSystem.x - 1.0;
  vec2 n = f.n;
  if (panel > 0.0) {
    // Panels bend partly towards their middle, which rounds the image under long edges.
    vec2 rel = (p - f.c) * vec2(1.0, f.h.x / max(f.h.y, 1e-3));
    vec2 oval = n + rel * inversesqrt(max(dot(rel, rel), 1e-6)) * min(panel * 4.0, 1.0);
    n = oval * inversesqrt(max(dot(oval, oval), 1e-6));
  }
  vec2 bend = n * (min(size * 0.5, 60.0) * bevel(within, min(size * 0.25, SYSTEM_BEND_DEPTH)));
  return systemFace(at, at - bend);
}

// A raised tab transmits a little fine detail even on heavily frosted bars.
float sharpShare(float rim, float tabLift) {
  return clamp(uSharp.x + uSharp.y * rim, 0.08 * tabLift, 1.0);
}

vec3 plainBody(vec2 p, Field f, float tabLift) {
  float within = max(-f.d, 0.0);
  float radius = max(min(f.r, min(f.h.x, f.h.y)), 1.0);
  float pull = rimPull(within, radius);
  float spread = uParams.x * pull / max(radius * uOptics.z, 1e-3);
  vec2 shift = -f.n * pull;
  vec2 at = f.c + (p - f.c) / max(f.magnify, 1e-3);
  vec2 green = at + shift;
  vec2 red = at + shift * (1.0 - spread);
  vec2 blue = at + shift * (1.0 + spread);
  vec3 seen;
  if (spread <= 1e-3) {
    seen = behindAt(green);
  } else if (uFrosted == 1) {
    seen = pow(vec3(frostAt(red).r, frostAt(green).g, frostAt(blue).b), vec3(uInvFrostGamma));
  } else {
    seen = vec3(sharpAt(red).r, sharpAt(green).g, sharpAt(blue).b);
  }
  if (uFrosted == 1) {
    // Part of the sharp backdrop shows through the frost, most at the rim, so the bend reads.
    float rim = pull / max(radius * uOptics.z, 1e-3);
    float share = sharpShare(rim, tabLift);
    if (share > 1e-3) {
      vec3 sharp = spread > 1e-3
        ? vec3(sharpAt(red).r, sharpAt(green).g, sharpAt(blue).b)
        : sharpAt(green);
      seen = mix(seen, sharp, share);
    }
  }
  return face(seen * (1.0 - uParams.y));
}

vec3 bodyColor(vec2 p, Field f, float tabLift) {
  bool system = uSystem.x > 0.0;
  vec3 seen;
  if (system) seen = systemBody(p, f, f.c + (p - f.c) / max(f.magnify, 1e-3));
  else seen = plainBody(p, f, tabLift);
  if (uTint.a > 0.0) seen = tinted(seen, uTint);
  if (f.tint.a > 0.0) seen = tinted(seen, f.tint);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  vec3 lit;
  if (system) lit = systemEdge(seen, f.n, f.d, 2.0 * min(f.h.x, f.h.y));
  else lit = finish(seen, f.n, f.d);
  // The lens compresses the bar's hairline into a much smaller footprint.
  return mix(lit, seen, 0.22 * tabLift);
}

#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED) || defined(GLASS_PICKER)
vec4 pillsAt(vec2 p, out float selected) {
  selected = 0.0;
  vec4 sum = vec4(0.0);
#if defined(GLASS_PILLS) && !defined(GLASS_COMPACT_BAR)
  const int firstPill = 1;
#else
  int firstPill = uLensEnd;
#endif
  for (int i = firstPill; i < uPillEnd; i += 1) {
    float mask = coverage(shapeDistanceOnly(i, p));
    float c = mask * uShape[i].z;
    if (c <= 0.0) continue;
    // A hover pill, when present, precedes the selection. Only the selection
    // changes the ink. Its mask remains solid during the glass handoff.
    if (i == uPillEnd - 1) selected = mask;
    vec4 tint = uShapeTint[i].a > 0.0 ? uShapeTint[i] : (uOptics.x > 0.5 ? vec4(1.0, 1.0, 1.0, 0.12) : vec4(0.0, 0.0, 0.0, 0.075));
#ifdef GLASS_PICKER
    // The composited track already contains its frost. Apply the adaptive
    // dimming layer only to an untinted, recessed light selection.
    if (uShapeTint[i].a == 0.0 && uOptics.x < 0.5) tint.a += uParams.y;
#endif
    // The same ink whether the bar's labels are in the glass or on the page, which can change hands.
    if ((uLabeled == 2 || uLabeled < 0) && uShapeTint[i].a == 0.0 && uOptics.x > 0.5)
      tint = vec4(0.0, 0.0, 0.0, 0.34);
    // On light glass the pill is a touch lighter at the top, like a lit groove.
    float lift = uOptics.x > 0.5 || uShapeTint[i].a == 1.0 ? 1.0 : 1.0 + 0.17 * clamp(-(p.y - uBox[i].y) / max(uBox[i].w, 1.0), -1.0, 1.0);
    vec4 ink = vec4(clamp(tint.rgb * lift, 0.0, 1.0) * tint.a, tint.a) * c;
    sum = ink + sum * (1.0 - ink.a);
  }
  return sum;
}
#endif

vec3 labelOver(vec3 body, vec4 label, float selected) {
  if (uLabeled == 2) {
    vec3 ink = uSelectionColor.rgb;
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    label.rgb = mix(label.rgb, ink * label.a, selected * uSelectionColor.a);
  }
  return label.rgb + body * (1.0 - label.a);
}

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED) || defined(GLASS_COMPACT_BAR)
// Use the same capsule as the dispersion pass, including during stretch.
vec2 capsuleRadial(vec2 p, vec4 box) {
  vec2 rel = p - box.xy;
  vec2 spine = box.zw - min(box.z, box.w);
  return rel - clamp(rel, -spine, spine);
}

// The nearer label has its own magnification. This ray is for the bar
// behind it: a circular profile turns back sharply in the outer tenth.
vec2 tabRay(vec2 p, vec2 image, vec2 n, float within, float size, out float spread) {
  float depth = clamp((within / size - 0.003) * 10.0, 0.0, 1.0);
  float curve = 1.0 - sqrt(depth * (2.0 - depth));
  float shoulder = 1.0 - smoothstep(0.10 * size, 0.24 * size, within);
  spread = 0.05 + 0.75 * uPixel * curve;
  return mix(image, p, shoulder) + n * size * (0.032 * shoulder - 0.15 * curve);
}
#endif

#ifndef GLASS_PICKER
vec4 groundAt(vec2 p, bool includeLabels, float spread, float tabLift) {
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (uBodyEnd <= 0) return vec4(0.0);
#endif
  vec3 body = vec3(0.0);
  float cover = 0.0;
  float dark = 0.0;
  // A lone body's distance is never less than how far the point is outside its box.
  vec2 outBox = abs(p - uBox[0].xy) - uBox[0].zw;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS)
  // Deep inside an opaque lone body (clear of all corner transitions, rim pull, shade depth, and
  // AA ramp): distance is strictly <= -safeD, so cover = 1, hairline = 0, shadow is occluded,
  // rimPull = 0, and finish is identity. Skip SDF, normal, rimPull, hairline, and finish.
  vec2 inBox = -outBox;
  float safeD = max(max(SHADE_DEPTH, uSystem.x > 0.0 ? SYSTEM_EDGE_DEPTH : uOptics.y), 0.8 * uPixel) + 0.0625;
  if (uShape[0].z >= 1.0 && min(inBox.x, inBox.y) > safeD) {
    float rMax = max(max(uRadii[0].x, uRadii[0].y), max(uRadii[0].z, uRadii[0].w));
    float reach = rMax * (1.0 + SQUIRCLE);
    if ((inBox.x > rMax && inBox.y > rMax) || inBox.x > reach || inBox.y > reach) {
      vec2 at = uBox[0].xy + (p - uBox[0].xy) / max(uShape[0].y, 1e-3);
      if (uSystem.x > 0.0) {
        body = systemFace(at, at);
      } else {
        body = behindAt(at);
        if (uFrosted == 1) {
          float share = sharpShare(0.0, tabLift);
          if (share > 1e-3) body = mix(body, sharpAt(at), share);
        }
        body = face(body * (1.0 - uParams.y));
      }
      if (uTint.a > 0.0) body = tinted(body, uTint);
      if (uShapeTint[0].a > 0.0) body = tinted(body, uShapeTint[0]);
      body += (1.0 - body) * uShapeLight[0] * (uOptics.x > 0.5 ? 0.18 : 0.3);
      cover = 1.0;
    }
  }
#endif
  if (cover <= 0.0) {
    Field f = Field(1e6, vec2(0.0, -1.0), vec2(0.0), vec2(1.0), 0.0, 0.0, 0.0, 1.0, 0.0, vec4(0.0));
    // Beyond the hairline and the refracted footprint only the shadow remains.
    float reach = HAIRLINE_WIDTH + 2.0 * uPixel + spread + 0.0625;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
    bool outsideLone = max(outBox.x, outBox.y) > reach;
#else
    bool outsideLone = uBodyEnd == 1 && max(outBox.x, outBox.y) > reach;
#endif
    if (outsideLone) {
      f.alpha = uShape[0].z;
    } else {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      f = shapeField(0, p);
#else
      f = groupField(0, uBodyEnd, p);
#endif
      // A refracted ray covers a wider footprint on the underlying bar. Fade
      // its silhouette across that footprint to avoid a hard RGB contour.
      float footprint = 0.8 * uPixel + spread;
      cover = (1.0 - smoothstep(-footprint, footprint, f.d)) * f.alpha;
      dark = hairline(p, f.n, f.d) * f.alpha * (uPixel / (uPixel + spread));
    }
    if (uParams.z > 0.0 && cover < 1.0) {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      float castDistance = shapeDistanceOnly(0, p - uShadow.xy) - uShadow.w;
#else
      float castDistance = groupDistance(0, uBodyEnd, p - uShadow.xy) - uShadow.w;
#endif
      float shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
      // The shadow fills the remaining area outside both the face and the hairline.
      dark += (1.0 - cover - dark) * uParams.z * shade * f.alpha;
    }
    if (cover > 0.0) body = bodyColor(p, f, tabLift);
  }
  if (cover > 0.0) {
    float selected = 0.0;
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    vec4 pill = pillsAt(p, selected);
    body = pill.rgb + body * (1.0 - pill.a);
#ifdef GLASS_COMPACT_BAR
    selected = max(selected, lensSelection);
#endif
#endif
    if (includeLabels && uLabeled > 0) {
#ifdef GLASS_COMPACT_BAR
      vec2 labelAt = lensLabelAt;
#else
      vec2 labelAt = p;
#endif
      vec4 label = textureLod(uLabels, labelAt * uLabelMap.xy + uLabelMap.zw, 0.0);
      body = labelOver(body, label, selected);
    }
  }
  return vec4(body * cover, cover + dark);
}
#endif
#endif

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH) || defined(GLASS_EXTENDED)
// On a thumb the whole face catches light. Keep saturated fills vivid through
// the glass, with a soft band of shade under the lit shoulder and at the ends.
vec3 thumbFace(vec3 seen, Field f, float depth, bool toggle) {
  float facing = dot(f.n, uLight);
  float flank = 1.0 - abs(facing);
  float shoulder = smoothstep(0.0, 0.5, depth) * (1.0 - smoothstep(0.5, 0.94, depth));
  float shade = max(facing, 0.0) * shoulder;
  float ends = flank * (1.0 - smoothstep(0.16, 0.56, depth));
  vec3 chroma = seen - dot(seen, LUMA);
  seen = mix(seen, vec3(1.0), 0.1) + 0.1 * chroma;
  float shoulderShade = toggle ? 0.16 : 0.05;
  if (toggle) {
    // Let dark backdrops keep their reflected light between the rail and rim.
    shade *= smoothstep(0.08, 0.26, dot(seen, LUMA));
    ends *= 1.35;
  }
  seen = min(seen, vec3(1.0)) * (1.0 - shoulderShade * shade - mix(0.07, 0.145, uOptics.x) * ends);
  return max(seen - 0.032 * shade, vec3(0.0));
}
#endif

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
vec4 composeThumb(vec2 p) {
#ifdef GLASS_SWITCH
  const bool toggle = true;
#else
  const bool toggle = false;
#endif
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;
  float fit = 0.25;
  float lift = 0.0;
  float shade = 0.0;

  bool skipLoneResting = false;
  if (uShape[0].x <= 0.0) {
    vec2 outLens = abs(p - uBox[0].xy) - uBox[0].zw;
    skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
  }
  if (!skipLoneResting) {
    f = shapeField(0, p);
    // The hairline sits within the measured diameter.
    f.d += 0.5;
    cover = coverage(f.d) * f.alpha;
    halfMin = max(min(f.h.x, f.h.y), 1.0);
    // Lens numbers are tuned for a lens about 84 px tall and scale with it.
    fit = clamp(halfMin / 42.0, 0.25, 1.5);
    lift = clamp(f.lift, 0.0, 1.0);
  }

  if (lift > 0.0 && cover < 1.0) {
    float sigma = 9.0 * fit;
    float drop = shapeDistanceOnly(0, p - vec2(0.0, 19.0 * fit));
    float width = min(15.0 * fit, halfMin * 0.9);
    float ring = gaussianEdge((drop + width) / sigma) - gaussianEdge(drop / sigma);
    float strength = mix(0.13, 0.33, uOptics.x);
    shade = clamp(strength * lift * f.alpha * ring * (1.0 - cover), 0.0, 1.0);
    float weight = 1.45 + 0.6 * abs(f.n.y);
    shade += min(weight * hairline(p, f.n, f.d), 0.95) * f.alpha * (1.0 - shade);
  }

  vec4 result = vec4(0.0, 0.0, 0.0, shade);
  if (cover <= 0.0) return result;

  float within = max(-f.d, 0.0);
  float size = 2.0 * halfMin;
  vec3 seen = vec3(0.0);
  if (f.tint.a < 1.0) {
    // At rest a thumb bends like the body; lifted it bends like a lens, hard and only at the
    // very rim, with color fringes there.
    float bodyPull = rimPull(within, max(min(f.r, halfMin), 1.0));
    vec2 bodyShift = -f.n * bodyPull;
    float lensBand = max((toggle ? 0.1 : 0.16) * size, 1.0);
    float t = clamp(within / lensBand, 0.0, 1.0);
    float lensCurve = 1.0 - sqrt(max(t * (2.0 - t), 0.0));
    vec2 lensShift = -f.n * 0.26 * size * lensCurve;
    float dispersion = 0.03 * size * lensCurve * lensCurve;
    if (toggle) {
      // At the shoulders the track pinches inward. Ease back to the original
      // sample at the boundary, where the rails meet the undistorted track.
      float depth = clamp(within / halfMin, 0.0, 1.0);
      float enter = smoothstep(0.0, 0.31, depth);
      float bend = (1.0 - depth) * (1.0 - depth);
      lensShift = f.n * vec2(0.44, 0.34) * size * bend;
      // The long axis also contracts through the centre. This keeps the end
      // of the track round where the glass normal points straight up or down.
      lensShift.x += 0.18 * (p.x - f.c.x);
      lensShift *= enter;
    }
    vec2 shift = mix(bodyShift, lensShift, lift);
    float split = mix(uParams.x * bodyPull, dispersion, lift);
    vec2 image = f.c + (p - f.c) / max(f.magnify, 1e-3);
    vec2 at = image + shift;
    if (!toggle && abs(split) > 0.01) {
      seen = vec3(
        sharpAt(at - f.n * split).r,
        sharpAt(at).g,
        sharpAt(at + f.n * split).b
      );
    } else {
      seen = sharpAt(at);
    }
  }
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  seen = thumbFace(seen, f, within / halfMin, toggle);
  if (toggle && within < 1.2 + uPixel) {
    // Sample the local backdrop separately from the transmitted image. A
    // pixel-integrated bevel keeps the tint stable at fractional positions.
    float bevel = rimCoverage(-f.d, 1.2) / max(coverage(f.d), 1e-4);
    // Interpolate the light caught by the two shoulders along the flatter
    // edge. Follow the local color again as the rim turns around each end.
    float reach = max(0.28 * size * abs(f.n.y), uPixel);
    float x = p.x - f.c.x;
    float y = p.y - f.n.y * (0.135 * size);
    vec3 left = sharpAt(vec2(min(p.x, f.c.x - reach), y));
    vec3 right = sharpAt(vec2(max(p.x, f.c.x + reach), y));
    vec3 reflected = mix(left, right, smoothstep(-reach, reach, x));
    seen = mix(seen, reflected, bevel * abs(f.n.y) * lift);
  }
  seen = finish(seen, f.n, f.d);
  float rim = rimCoverage(-f.d, uPixel * 0.9) / max(coverage(f.d), 1e-4);
  seen *= 1.0 - rim * mix(0.16, (toggle ? 0.4 : 0.07) * (1.0 - abs(f.n.y)), uOptics.x);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED)
// The label sits above the bar. Integrate overlapping wavelength bands along
// the refracted footprint, carrying each sample's coverage with its color.
vec3 lensLabels(vec3 body, vec2 at, vec2 spread) {
  vec2 uv = at * uLabelMap.xy + uLabelMap.zw;
  vec3 center = labelOver(body, textureLod(uLabels, uv, 0.0), 1.0);
  if (dot(spread, spread) < 0.01 * uPixel * uPixel) return center;
  // Sample a finite aperture across the spectrum. Stagger the pairs so
  // strokes perpendicular to the dispersion soften at the rim too.
  vec2 stepUV = spread * uLabelMap.xy / 3.0;
  vec2 crossUV = vec2(-spread.y, spread.x) * uLabelMap.xy * 0.19;
  vec3 lo = labelOver(body, textureLod(uLabels, uv - stepUV - crossUV, 0.0), 1.0);
  vec3 hi = labelOver(body, textureLod(uLabels, uv + stepUV + crossUV, 0.0), 1.0);
  vec3 amber = labelOver(body, textureLod(uLabels, uv - 2.0 * stepUV + crossUV, 0.0), 1.0);
  vec3 cyan = labelOver(body, textureLod(uLabels, uv + 2.0 * stepUV - crossUV, 0.0), 1.0);
  vec3 red = labelOver(body, textureLod(uLabels, uv - 3.0 * stepUV, 0.0), 1.0);
  vec3 blue = labelOver(body, textureLod(uLabels, uv + 3.0 * stepUV, 0.0), 1.0);
  // Average light in approximate linear space. Each channel sums to one.
  vec3 energy = red * red * vec3(0.18, 0.0, 0.0) + amber * amber * vec3(0.36, 0.06, 0.0)
              + lo * lo * vec3(0.32, 0.25, 0.01) + center * center * vec3(0.13, 0.38, 0.09)
              + hi * hi * vec3(0.01, 0.25, 0.27) + cyan * cyan * vec3(0.0, 0.06, 0.39)
              + blue * blue * vec3(0.0, 0.0, 0.24);
  return sqrt(energy);
}

// Evaluates both the underlying ground and any lens above it using a single groundAt() call site
// so HLSL/FXC compiles one copy of groundAt instead of four, while skipping the unrefracted
// ground evaluation whenever a lens covers the pixel completely and skipping refracted ground
// taps whenever an opaque thumb tint covers them completely.
vec4 composeWithLens(vec2 p) {
#ifdef GLASS_BAR
  const bool hasLens = true;
  const bool thumb = false;
  const bool toggle = false;
  const int lensIndex = 1;
#else
  bool hasLens = uLensEnd > uBodyEnd;
  bool thumb = uLensKind == 1 || uLensKind == 2;
  bool toggle = uLensKind == 2;
  int lensIndex = uBodyEnd;
#endif
  bool tab = uLensKind == 3;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;
  float fit = 0.25;
  float lift = 0.0;
  float shade = 0.0;

  if (hasLens) {
    bool skipLoneResting = false;
#ifdef GLASS_BAR
    if (uShape[1].x <= 0.0) {
      vec2 outLens = abs(p - uBox[1].xy) - uBox[1].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#else
    if (uLensEnd - uBodyEnd == 1 && uShape[uBodyEnd].x <= 0.0) {
      vec2 outLens = abs(p - uBox[uBodyEnd].xy) - uBox[uBodyEnd].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#endif
    if (!skipLoneResting) {
      if (tab) {
        vec4 box = uBox[lensIndex];
        vec2 radial = capsuleRadial(p, box);
        float span = length(radial);
        float radius = min(box.z, box.w);
        f = fieldWithStyle(lensIndex, span - radius, radial / max(span, 1e-4), radius);
      } else {
#ifdef GLASS_BAR
        f = shapeField(1, p);
#else
        f = groupField(uBodyEnd, uLensEnd, p);
        // The hairline sits within the measured diameter.
        if (thumb) f.d += 0.5;
#endif
      }
      cover = coverage(f.d) * f.alpha;
      halfMin = max(min(f.h.x, f.h.y), 1.0);
      // Lens numbers are tuned for a lens about 84 px tall and scale with it.
      fit = clamp(halfMin / 42.0, 0.25, 1.5);
      lift = clamp(f.lift, 0.0, 1.0);
    }
  }

  // A lifted lens casts a soft ring of shadow just past its edge, and a hairline around it so
  // it floats clear of the bar on light and dark backdrops alike. At rest (no lift) or fully
  // covered, both weigh 0.
  if (hasLens && lift > 0.0 && cover < 1.0) {
    float sigma = 9.0 * fit;
    vec2 shadowPos = p - vec2(0.0, (thumb ? 19.0 : 10.0) * fit);
    float drop;
    if (tab) {
      drop = length(capsuleRadial(shadowPos, uBox[lensIndex])) - f.r;
    } else {
#ifdef GLASS_BAR
      drop = shapeDistanceOnly(1, shadowPos);
#else
      drop = groupDistance(uBodyEnd, uLensEnd, shadowPos);
#endif
    }
    float width = min((thumb ? 15.0 : 22.0) * fit, halfMin * 0.9);
    float ring = gaussianEdge((drop + width) / sigma) - gaussianEdge(drop / sigma);
    float strength = thumb ? mix(0.13, 0.33, uOptics.x) : mix(0.08, 0.24, uOptics.x);
    shade = clamp(strength * lift * f.alpha * ring * (1.0 - cover), 0.0, 1.0);
    // The final composite already fades the hairline under the antialiased face.
    float weight = thumb ? 1.45 + 0.6 * abs(f.n.y) : 1.35 * lift;
    shade += min(weight * hairline(p, f.n, f.d), thumb ? 0.95 : 0.6) * f.alpha * (1.0 - shade);
  }

  float within = 0.0;
  float size = 2.0 * halfMin;
  vec2 image = p;
  vec2 at = p;
  float split = 0.0;
  float barEdge = 0.0;
  vec2 labelSpread = vec2(0.0);
  vec2 splitAxis = f.n;
  int taps = 0;
  if (cover > 0.0) {
    within = max(-f.d, 0.0);
    if (f.tint.a < 1.0) {
      // At rest a thumb bends like the body; lifted it bends like a lens, hard and only at the
      // very rim, with color fringes there.
      float bodyPull = rimPull(within, max(min(f.r, halfMin), 1.0));
      vec2 bodyShift = -f.n * bodyPull;
      float lensBand = max((toggle ? 0.1 : 0.16) * size, 1.0);
      float t = clamp(within / lensBand, 0.0, 1.0);
      float lensCurve = 1.0 - sqrt(max(t * (2.0 - t), 0.0));
      vec2 lensShift = -f.n * 0.26 * size * lensCurve;
      float dispersion = 0.03 * size * lensCurve * lensCurve;
      if (!thumb) {
        // The image rolls over at the curved ends, but the flat top and
        // bottom need a shallower bend to avoid reflecting the text twice.
        float turn = smoothstep(0.0, 0.65, abs(f.n.x));
        float band = mix(0.19, 0.27, turn);
        float shoulder = max(1.0 - within / (size * band), 0.0);
        float roll = shoulder * shoulder;
        // The outermost rays curve back toward the optical centre instead
        // of continuing in a straight line along the capsule normal.
        vec2 radial = (p - f.c) / max(length(p - f.c), 1.0);
        vec2 ray = mix(f.n, radial, 0.54 * roll);
        lensShift = -ray * size * mix(0.061, 0.134, turn) * roll;
        if (!tab) {
          // Fan out along the arc as well as across it. A stroke running
          // straight into the edge still splits as it wraps around the lens.
          vec2 tangent = vec2(f.n.y, -f.n.x);
          vec2 axis = tangent * (1.0 - 2.0 * smoothstep(0.1, 0.68, abs(f.n.y))) + 0.55 * f.n;
          float spread = mix(0.022, 0.044, turn) * shoulder * (0.25 + 0.75 * shoulder);
          labelSpread = axis * (size * spread * lift);
          barEdge = 1.0 - smoothstep(0.0, 0.235 * size, within);
          splitAxis = mix(f.n, tangent + f.n * dot(f.n, uLight), lift);
          dispersion = size * barEdge * (0.004 + mix(0.022, 0.032, uOptics.x) * turn);
        }
      }
#ifndef GLASS_BAR
      if (toggle) {
        // At the shoulders the track pinches inward. Ease back to the original
        // sample at the boundary, where the rails meet the undistorted track.
        float depth = clamp(within / halfMin, 0.0, 1.0);
        float enter = smoothstep(0.0, 0.31, depth);
        float bend = (1.0 - depth) * (1.0 - depth);
        lensShift = f.n * vec2(0.44, 0.34) * size * bend;
        // The long axis also contracts through the centre. This keeps the end
        // of the track round where the glass normal points straight up or down.
        lensShift.x += 0.18 * (p.x - f.c.x);
        lensShift *= enter;
      }
#endif
      vec2 shift = mix(bodyShift, lensShift, lift);
      split = mix(uParams.x * bodyPull, dispersion, lift);
      image = f.c + (p - f.c) / max(f.magnify, 1e-3);
      at = image + shift;
      taps = !tab && !toggle && abs(split) > (thumb ? 0.01 : 0.10 * uPixel) ? 3 : 1;
    }
  }

  // Both planes share the magnified centre. At the shoulder the background
  // passes around the lens while the nearer label curls inward.
  vec2 groundPos = at;
  float groundSpread = 0.0;
  if (tab && taps > 0) {
    groundPos = mix(at, tabRay(p, image, f.n, within, size, groundSpread), lift);
    groundSpread *= lift;
  } else if (!thumb && taps > 0) {
    float bend = barEdge * (0.055 - 0.061 * barEdge);
    groundPos = mix(at, mix(image, p, barEdge) + f.n * (bend * size), lift);
    groundSpread = barEdge * size * 0.039 * lift;
  }
  vec4 under = vec4(0.0);
  vec3 seen = vec3(0.0);
  int firstStep = cover < 1.0 ? -1 : 0;
  for (int ch = firstStep; ch < taps; ch += 1) {
    float fringe = taps == 3 ? float(ch - 1) * split : 0.0;
    vec2 base = ch < 0 ? p : groundPos + splitAxis * fringe;
    vec4 ground = groundAt(base, ch < 0 || thumb, ch < 0 ? 0.0 : groundSpread, tab && ch >= 0 ? lift : 0.0);
    if (ch < 0) {
      under = ground;
    } else {
      vec3 g = ground.rgb;
      if (ground.a < 1.0) g += sharpAt(base) * (1.0 - ground.a);
      if (taps == 1) seen = g;
      else if (!thumb) {
        // Overlap the three existing rays so a bright detail beyond the
        // bar cannot break up into isolated red, green and blue pixels.
        vec3 weight = ch == 0 ? vec3(0.64, 0.18, 0.04)
                    : ch == 1 ? vec3(0.32, 0.64, 0.32) : vec3(0.04, 0.18, 0.64);
        seen += g * weight;
      } else if (ch == 0) seen.r = g.r;
      else if (ch == 1) seen.g = g.g;
      else seen.b = g.b;
    }
  }

  vec4 result = vec4(under.rgb * (1.0 - shade), under.a + shade * (1.0 - under.a));
  if (cover <= 0.0) return result;

  if (!thumb && uLabeled > 0 && taps > 0) seen = lensLabels(seen, at, labelSpread);

  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
#ifndef GLASS_BAR
  if (thumb) seen = thumbFace(seen, f, within / halfMin, toggle);
  if (toggle && within < 1.2 + uPixel) {
    // Sample the local backdrop separately from the transmitted image. A
    // pixel-integrated bevel keeps the tint stable at fractional positions.
    float bevel = rimCoverage(-f.d, 1.2) / max(coverage(f.d), 1e-4);
    // Interpolate the light caught by the two shoulders along the flatter
    // edge. Follow the local color again as the rim turns around each end.
    float reach = max(0.28 * size * abs(f.n.y), uPixel);
    float x = p.x - f.c.x;
    float y = p.y - f.n.y * (0.135 * size);
    vec3 left = sharpAt(vec2(min(p.x, f.c.x - reach), y));
    vec3 right = sharpAt(vec2(max(p.x, f.c.x + reach), y));
    vec3 reflected = mix(left, right, smoothstep(-reach, reach, x));
    seen = mix(seen, reflected, bevel * abs(f.n.y) * lift);
  }
#endif
  if (tab) return vec4(seen * cover, cover) + result * (1.0 - cover);
  seen = finish(seen, f.n, f.d);
  float rim = rimCoverage(-f.d, uPixel * 0.9) / max(coverage(f.d), 1e-4);
#ifndef GLASS_BAR
  if (thumb) {
    seen *= 1.0 - rim * mix(0.16, (toggle ? 0.4 : 0.07) * (1.0 - abs(f.n.y)), uOptics.x);
  } else
#endif
  {
    // Shade the curved shoulder, leaving the flat centre and its labels clear.
    seen *= 1.0 - barEdge * lift * mix(0.05, 0.075, uOptics.x);
    float shown = smoothstep(0.0, 0.35, lift);
    float catchLight = 0.55 + 0.45 * abs(dot(f.n, uLight.xy));
    float glint = clamp(rim * catchLight * shown, 0.0, 1.0);
    seen += (1.0 - seen) * glint * (uOptics.x > 0.5 ? 0.22 : 0.45);
    float inner = rimCoverage(-f.d - uPixel, uPixel * 0.9) / max(coverage(f.d), 1e-4);
    seen *= 1.0 - inner * shown * (uOptics.x > 0.5 ? 0.23 : 0.15);
  }
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

#ifdef GLASS_PICKER
// Regular iOS segmented controls keep the moving frosted center in the
// compositor. Draw only the two refracting boundaries, text and pill here.
vec4 screenOver(vec4 ground, vec3 rgb, float a) {
  return mix(ground, vec4(rgb, 1.0), a);
}

// The bent edge of a surface whose middle the browser composites: only what the bend, shade and rim
// light change, laid over that live middle with as little cover as it takes. Where the page can't be
// read there is nothing to bend, so the browser's own glass shows through instead of a false ring.
vec4 systemRing(vec2 p, Field f) {
  vec2 at = f.c + (p - f.c) / max(f.magnify, 1e-3);
  vec3 under = systemFace(at, at);
  if (uTint.a > 0.0) under = tinted(under, uTint);
  if (f.tint.a > 0.0) under = tinted(under, f.tint);
  vec3 change = bodyColor(p, f, 0.0) - under;
  // The least alpha that can darken or lighten every channel by `change`.
  vec3 need = max(-change / max(under, 1.0 / 255.0), change / max(1.0 - under, 1.0 / 255.0));
  float a = clamp(max(need.r, max(need.g, need.b)), 0.0, 1.0);
  vec4 ring = vec4(clamp(change + a * under, 0.0, a), a) * (coverage(f.d) * f.alpha);
  ring.a += hairline(p, f.n, f.d) * f.alpha * (1.0 - ring.a);
  return ring;
}

vec4 pickerAt(vec2 p) {
  float bar = shapeDistanceOnly(0, p);
  bool ringed = uSystem.x > 0.0 && uFrosted == 1;
  float light = 1.0 - uOptics.x;
  float toolbar = light * smoothstep(18.0, 23.0, uBox[0].w);
  // The toolbar's smoothed dimming value also tracks how much
  // contrast the contour needs against its backdrop.
  float brightRail = toolbar * (1.0 - smoothstep(0.0, 0.12, uParams.y));
  float selected;
  vec4 result = pillsAt(p, selected);
  if (ringed && bar > -SYSTEM_EDGE_DEPTH && bar < 2.0) result += systemRing(p, shapeField(0, p)) * (1.0 - result.a);
  float d = 1e5;
  float lift = 0.0;
  float cover = 0.0;
  float band = 0.0;
  vec2 n = vec2(0.0);
  vec2 image = p;
  if (uLensEnd == 2) {
    vec4 box = uBox[1];
    float r = min(box.z, box.w);
    vec2 delta = p - box.xy;
    vec2 radial = delta - clamp(delta, r - box.zw, box.zw - r);
    float span = length(radial);
    n = radial / max(span, 1e-4);
    d = span - r;
    cover = coverage(d) * uShape[1].z;
    lift = uShape[1].x * cover;
    band = max(1.0, r * 0.44);
    image = box.xy + delta / max(uShape[1].y, 1e-3);
    selected = max(selected, cover);
    float shade = (1.0 - coverage(d)) * (1.0 - smoothstep(0.0, band, d));
    // On a bright track the contact shadow sits below the raised lens.
    float ambient = mix(0.045 + 0.035 * n.y, 0.10, uOptics.x);
    result = screenOver(result, vec3(0.0), ambient * shade * uShape[1].x * (1.0 - 0.58 * brightRail));
  }

  // The lifted lens bends both horizontal lips of the track into the
  // selector. The exposed strip follows the sharp video, even during a drag.
  // On press the entire toolbar brightens, including the area outside
  // the moving lens. Use lift before coverage to keep this one continuous wash.
  if (toolbar > 0.0 && uLensEnd == 2) {
    float press = uShape[1].x * uShape[1].z;
    result = screenOver(result, mix(vec3(1.0, 0.99, 0.96), vec3(1.0), brightRail),
                        toolbar * press * (0.15 + 0.065 * brightRail) * coverage(bar));
  }
  float across = clamp(1.0 + d / (band + 0.001), 0.0, 1.0);
  float shoulder = smoothstep(0.0, 1.0, across) * lift;
  // Carry the rounded end of the track through the same ray as its lips.
  // Limit the extra distance evaluation to the curved parts of the track.
  float bent = bar + band * (0.36 * lift - 0.25 * shoulder * abs(n.x));
  float cap = abs(p.x - uBox[0].x) - (uBox[0].z - uBox[0].w);
  if (uOptics.x > 0.0 && lift > 0.0 && cap > -band) {
    vec2 ray = p - n * (band * 0.51 * shoulder);
    // Fade the flat rail into the curved ray to avoid a seam at either end.
    bent = mix(bent, shapeDistanceOnly(0, ray) + 0.36 * band * lift,
               smoothstep(-band, 0.0, cap));
  }
  // A light lens exposes a continuous strip of video around the end
  // cap. The cap curves inward with the horizontal lips.
  float tuck = (0.36 - 0.10 * toolbar) * band * lift;
  bent = mix(bent, bar + tuck, light);
  float bevelWidth = mix(max(0.38, uPixel), 1.2, uOptics.x);
  float reveal = smoothstep(-bevelWidth, bevelWidth, bent);
  float hair = max(0.30, uPixel * 0.78);
  float vertical = clamp(abs(p.y - uBox[0].y) / max(uBox[0].w, 1.0), 0.0, 1.0);
  // At the two shoulders the wavelengths cross the frosted boundary
  // at slightly different depths. A white backing behind white glass
  // produces no colored stripe. Only read video inside the lifted bevel.
  float split = light * abs(n.x * n.y) * shoulder * band * 0.32;
  if (lift > 0.0 && bent > -bevelWidth - split) {
    vec2 at = image + n * (band * (0.8 - 1.38 * shoulder));
    vec3 video = sharpAt(at);
    if (split > 0.0 && abs(bent) < bevelWidth + split) {
      vec3 through = smoothstep(vec3(-bevelWidth), vec3(bevelWidth),
                               bent + vec3(-split, 0.0, split) * sign(n.y));
      reveal = max(through.r, through.b);
      vec3 face = mix(video, vec3(1.0), 0.54);
      video = mix(face, video, through / max(reveal, 1e-4));
    }
    result = screenOver(result, video, reveal * lift * mix(0.84 + 0.16 * shoulder, 1.0, light));
  }
  // The rail has a narrow inner highlight and a dark exterior side wall.
  float lip = coverage(bent) * (0.23 * (1.0 - smoothstep(0.0, 1.2, -bent))
                              + 0.05 * (1.0 - smoothstep(0.0, 3.5, -bent)));
  float outline = 1.0 - smoothstep(0.0, 1.68 * hair, abs(bent - 0.23));
  // The bent edge already carries the resting rim. Only a lifted lens reshapes it.
  float railed = ringed ? lift : 1.0;
  // Refract the live frame across the resting rim, never over the flat face.
  if (!ringed && abs(bar + 0.8) < 1.2 && lift < 1.0) {
    vec2 inward = shapeField(0, p).n * (2.4 + 10.0 * lip);
    float bend = (1.0 - smoothstep(0.0, 1.2, abs(bar + 0.8))) * (1.0 - lift);
    result = screenOver(result, sharpAt(p - inward), bend * mix(0.05, 0.22, uOptics.x));
  }
  float rimInk = mix(mix(0.43, 0.045, vertical), mix(0.64, 0.028, vertical), uOptics.x);
  result = screenOver(result, vec3(0.0), outline * rimInk * railed);
  result = screenOver(result, vec3(1.0), railed * lip * vertical * mix(1.65, 1.0, uOptics.x) * (1.0 - light * lift));

  // Restrict the spectral catchlight to the intersection of the raised rim
  // and the track. Sampling displaced red and blue video here causes a
  // flare unrelated to the actual edge when a bright frame passes behind.
  if (shoulder > 0.0 && abs(bent) < 2.0) {
    float catchlight = abs(n.x * n.y) * sqrt(shoulder);
    float fringe = 1.0 - smoothstep(0.0, 1.88, abs(bent));
    vec3 glintColor = mix(vec3(0.95,0.59,0.12), vec3(0.10,0.43,0.94), smoothstep(-0.47,0.47,bent));
    result = screenOver(result, glintColor, catchlight * fringe * mix(0.25, 1.0, uOptics.x));
  }

  // The upper edge casts a soft shadow across the inside of the lens.
  if (light > 0.0 && lift > 0.0) {
    float inner = smoothstep(0.18, 0.82, across) * lift * clamp(-n.y, 0.0, 1.0);
    // In the taller toolbar the shadow reaches below the inner lip.
    float depth = 1.0 - smoothstep(0.0, 0.70, abs(across - 0.42));
    float shade = depth * lift * max(-n.y, 0.0) * 0.068;
    result = screenOver(result, vec3(0.0), mix(light * inner * 0.085 * coverage(bent), shade, toolbar));
  }

  if (uLabeled > 0 && bar < 0.0) {
    // The image pinches at each end of the capsule. Split the three
    // wavelengths at the lip only, keeping the center of each glyph sharp.
    // Join the magnified ray back to the flat text over a finite-width
    // bevel. A discontinuity here can swallow a whole letter. Keep the
    // subpixel coverage crossfade separate from this optical path.
    float turn = mix(across, smoothstep(0.0, 1.0, across), 0.55) * abs(n.x);
    turn *= cover > 0.0 ? uShape[1].x : 0.0;
    float bevel = smoothstep(0.66 + 0.22 * light, 1.0, across) * abs(n.x);
    vec2 at = cover > 0.0 ? mix(image - n * (turn * band * (0.69 + 0.11 * light)), p, bevel) : p;
    vec2 uv = at * uLabelMap.xy + uLabelMap.zw;
    vec4 label = textureLod(uLabels, uv, 0.0);
    if (turn > 0.001) {
      vec2 offset = vec2(n.x * (0.49 + 0.43 * bevel), n.y * 0.65 + 1.10) * (1.0 + 0.30 * light) * turn * uLabelMap.xy;
      vec4 red = textureLod(uLabels, uv - offset, 0.0);
      vec4 blue = textureLod(uLabels, uv + offset, 0.0);
      vec3 mask = vec3(red.a, label.a, blue.a);
      float opacity = max(mask.r, max(mask.g, mask.b));
      // Include a complementary fringe for black type on a light face.
      vec3 rgb = vec3(red.r, label.g, blue.b);
      vec4 diffuse = (red + label + blue) / 3.0;
      if (uLabeled == 2) {
        // Recolor the three wavelengths before blending so the selected
        // blue label keeps its ink as it crosses the moving rim.
        float weight = selected * uSelectionColor.a;
        rgb = mix(rgb, uSelectionColor.rgb * mask, weight);
        diffuse.rgb = mix(diffuse.rgb, uSelectionColor.rgb * diffuse.a, weight);
      }
      rgb += (opacity - mask) * (1.0 - uOptics.x);
      // Spread the refracted stroke over the footprint of the ray.
      label = mix(diffuse, vec4(rgb, opacity), 0.56) * (1.0 - (0.20 + 0.16 * light) * turn);
    } else if (uLabeled == 2) {
      label.rgb = mix(label.rgb, uSelectionColor.rgb * label.a, selected * uSelectionColor.a);
    }
    if (cover > 0.0 && cover < 1.0) {
      vec4 unwarped = textureLod(uLabels, p * uLabelMap.xy + uLabelMap.zw, 0.0);
      // The lens also fades over the middle of the selected pill. Both
      // samples must carry the same ink for the entire handoff.
      if (uLabeled == 2)
        unwarped.rgb = mix(unwarped.rgb, uSelectionColor.rgb * unwarped.a, selected * uSelectionColor.a);
      label = mix(unwarped, label, cover);
    }
    result = label + result * (1.0 - label.a);
  }
  if (uLensEnd == 2) {
    // A dark outer contour on the curved ends and a thin reflected line
    // along the horizontal tangent. Both follow the deformed normal.
    // Let the contour outlast the magnification during the handoff to the pill.
    float strength = uShape[1].z * mix(0.66, 1.0, uShape[1].x);
    float contour = 1.0 - smoothstep(0.0, 1.80 * hair, abs(d));
    float glint = 1.0 - smoothstep(0.0, 1.45 * hair, abs(d + 1.55 * hair));
    float side = abs(n.x);
    // Over bare video the silhouette has a dark outside and a brighter
    // inside. Fade the outside line with lift as it lands on the track.
    float exposed = light * smoothstep(-0.6, 1.0, bar) * uShape[1].x;
    float darken = mix(mix(0.18, 0.27, side), mix(0.25, 0.42, side), uOptics.x)
                 + exposed * (0.15 + 0.18 * side);
    result = screenOver(result, vec3(0.0), strength * contour * darken * (1.0 - 0.52 * brightRail));
    // A thin spectral line follows the tangent. Keep the curved corners
    // dark even when a bright video frame passes underneath.
    vec3 highlight = mix(vec3(1.0, 0.85, 0.57), vec3(0.44, 0.72, 1.0), n.y * 0.5 + 0.5);
    float reflection = 0.11 + 0.095 * abs(n.x * n.y) + 0.04 * side + light * (0.12 - 0.08 * side) - 0.10 * exposed * side;
    result = screenOver(result, highlight, strength * glint * reflection);
  }
  return result;
}
#endif

void main() {
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
#if defined(GLASS_PICKER)
  vec4 color = pickerAt(p);
#elif defined(GLASS_COMPACT_BAR)
  // Keep a single ground evaluation and label read, even at the tab bevel.
  vec2 sampleAt = p;
  lensLabelAt = p;
  float spread = 0.0;
  float tabLift = 0.0;
  float cover = 0.0;
  float shade = 0.0;
  vec2 n = vec2(0.0, -1.0);
  float d = 1e6;
  if (uLensEnd == 2) {
    // The moving selection is a capsule. Its spine gives both the edge
    // distance and the normal without another copy of the corner solver.
    vec2 h = uBox[1].zw;
    float radius = min(h.x, h.y);
    vec2 radial = capsuleRadial(p, uBox[1]);
    float span = length(radial);
    n = radial / max(span, 1e-4);
    d = span - radius;
    cover = coverage(d) * uShape[1].z;
    lensSelection = cover;
    float lift = uShape[1].x;
    float band = max(1.0, uBox[1].w * 0.45);
    float shoulder = 1.0 - smoothstep(0.0, band, -d);
    vec2 center = uBox[1].xy;
    vec2 image = center + (p - center) / max(uShape[1].y, 1e-3);
    sampleAt = mix(p, image - n * (shoulder * lift * band * 0.24), cover);
    lensLabelAt = sampleAt;
    if (uLensKind == 3 && cover > 0.0) {
      vec2 ray = tabRay(p, image, n, max(-d, 0.0), max(2.0 * radius, 1.0), spread);
      tabLift = lift * cover;
      sampleAt = mix(sampleAt, ray, tabLift);
      spread *= tabLift;
    }
    shade = (1.0 - cover) * lift * uShape[1].z * 0.14 * (1.0 - smoothstep(0.0, band, d));
  }
  vec4 color = groundAt(sampleAt, true, spread, tabLift);
  color = vec4(color.rgb * (1.0 - shade), color.a + (1.0 - color.a) * shade);
  if (cover > 0.0) {
    vec3 seen = color.rgb;
    if (color.a < 1.0) seen += sharpAt(sampleAt) * (1.0 - color.a);
    if (uLensKind != 3) {
      seen = finish(seen, n, d);
      seen += (1.0 - seen) * rimCoverage(-d, uPixel) * 0.36;
    }
    color = mix(color, vec4(seen, 1.0), cover);
  }
#elif defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
  vec4 color = composeThumb(p);
#elif defined(GLASS_BAR) || defined(GLASS_EXTENDED)
  vec4 color = composeWithLens(p);
#else
  vec4 color = groundAt(p, true, 0.0, 0.0);
#endif
  outColor = color * uOpacity;
}
