import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import type {
  ComponentPropsWithRef,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  RefObject,
} from "react";
import type { Appearance, MaterialKind, Rect, Rgba } from "../protocol";
import type { RadiusSpec } from "../core/geometry";
import { transformOnlyChange } from "../scene/stacking";
import { trackStyle } from "../core/ios";
import type { LensLayout, LensMachine } from "../motion/lens";
import type { BarFold } from "./tabbar-fold";
import {
  GroupContext,
  SurfaceContext,
  SceneContext,
  capturePointer,
  chain,
  pointIn,
  prefersReducedMotion,
  rectIn,
  useClickGuard,
  useControllable,
  useDragPad,
  useGlassEngine,
  useGlassScene,
  useGlassSurface,
  useGlassTone,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useSurfaceMotion,
} from "./hooks";

const darkPill: Rgba = [0.925, 0.925, 0.97, 0.30];
const lightPill: Rgba = [1, 1, 1, 1];
/** Clearly darker than the track, even over a near-black page. */
const recessedPill: Rgba = [0, 0, 0, 0.5];

interface SegmentedContext {
  readonly value: string | null;
  readonly kind: "tabs" | "radio";
  readonly disabled: boolean;
  readonly select: (value: string) => void;
  /** True (once) right after a pointer gesture chose a segment: the click that follows is ignored. */
  readonly consumeClick: () => boolean;
}

const Context = createContext<SegmentedContext | null>(null);

export interface GlassSegmentedProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue" | "role"
> {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** Tabs (`tablist`/`tab`) or a choice (`radiogroup`/`radio`). Default: "tabs". */
  kind?: "tabs" | "radio";
  /** Keep long category lists inside a fixed glass track. Swipe to reveal more. */
  scrollable?: boolean;
  disabled?: boolean;
  /**
   * Highlights along the rim that follow the pointer, or the device's tilt where the browser
   * reports it. Default: the scene's.
   */
  specular?: boolean;
  material?: MaterialKind;
  tint?: string | null;
  /**
   * Floating regular iOS controls use the system picker rail by default.
   * Choose "glass" for a single layer matching a glass button or "toolbar"
   * for the 48 pt floating toolbar with a translucent recessed selection.
   */
  track?: "picker" | "glass" | "toolbar";
  /**
   * "neutral" uses the system label color for the chosen track.
   * "blue" uses a blue accent and a darkened selection, as on a tab bar.
   * "dark" uses that darkened selection with the neutral label color.
   * Omit for the control's default (neutral iOS picker, blue tabs and Moerat).
   */
  selectionStyle?: "neutral" | "blue" | "dark";
  /** The bar's corners. Default: "capsule". */
  radius?: RadiusSpec;
  /** The pill's corners. Default: the bar's less the pill's inset, concentric with the bar. */
  segmentRadius?: RadiusSpec;
  /**
   * Draw labels in the glass instead of using native text and icons, so the lifted lens
   * magnifies and bends them at its rim. Defaults off for scrolling iOS strips.
   */
  labelsInGlass?: boolean;
  bleed?: number;
  /**
   * The bar casts a floating shadow and uses the tab bar's lens motion. Default: false.
   */
  floating?: boolean;
  /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
  appearance?: Appearance;
  /** With `kind="radio"`, submit the value in forms under this name. */
  name?: string;
}

const segmentSelector = "[data-lg-segment]";

// Here rather than from core/, which the React entry loads only with the engine.
const contains = (r: Rect, x: number, y: number): boolean =>
  x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height;

/**
 * A segmented control or tab bar. The selected segment sits on a glass pill; pressing lifts it
 * into a magnifying lens that can be dragged between segments, stretching the bar at its ends,
 * and settles on the nearest segment. Keyboard: arrows, Home and End move and select.
 */
export function GlassSegmented({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  kind = "tabs",
  scrollable = false,
  disabled = false,
  specular,
  material,
  tint,
  radius = "capsule",
  segmentRadius,
  labelsInGlass: drawLabels,
  bleed,
  floating = false,
  track = "picker",
  selectionStyle,
  appearance,
  name,
  ref,
  children,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onKeyDown,
  fold,
  suspendLens = false,
  ...props
}: GlassSegmentedProps & {
  /** @internal The tab bar's minimize motion, which reshapes the glass while it is set. */
  fold?: RefObject<BarFold | null>;
  /** @internal A compact or moving tab bar accepts clicks without starting a lens drag. */
  suspendLens?: boolean;
}) {
  const scene = useGlassScene();
  const tabBar = "data-lg-tabbar" in props;
  const parentScene = useContext(SceneContext);
  const preset = parentScene?.preset;
  const automatic = preset === "ios-auto";
  const ios = !!preset?.startsWith("ios-") && !tabBar;
  // The scene is reconfigured in a layout effect. Read the new preset
  // directly so a style switch cannot keep the previous track color.
  const lightPreset = appearance ? appearance === "light" : automatic
    ? (parentScene?.fallback ?? scene?.appearance) === "light"
    : preset === "ios-light";
  const strip = useRef<HTMLDivElement>(null);
  // Scrolled labels can move outside the cached texture. Keep those in the DOM.
  const labelsInGlass = drawLabels ?? !(ios && scrollable);
  const group = useContext(GroupContext);
  const regular = (material ?? parentScene?.material) === "regular";
  // One standalone rail can use a CSS backdrop. Groups need the shared
  // renderer. Wait until mount so the first render matches the server.
  const nativeTrack = ios && regular && !group && !!parentScene?.root &&
    typeof globalThis.CSS?.supports === "function" && (!tint || CSS.supports("color", "color-mix(in srgb, red, blue)")) && (CSS.supports("backdrop-filter", "blur(1px)") ||
      CSS.supports("-webkit-backdrop-filter", "blur(1px)"));
  const engine = useGlassEngine();
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, (next) => {
    if (next !== null) onValueChange?.(next);
  });
  const [lensHeight, setLensHeight] = useState(0);
  const [overhang, setOverhang] = useState(0);
  // A regular tab bar has a panel's shadow, but follows nearby controls as the page scrolls.
  const floatingControl = floating && regular;
  const {
    ref: surfaceRef,
    surface,
    element: bar,
  } = useGlassSurface({
    specular,
    radius,
    material,
    tint,
    labelsInGlass,
    bleed,
    lensHeight,
    overhang,
    body: true,
    floating: floating && !floatingControl,
    shadowLift: floatingControl && !ios ? 1 : 0,
    appearance,
    steady: !!fold,
  });
  const toolbar = ios && floatingControl && track === "toolbar" && !scrollable;
  const trackStyleName = track === "toolbar" && !toolbar ? "glass" : track;
  const followsTone = toolbar || automatic;
  const tone = useGlassTone(followsTone ? surface : null);
  const light = followsTone && tone ? tone === "light" : lightPreset;
  const recessed = toolbar || (ios && floatingControl && trackStyleName === "glass" && light);
  const grow = toolbar && props.style?.scale === undefined;
  const mergedRef = useMergedRef<HTMLDivElement>(surfaceRef, ref);
  const selectionColor = useRef<Rgba | undefined>(undefined);
  const profile = toolbar ? "iosToolbar" : ios ? "ios" : floating ? "tabBar" : "segmented";
  const profileRef = useRef(profile);
  const machineRef = useRef<LensMachine | null>(null);
  const layoutRef = useRef<{ layout: LensLayout; values: string[] } | null>(null);
  /** Each segment's resting pill, as the lens has them. */
  const slots = useRef<readonly Rect[]>([]);
  const pointer = useRef<number | null>(null);
  const hovered = useRef<number | null>(null);
  const clickGuard = useClickGuard();
  const valueRef = useRef(value);
  useIsomorphicLayoutEffect(() => {
    valueRef.current = value;
  }, [value]);

  // Still, the lens sleeps until input, a new layout or new props wake it.
  const wake = useSurfaceMotion(
    surface,
    "lens",
    (now, dt) => {
      const machine = machineRef.current;
      const layout = layoutRef.current?.layout;
      if (!machine || !layout || !engine) return { shapes: [], moving: false };
      const frame = machine.advance(dt, now);
      // Scale the composited face, label texture and lens together. The hit
      // testing helpers map screen coordinates back to the unscaled layout.
      if (grow && bar) bar.style.scale = String(1 + 0.06 * frame.lift);
      const shapes = engine.lensShapes(frame, {
        bar: radius,
        segment: segmentRadius ?? null,
        restBar: layout.bar,
        selectionColor: selectionColor.current,
        // No explicit tint lets the bar shader choose its darkening pill
        // in both appearances. The neutral picker needs a separate fill.
        pillTint: !recessed && (selectionStyle ? selectionStyle === "neutral" : ios)
          ? ((ios || automatic ? light : (appearance ?? scene?.appearance) === "light") ? lightPill : darkPill)
          : selectionStyle === "dark" && !recessed && !light ? recessedPill : undefined,
        nativeTrack,
        tabBar,
      });
      const folded = fold?.current?.(shapes, layout.bar, slots.current, now, dt);
      return folded
        ? { shapes: folded.shapes, moving: folded.moving || frame.moving }
        : { shapes, moving: frame.moving };
    },
    "still",
    { movesLayout: grow },
  );

  useIsomorphicLayoutEffect(() => wake(), [wake, ios, light, nativeTrack, selectionStyle, recessed]);
  const measure = useCallback((): { layout: LensLayout; values: string[] } | null => {
    if (!bar) return null;
    const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)].filter(
      (item) => item.closest("[data-lg-segmented]") === bar,
    );
    const measured = {
      layout: {
        bar: { x: 0, y: 0, width: bar.offsetWidth, height: bar.offsetHeight },
        segments: items.map((item) => rectIn(item, bar)),
        disabled: items.map((item) => item.disabled),
        dpr: window.devicePixelRatio || 1,
      },
      values: items.map((item) => item.dataset.value ?? ""),
    };
    layoutRef.current = measured;
    return measured;
  }, [bar]);

  /** Re-measure and hand the machine its layout, creating it once the engine has loaded. */
  const relayout = useCallback(() => {
    const measured = measure();
    if (!measured || !engine || !bar) return null;
    const index = Math.max(0, measured.values.indexOf(valueRef.current ?? ""));
    selectionColor.current = engine.resolveColor("var(--_lg-selection, #0091ff)", bar) ?? undefined;
    // Tab hit targets meet edge to edge. Only the glass pill reaches
    // four points past either side of the column, into the end padding.
    const layout = tabBar
      ? {
          ...measured.layout,
          segments: measured.layout.segments.map((r) => ({
            ...r,
            x: r.x - 4,
            width: r.width + 8,
          })),
        }
      : measured.layout;
    slots.current = layout.segments;
    if (!machineRef.current || profileRef.current !== profile) {
      profileRef.current = profile;
      machineRef.current = engine.createLensMachine(layout, index, {
        reducedMotion: prefersReducedMotion,
        profile,
      });
    } else {
      machineRef.current.layout(layout);
      if (valueRef.current !== null && index !== machineRef.current.selected)
        // The tabs a folding bar brings back are in new places: the pill starts on its own.
        machineRef.current.select(index, !fold?.current);
    }
    const room = engine.lensRoom(layout, profile);
    setLensHeight(room.lensHeight);
    setOverhang(room.overhang);
    wake();
    return machineRef.current;
  }, [bar, measure, wake, engine, profile, fold, tabBar]);

  // Layout: on mount, on resize of the bar or any segment, and when segments come and go.
  useIsomorphicLayoutEffect(() => {
    if (!bar) return;
    relayout();
    const resize =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => relayout()) : null;
    const observeAll = () => {
      if (!resize) return;
      resize.disconnect();
      resize.observe(bar);
      for (const item of bar.querySelectorAll(segmentSelector)) resize.observe(item);
    };
    observeAll();
    const mutations = new MutationObserver(() => {
      observeAll();
      relayout();
    });
    mutations.observe(bar, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled", "data-value"],
    });
    const colors = new MutationObserver((changes) => {
      if (!engine) return;
      if (grow && changes.every(change => change.attributeName === "style" &&
        transformOnlyChange(change.oldValue, bar.getAttribute("style")))) return;
      selectionColor.current =
        engine.resolveColor("var(--_lg-selection, #0091ff)", bar) ?? undefined;
      wake();
    });
    colors.observe(bar, { attributes: true, attributeOldValue: grow, attributeFilter: ["style", "class", "data-lg-tone", "data-lg-appearance", "data-lg-ios", "data-lg-selection"] });
    return () => {
      colors.disconnect();
      resize?.disconnect();
      mutations.disconnect();
    };
  }, [bar, relayout, engine, wake, grow]);

  // The strip is a native scroller. Only its segments move, never the glass body.
  useIsomorphicLayoutEffect(() => {
    const row = strip.current;
    const item = row?.querySelector<HTMLElement>("[data-lg-segment][data-selected]");
    if (!row || !item) return;
    const r = rectIn(item, row);
    row.scrollTo({
      left: row.scrollLeft + r.x + (r.width - row.clientWidth) / 2,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  }, [scrollable, value]);

  // The selection from outside (a click, the keyboard, a controlled value).
  useIsomorphicLayoutEffect(() => {
    const machine = machineRef.current;
    const values = layoutRef.current?.values;
    if (!machine || !values) return;
    const index = values.indexOf(value ?? "");
    if (index >= 0 && index !== machine.selected) {
      machine.select(index);
      wake();
    }
  }, [value, wake]);

  const commitIndex = (index: number) => {
    const next = layoutRef.current?.values[index];
    if (next !== undefined) setValue(next);
  };

  /** The segment whose column of the bar holds a point, or -1. */
  const segmentUnder = (point: { x: number; y: number }): number => {
    const layout = layoutRef.current?.layout;
    if (!layout) return -1;
    return layout.segments.findIndex((r) =>
      contains({ ...r, y: 0, height: layout.bar.height }, point.x, point.y),
    );
  };

  /** The segment under a point, or the nearest one along the bar; null for a disabled one. */
  const segmentAt = (point: { x: number; y: number }): number | null => {
    const layout = layoutRef.current?.layout;
    if (!layout || layout.segments.length === 0) return null;
    let index = segmentUnder(point);
    if (index < 0) {
      let best = Infinity;
      layout.segments.forEach((r, i) => {
        const d = Math.abs(r.x + r.width / 2 - point.x);
        if (d < best) {
          best = d;
          index = i;
        }
      });
    }
    return layout.disabled?.[index] ? null : index;
  };

  const press = (point: { x: number; y: number }): boolean => {
    if (disabled || suspendLens) return false;
    const machine = relayout();
    const index = segmentAt(point);
    if (!machine || index === null) return false;
    machine.press(index, point);
    wake();
    return true;
  };
  /** The faint pill under a hovering mouse: only on the segment actually under it. */
  const hover = (index: number | null) => {
    if (hovered.current === index) return;
    hovered.current = index;
    machineRef.current?.hover(index);
    wake();
  };
  const move = (point: { x: number; y: number }) => {
    machineRef.current?.move(point);
    wake();
  };
  const release = (commit: boolean) => {
    const machine = machineRef.current;
    if (!machine) return;
    const index = machine.release(commit);
    if (commit) {
      commitIndex(index);
      clickGuard.mark();
    }
    wake();
  };

  useIsomorphicLayoutEffect(() => {
    const machine = machineRef.current;
    if (!disabled || !machine?.touching) return;
    pointer.current = null;
    machine.release(false);
    wake();
  }, [disabled, wake]);

  const padded = useDragPad(scene, bar, { down: press, move, up: release }, !disabled && !scrollable && !suspendLens);

  const select = useCallback((next: string) => setValue(next), [setValue]);
  const context = useMemo<SegmentedContext>(
    () => ({ value, kind, disabled, select, consumeClick: clickGuard.consume }),
    [value, kind, disabled, select, clickGuard],
  );

  // Roving focus: with no segment selected, the first enabled one takes the tab stop.
  useIsomorphicLayoutEffect(() => {
    if (!bar) return;
    const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)];
    if (items.some((item) => item.tabIndex === 0)) return;
    const first = items.find((item) => !item.disabled);
    if (first) first.tabIndex = 0;
  });

  const keyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || !bar) return;
    const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)].filter(
      (item) => !item.disabled && item.closest("[data-lg-segmented]") === bar,
    );
    const current = items.findIndex((item) => item === document.activeElement);
    if (current < 0) return;
    const rtl = getComputedStyle(bar).direction === "rtl";
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = current + (rtl ? -1 : 1);
        break;
      case "ArrowLeft":
        next = current + (rtl ? 1 : -1);
        break;
      case "ArrowDown":
        next = current + 1;
        break;
      case "ArrowUp":
        next = current - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = items[(next + items.length) % items.length];
    if (!target) return;
    target.focus();
    const nextValue = target.dataset.value;
    if (nextValue !== undefined) setValue(nextValue);
  };

  return (
    <>
      <div
        {...props}
        style={{
          ...(nativeTrack && trackStyle(light, floating, parentScene?.tintAmount, tint, trackStyleName)),
          ...(grow && { scale: "1" }),
          ...props.style,
        }}
        ref={mergedRef}
        role={kind === "radio" ? "radiogroup" : "tablist"}
        aria-orientation="horizontal"
        aria-disabled={disabled || undefined}
        data-lg-segmented=""
        data-lg-selection={selectionStyle}
        data-lg-ios={ios ? (light ? "light" : "dark") : undefined}
        data-lg-backdrop={nativeTrack || undefined}
        data-lg-track={toolbar || (nativeTrack && floating) ? trackStyleName : undefined}
        data-lg-recessed={recessed || undefined}
        data-lg-scrollable={scrollable || undefined}
        data-lg-native-labels={!labelsInGlass || undefined}
        onKeyDown={chain(keyDown, onKeyDown)}
        onPointerDown={chain((event: PointerEvent<HTMLDivElement>) => {
          // Touches on iOS go to the 120 Hz pad laid over the bar.
          if (event.defaultPrevented || event.button !== 0 || pointer.current !== null || !bar)
            return;
          if (padded && event.pointerType === "touch") return;
          hover(null);
          if (!press(pointIn(event, bar))) return;
          pointer.current = event.pointerId;
          capturePointer(bar, event.pointerId);
        }, onPointerDown)}
        onPointerMove={chain((event: PointerEvent<HTMLDivElement>) => {
          if (!bar) return;
          if (event.pointerId === pointer.current) move(pointIn(event, bar));
          else if (
            !floating &&
            event.pointerType === "mouse" &&
            pointer.current === null &&
            !disabled
          ) {
            const index = segmentUnder(pointIn(event, bar));
            hover(index < 0 ? null : index);
          }
        }, onPointerMove)}
        onPointerLeave={chain(() => hover(null), onPointerLeave)}
        onPointerUp={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.pointerId !== pointer.current) return;
          pointer.current = null;
          release(true);
        }, onPointerUp)}
        onPointerCancel={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.pointerId !== pointer.current) return;
          pointer.current = null;
          release(false);
        }, onPointerCancel)}
        onLostPointerCapture={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.pointerId !== pointer.current) return;
          pointer.current = null;
          release(false);
        }, onLostPointerCapture)}
      >
        <SurfaceContext value={surface}>
          <Context value={context}>
            {scrollable ? (
              <div data-lg-strip="" ref={strip} onScroll={relayout}>{children}</div>
            ) : children}
          </Context>
        </SurfaceContext>
      </div>
      {kind === "radio" && name !== undefined && (
        <input type="hidden" name={name} value={value ?? ""} />
      )}
    </>
  );
}

export interface GlassSegmentedItemProps extends Omit<
  ComponentPropsWithRef<"button">,
  "value" | "role"
> {
  value: string;
}

/** One segment: a real button, a `tab` or a `radio` by the control's kind. */
export function GlassSegmentedItem({
  value,
  disabled,
  onClick,
  children,
  ...props
}: GlassSegmentedItemProps) {
  const context = useContext(Context);
  if (!context) throw new Error("GlassSegmentedItem must be inside a GlassSegmented.");
  const selected = context.value === value;
  const off = disabled || context.disabled;
  return (
    <button
      {...props}
      type="button"
      role={context.kind === "radio" ? "radio" : "tab"}
      aria-selected={context.kind === "tabs" ? selected : undefined}
      aria-checked={context.kind === "radio" ? selected : undefined}
      tabIndex={selected ? 0 : -1}
      disabled={off}
      data-lg-segment=""
      data-value={value}
      data-selected={selected || undefined}
      onClick={chain((event: MouseEvent<HTMLButtonElement>) => {
        // A pointer press already chose through the lens; keyboard and assistive clicks land here.
        if (context.consumeClick()) return;
        if (!event.defaultPrevented) context.select(value);
      }, onClick)}
    >
      {children}
    </button>
  );
}
