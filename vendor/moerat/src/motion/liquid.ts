/**
 * A button that melts into a menu, after UiUi's LiquidMorphAnimation (MIT, see NOTICE).
 *
 * Two drops share one spring. The menu's drop starts inside the button and grows into the
 * panel; the button's own drop shrinks to a quarter of its size and is swallowed by it. Until
 * then a neck joins the two. The outline is plain SVG path data, so the browser can clip its
 * own backdrop blur to it: no page capture, no worker frame between the glass and its labels.
 */
import type { Rect } from "../protocol";
import {
  createSpring,
  springSet,
  springTo,
  stepSpring,
  type Spring,
  type SpringParams,
} from "../core/spring";

/** UiUi plays its whole timeline at this rate: responses and delays are multiplied by it. */
const SPEED = 0.7;
const at = (dampingRatio: number, response: number): SpringParams => ({
  dampingRatio,
  response: response * SPEED,
});
const EJECT = at(0.75, 0.5);
const ABSORB = at(0.8, 0.7);
const KICK = at(1, 0.2);
const FOCUS = at(1, 0.3);
const UNFOCUS = at(0.8, 0.45);
const UNION = at(1, 0.1);
const DISUNION = at(1, 0.6);

/** The menu keeps its round shape, and its push away from the button, this long. */
const RELEASE = 0.1 * SPEED;
const UNFOCUS_AT = { open: 0.12 * SPEED, close: 0.1 * SPEED };
const DISUNION_AT = { open: 0.3 * SPEED, close: 0.1 * SPEED };
const SOURCE_RATIO = 0.25;
const UNION_RADIUS = 20;
const LABEL_BLUR = 4;

export interface Liquid {
  /** 0 at the button, 1 at the menu. Position, size and the labels' fade all follow it. */
  readonly open: Spring;
  /** 0 for the panel's own corners, 1 for a drop. */
  readonly round: Spring;
  /** How far the menu's drop is pushed off its path, px at full size. */
  readonly kick: Spring;
  /** 1 while the labels are magnified and out of focus. */
  readonly lens: Spring;
  /** How strongly the two drops pull together, 0..1. */
  readonly union: Spring;
  opening: boolean;
  /** Seconds since the last change of direction. */
  time: number;
}

export interface LiquidGeometry {
  readonly panel: { readonly width: number; readonly height: number };
  /** The button, relative to the panel's top left corner. */
  readonly button: Rect;
  /** The panel's corner radius. */
  readonly radius: number;
}

export const createLiquid = (): Liquid => ({
  open: createSpring(0),
  round: createSpring(1),
  kick: createSpring(0),
  lens: createSpring(0),
  union: createSpring(0),
  opening: false,
  time: 0,
});

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));

function kickOf({ panel, button }: LiquidGeometry): number {
  const anchor = clamp((button.y + button.height / 2) / Math.max(1, panel.height), 0, 1);
  return (1 - 2 * anchor) * 80 * clamp((panel.height - 60) / 140, 0.5, 1);
}

export function aimLiquid(state: Liquid, opening: boolean, geometry: LiquidGeometry, instant = false) {
  state.opening = opening;
  state.time = 0;
  springTo(state.open, opening ? 1 : 0, opening ? EJECT : ABSORB);
  springTo(state.kick, kickOf(geometry), KICK);
  springTo(state.lens, 1, FOCUS);
  springTo(state.union, 1, UNION);
  if (!opening) springTo(state.round, 1, ABSORB);
  if (instant) settleLiquid(state);
}

function settleLiquid(state: Liquid) {
  springSet(state.open, state.opening ? 1 : 0);
  springSet(state.round, state.opening ? 0 : 1);
  for (const spring of [state.kick, state.lens, state.union]) springSet(spring, 0);
  state.time = Infinity;
}

/** Advance by `dt` seconds. Returns whether anything still moves. */
export function stepLiquid(state: Liquid, dt: number): boolean {
  const { opening } = state;
  const direction = opening ? "open" : "close";
  const steps = [
    { time: RELEASE, spring: state.kick, params: opening ? EJECT : ABSORB },
    ...(opening ? [{ time: RELEASE, spring: state.round, params: EJECT }] : []),
    { time: UNFOCUS_AT[direction], spring: state.lens, params: UNFOCUS },
    { time: DISUNION_AT[direction], spring: state.union, params: DISUNION },
  ];
  const before = state.time;
  state.time += dt;
  stepSpring(state.open, dt);
  if (!opening) stepSpring(state.round, dt);
  for (const { time, spring, params } of steps) {
    // Split the frame where a step falls inside it, so a slow frame can't stretch the motion.
    const late = clamp(state.time - time, 0, dt);
    if (late > 0 && before <= time) {
      stepSpring(spring, dt - late);
      springTo(spring, 0, params);
    }
    stepSpring(spring, late > 0 && before <= time ? late : dt);
  }
  // The panel is where it belongs before the springs' last thousandths are.
  const near = (spring: Spring, amount: number, speed: number) =>
    Math.abs(spring.value - spring.target) < amount && Math.abs(spring.velocity) < speed;
  const landed = opening
    ? near(state.open, 0.0008, 0.02) && near(state.round, 0.004, 0.1) && near(state.kick, 0.1, 2)
    : state.open.value <= 0.002;
  if (state.time > DISUNION_AT[direction] && landed) {
    settleLiquid(state);
    return false;
  }
  return true;
}

export interface LiquidShape {
  readonly rect: Rect;
  readonly radius: number;
}

/**
 * Everything to draw at one moment. `path` and `rim` are for an element that reaches `bleed` px
 * past the panel on every side; the rest is relative to the panel.
 */
export function liquidFrame(state: Liquid, { panel, button, radius }: LiquidGeometry, bleed = 0) {
  const { width: w, height: h } = panel;
  const open = Math.max(0, state.open.value);
  const cx = button.x + button.width / 2;
  const cy = button.y + button.height / 2;
  const scale = Math.max(0, lerp((button.height * 0.5) / Math.max(w, h), 1, open));
  const width = w * scale;
  const height = Math.max(0, lerp(w, h, open)) * scale;
  const x = lerp(cx, w / 2, open);
  const y = lerp(cy, h / 2, open) + state.kick.value * scale;
  const drop = Math.min(width, height) / 2;
  const menu: LiquidShape = {
    rect: { x: x - width / 2, y: y - height / 2, width, height },
    radius: lerp(Math.min(radius * scale, drop), drop, clamp(state.round.value, 0, 1)),
  };
  // Shrinks from the button to a quarter of it, a quarter of the way to the menu.
  const m = Math.min(button.width, button.height);
  const inset = (m * SOURCE_RATIO) / 2;
  const sw = Math.max(0, lerp(button.width, m * SOURCE_RATIO, open));
  const sh = Math.max(0, lerp(button.height, m * SOURCE_RATIO, open));
  const sx = lerp(cx, clamp(lerp(cx, w / 2, SOURCE_RATIO), inset, w - inset), open);
  const sy = lerp(cy, clamp(lerp(cy, h / 2, SOURCE_RATIO), inset, h - inset), open);
  const source: LiquidShape = {
    rect: { x: sx - sw / 2, y: sy - sh / 2, width: sw, height: sh },
    radius: Math.min(sw, sh) / 2,
  };
  const shown = clamp(open, 0, 1);
  // A tall menu is magnified less. UiUi goes further (1.65 to 1.2), which hides the first row's
  // start and end behind the glass just as the eye reaches it.
  const magnified = lerp(1.3, 1.1, clamp((h - 215) / 305, 0, 1));
  const lens = Math.max(0, state.lens.value);
  const zoom = lerp(1, magnified, lens);
  const size = Math.max(1e-3, scale * zoom);
  const shift = ({ rect, radius: corner }: LiquidShape): LiquidShape => ({
    rect: { ...rect, x: rect.x + bleed, y: rect.y + bleed },
    radius: corner,
  });
  const outer = shift(menu);
  const drops = shift(source);
  const rim = outline(outer);
  return {
    menu,
    source,
    path: rim + outline(drops) + neck(outer, drops, UNION_RADIUS * state.union.value),
    rim,
    /** For the panel-sized element holding the rows, scaled about its top center. */
    labels: {
      x: x - w / 2,
      y: y - (zoom * height) / 2,
      scale: size,
      alpha: shown,
      blur: LABEL_BLUR * Math.max(1 - shown, clamp(lens, 0, 1)),
      // The glass, seen from inside the scaled element.
      clip: insetPath(w, h, {
        rect: {
          x: w / 2 - width / 2 / size,
          y: (height * (zoom - 1)) / 2 / size,
          width: width / size,
          height: height / size,
        },
        radius: menu.radius / size,
      }),
    },
    face: { alpha: 1 - shown, scale: lerp(1, SOURCE_RATIO, open), x: sx - cx, y: sy - cy },
  };
}

function insetPath(w: number, h: number, { rect, radius }: LiquidShape): string {
  const sides = [rect.y, w - rect.x - rect.width, h - rect.y - rect.height, rect.x];
  return `inset(${sides.map((side) => `${n(side)}px`).join(" ")} round ${n(radius)}px)`;
}

type Point = readonly [number, number];
const n = (value: number) => String(Math.round(value * 100) / 100);
const p = ([x, y]: Point) => `${n(x)} ${n(y)}`;

/**
 * One corner as three curves, from the point on the top edge to the point on the right one, in
 * radii in from each: UIKit's continuous corner, and the same joints on a circle.
 */
const CONTINUOUS: readonly Point[] = [
  [1.528665, 0],
  [1.088493, 0], [0.868407, 0], [0.631494, 0.074911],
  [0.372824, 0.16906], [0.16906, 0.372824], [0.074911, 0.631494],
  [0, 0.868407], [0, 1.088493], [0, 1.528665],
];
const CIRCULAR: readonly Point[] = (() => {
  const joint = Math.atan2(1 - 0.631494, 1 - 0.074911);
  const points: Point[] = [[1, 0]];
  for (const [from, to] of [[0, joint], [joint, Math.PI / 2 - joint], [Math.PI / 2 - joint, Math.PI / 2]] as const) {
    const k = (4 / 3) * Math.tan((to - from) / 4);
    const on = (a: number): Point => [1 - Math.sin(a), 1 - Math.cos(a)];
    const [ax, ay] = on(from);
    const [bx, by] = on(to);
    points.push(
      [ax - k * Math.cos(from), ay + k * Math.sin(from)],
      [bx + k * Math.cos(to), by - k * Math.sin(to)],
      [bx, by],
    );
  }
  return points;
})();

/** A rounded rectangle with continuous corners, which tighten to arcs as it becomes a capsule. */
export function outline({ rect, radius }: LiquidShape): string {
  const { x, y, width, height } = rect;
  if (width < 0.5 || height < 0.5) return "";
  const r = clamp(radius, 0.01, Math.min(width, height) / 2);
  const room = clamp((Math.min(width, height) / 2 / r - 1) / 0.528665, 0, 1);
  const corner = CONTINUOUS.map(([a, b], i): Point => [
    lerp(CIRCULAR[i]![0], a, room) * r,
    lerp(CIRCULAR[i]![1], b, room) * r,
  ]);
  const back = [...corner].reverse();
  const right = x + width;
  const bottom = y + height;
  const corners = [
    corner.map(([a, b]): Point => [right - a, y + b]),
    back.map(([a, b]): Point => [right - a, bottom - b]),
    corner.map(([a, b]): Point => [x + a, bottom - b]),
    back.map(([a, b]): Point => [x + a, y + b]),
  ];
  return corners
    .map((points, i) => `${i ? "L" : "M"}${p(points[0]!)}` +
      [1, 4, 7].map((j) => `C${p(points[j]!)} ${p(points[j + 1]!)} ${p(points[j + 2]!)}`).join(""))
    .join("") + "Z";
}

/** The film between two drops: a band tangent to both, pinched in the middle. */
export function neck(menu: LiquidShape, source: LiquidShape, reach: number): string {
  const b = source.radius;
  const a = menu.radius;
  if (reach < 0.5 || a < 1 || b < 1) return "";
  const { rect } = menu;
  const bx = source.rect.x + source.rect.width / 2;
  const by = source.rect.y + source.rect.height / 2;
  // The end of the menu's drop nearest to the button is a circle of its corner radius.
  const ax = clamp(bx, rect.x + a, rect.x + rect.width - a);
  const ay = clamp(by, rect.y + a, rect.y + rect.height - a);
  const d = Math.hypot(ax - bx, ay - by);
  if (d <= Math.abs(a - b) + 0.01 || d >= a + b + reach) return "";
  const overlap = d < a + b;
  const ua = overlap ? Math.acos((a * a + d * d - b * b) / (2 * a * d)) : 0;
  const ub = overlap ? Math.acos((b * b + d * d - a * a) / (2 * b * d)) : 0;
  const line = Math.atan2(by - ay, bx - ax);
  const spread = Math.acos(clamp((a - b) / d, -1, 1));
  // How far round each drop the film holds on. It lets go as the reach runs out.
  const hold = 0.5 * clamp(reach / UNION_RADIUS, 0, 1) * (overlap ? 1 : 1 - (d - a - b) / reach);
  const angleA = ua + (spread - ua) * hold;
  const angleB = Math.PI - ub - (Math.PI - ub - spread) * hold;
  const on = (x: number, y: number, r: number, angle: number): Point => [
    x + r * Math.cos(angle),
    y + r * Math.sin(angle),
  ];
  const a1 = on(ax, ay, a, line + angleA);
  const a2 = on(ax, ay, a, line - angleA);
  const b1 = on(bx, by, b, line + angleB);
  const b2 = on(bx, by, b, line - angleB);
  const pull = Math.min(2.4 * hold, Math.hypot(a1[0] - b1[0], a1[1] - b1[1]) / (a + b)) *
    Math.min(1, (2 * d) / (a + b));
  const turn = Math.PI / 2;
  // Wound the same way as the drops, so the three read as one shape.
  return `M${p(a2)}C${p(on(a2[0], a2[1], a * pull, line - angleA + turn))} ` +
    `${p(on(b2[0], b2[1], b * pull, line - angleB - turn))} ${p(b2)}` +
    `L${p(b1)}C${p(on(b1[0], b1[1], b * pull, line + angleB + turn))} ` +
    `${p(on(a1[0], a1[1], a * pull, line + angleA - turn))} ${p(a1)}Z`;
}
