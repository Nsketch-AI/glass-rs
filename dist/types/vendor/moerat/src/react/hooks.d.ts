import { useLayoutEffect } from "react";
import type { Ref, RefCallback } from "react";
import type { Appearance, Rect, Shape } from "../protocol.js";
import type { GlassScene, GlassSurfaceHandle, GlassTone, SurfaceOptions } from "../scene/scene.js";
import type { DragPadHandlers } from "../scene/ios/drag-pad.js";
import type { TelemetryReport } from "../scene/telemetry.js";
import type * as EngineModule from "./engine.js";
export type Engine = typeof EngineModule;
export interface SceneContextValue {
    readonly tintAmount?: import("../core/material.js").TintAmount;
    readonly preset?: import("../core/material.js").GlassPreset;
    readonly material?: import("../protocol.js").MaterialKind;
    readonly appearance?: Appearance | "auto";
    readonly adaptive?: boolean;
    /** Null until the engine has loaded. */
    readonly scene: GlassScene | null;
    /** The loaded engine, set together with `scene`. */
    readonly engine: Engine | null;
    /**
     * CSS appearance while the engine is loading or if its import failed.
     */
    readonly fallback: Appearance | null;
    /** The scene's root element, where popups render over the page. */
    readonly root: HTMLElement | null;
}
export declare const SceneContext: import("react").Context<SceneContextValue | null>;
/** Fixed menu portals that must move with their containing popover. */
export declare const PopoverPortals: import("react").Context<Set<HTMLElement> | null>;
export declare const SurfaceContext: import("react").Context<GlassSurfaceHandle | null>;
/**
 * Glass inside a `GlassGroup` is drawn by the group: every member's shapes go into the group's
 * one surface, so neighbouring pieces melt into each other as they near (smooth-min).
 */
export interface GroupJoin {
    join(element: HTMLElement, options: SurfaceOptions): GlassSurfaceHandle;
}
export declare const GroupContext: import("react").Context<GroupJoin | null>;
/**
 * A menu takes over the exact stretched shape shown on the trigger's last frame.
 */
export declare const pressBodies: WeakMap<Element, Rect>;
/** Layout effect on the client, regular effect on the server to avoid SSR warnings. */
export declare const useIsomorphicLayoutEffect: typeof useLayoutEffect;
/** Safely capture a pointer without throwing in synthetic events or detached-node races. */
export declare function capturePointer(element: Element, pointerId: number): void;
/**
 * Tells the click that ends a pointer press, which the release already acted on, from a
 * keyboard or assistive one. `mark` it on release; `consume` is then true for one click.
 */
export declare function useClickGuard(): {
    mark(): void;
    consume(): boolean;
};
/** Whether the person asked for reduced motion; read when motion starts, so it follows changes. */
export declare const prefersReducedMotion: () => boolean;
/** Whether this component is inside a `<GlassScene>`, even while the engine is still loading. */
export declare const useHasGlassScene: () => boolean;
/** The nearest `<GlassScene>`'s scene, or null before it has mounted (and outside one). */
export declare const useGlassScene: () => GlassScene | null;
/** The loaded engine (motion machines and helpers), or null before it has loaded. */
export declare const useGlassEngine: () => Engine | null;
/** The surface this component is inside, or null. */
export declare const useGlassSurfaceContext: () => GlassSurfaceHandle | null;
/**
 * The scene's latest telemetry report, refreshed at the scene's report interval. Null until the
 * first report; reports only come while the scene's `telemetry` is on.
 */
export declare function useGlassTelemetry(): TelemetryReport | null;
/** Make `element` a glass surface of the nearest scene while both exist. */
export declare function useGlassSurface(options: SurfaceOptions): {
    ref: RefCallback<HTMLElement>;
    element: HTMLElement | null;
    surface: GlassSurfaceHandle | null;
};
/** Whether updating a surface made with `a` to `b` would change nothing. */
export declare function sameSurfaceOptions(a: SurfaceOptions, b: SurfaceOptions): boolean;
/**
 * The tone of the surface this component is inside (or of `surface`): "dark" glass wants light
 * labels, "light" glass dark ones. It follows what is behind small glass. Null outside a surface and before the engine has loaded.
 */
export declare function useGlassTone(surface?: GlassSurfaceHandle | null): GlassTone | null;
/** Several refs as one, keeping React 19 ref cleanups working. */
export declare function useMergedRef<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T>;
export declare function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T>;
/** A value that is either controlled by props or kept here, with one change callback. */
export declare function useControllable<T>(value: T | undefined, defaultValue: T, onChange: ((value: T) => void) | undefined): [T, (next: T) => void];
/** One frame of a surface's motion: its shapes and whether it is still moving. */
export type MotionStep = (now: number, dt: number, surface: GlassSurfaceHandle) => {
    shapes: Shape[];
    moving: boolean;
};
/**
 * When a motion step may be skipped. "still": after a frame that isn't moving, until `wake()`,
 * a re-render (a new step), or a change to the surface's size or corners. "layout": the same,
 * and also every frame something may have moved the layout the step reads.
 */
export type MotionSkip = "still" | "layout";
/**
 * A surface's motion as a scene `animate` callback. Shapes are only re-sent when they change.
 * While asleep (see `MotionSkip`) a frame costs a few comparisons: no step, no shapes.
 */
export declare function createSurfaceMotion(surface: GlassSurfaceHandle, layer: string, current: () => MotionStep, sameShapes: (a: readonly Shape[], b: readonly Shape[]) => boolean, sleep: ((now: number) => boolean) | null): {
    frame(now: number, dt: number): boolean;
    wake(): void;
};
/**
 * Drive a surface's shapes from a motion machine every frame. `step` returns the shapes for this
 * frame and whether it is still moving; shapes are only re-sent when they change. With `skip`,
 * call the returned `wake` (instead of `scene.requestFrame`) whenever input changes the motion.
 */
export declare function useSurfaceMotion(surface: GlassSurfaceHandle | null, layer: string, step: MotionStep, skip?: MotionSkip, options?: {
    readonly movesLayout?: boolean;
    readonly anchor?: Element | null;
}): () => void;
/**
 * Whether any animation or transition runs in `doc`, looked up once per frame (`now`): one may
 * be moving what glass is placed against, where the scene doesn't look (inside a surface).
 */
export declare function animationsRunningAt(now: number, doc: Document): boolean;
/**
 * The knob grows with the lens while it fades, as the library's thumbs always did, so a small
 * knob never shows inside a bigger lens. Written once the frame's callbacks are done, after the
 * scene has measured: the face is never measured, and its new box is laid out with the paint
 * instead of being forced in the middle of the frame.
 */
export declare function fitFace(face: HTMLElement | null, size: {
    width: number;
    height: number;
}, shapes: readonly Shape[]): void;
/** An element's border box in another element's px (before either's transforms). */
export declare function rectIn(element: Element, container: HTMLElement): Rect;
/** A pointer event's position in an element's px (before its transforms). */
export declare function pointIn(event: {
    clientX: number;
    clientY: number;
}, element: HTMLElement): {
    x: number;
    y: number;
};
/** Call both handlers: the component's own and the one passed in props. */
export declare function chain<E>(own: (event: E) => void, theirs: ((event: E) => void) | undefined): (event: E) => void;
/**
 * On iOS, lay a 120 Hz controller (an invisible endless scroller) over `element` for touches.
 * Mouse and pen input still reaches the element's own pointer handlers. Returns whether a pad
 * is in place, so touch pointer events can be left to it.
 */
export declare function useDragPad(scene: GlassScene | null, element: HTMLElement | null, handlers: DragPadHandlers, enabled?: boolean): boolean;
export declare function runMotion(scene: ReturnType<typeof useGlassScene>, tick: (now: number) => boolean, movesLayout?: boolean): () => void;
