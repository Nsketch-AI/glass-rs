/**
 * The glass scene: owns the render worker's client, the DOM capture, telemetry and the frame
 * loop, and turns the app's glass elements into one `frame` message per tick.
 *
 * A frame: run motion callbacks (they may write styles), then read: measure the surfaces that
 * might have moved, flush pending capture patches, read scroll offsets; then post one message.
 * Layout is never written between the reads and the post; canvas placement changes are applied
 * after posting.
 */
import type { Appearance, MaterialKind, PreparedMotion, Radii, Shape } from "../protocol.js";
import type { GlassPreset, TintAmount } from "../core/material.js";
import type { RadiusSpec } from "../core/geometry.js";
import type { DragPad, DragPadHandlers } from "./ios/drag-pad.js";
import type { Telemetry } from "./telemetry.js";
export interface GlassSceneOptions {
    readonly preset?: GlassPreset;
    /** The element whose content glass refracts. Default: `document.body`. */
    readonly root?: HTMLElement;
    /** Default material for surfaces. Default: "regular". */
    readonly material?: MaterialKind;
    /** Default: follows `prefers-color-scheme`. */
    readonly appearance?: Appearance | "auto";
    /**
     * How tinted regular glass is: "clear" shows more of what is behind, "tinted" frosts it more, or a
     * number from 0 (clear) to 1 (tinted). Default: "default" (0.5). Clear
     * glass (`material: "clear"`, meant for controls over media) doesn't change with it.
     */
    readonly tintAmount?: TintAmount;
    /** Clear only. Preserve backdrop blacks or use the brighter SwiftUI clear material. */
    readonly clearStyle?: "transparent" | "system";
    /**
     * CSS color drawn where the page is transparent (an app over a see-through window).
     * Default: the first opaque background from the root up, else white or black by appearance.
     */
    readonly backdrop?: string;
    /** Count frames and timings and report them to `telemetry.subscribe`. Default: false. */
    readonly telemetry?: boolean;
    /**
     * Adapt glass to what is behind it: small regular glass flips between
     * light and dark, shadows deepen over text, clear glass dims bright content, and each surface
     * reports the tone its labels should take (`data-lg-tone`, `onTone`). Default: true.
     */
    readonly adaptive?: boolean;
    /**
     * Every surface's default for `specular`: highlights that follow the pointer, or the device's
     * tilt. Default: false.
     */
    readonly specular?: boolean;
}
export interface SurfaceOptions {
    /** Corners: "capsule", one radius, or each corner. Default: the element's border-radius. */
    readonly radius?: RadiusSpec;
    /**
     * How the corners curve, for the body and every shape on the surface that doesn't set its own:
     * 0 for circular arcs, 1 for continuous corners. Default: 1.
     */
    readonly smoothing?: number;
    /** Default: the scene's material. */
    readonly material?: MaterialKind;
    /** Override the scene's regular glass tint for this surface. */
    readonly tintAmount?: TintAmount;
    /** CSS color laid over the glass; alpha is its strength. */
    readonly tint?: string | null;
    /**
     * Draw the surface's own text and icons in the glass (their DOM copies turn transparent), so
     * a lens passing over them magnifies them. Default: false.
     */
    readonly labelsInGlass?: boolean;
    /** The element supplies its own frosted fill. Draw the refracting rim above it. */
    readonly compositeBackdrop?: boolean;
    /**
     * How far the canvas reaches outside the element on each side, px. Default: room for the
     * material's shadow, plus `overhang`, plus the ring of a `lensHeight` lens.
     */
    readonly bleed?: number;
    /** How far shapes may reach outside the element (press growth, a lifted lens), px. */
    readonly overhang?: number;
    /** The height of the tallest lifted lens the surface shows, so its shadow ring fits. */
    readonly lensHeight?: number;
    /** Glass floating above content (menus, popovers, dialogs): panel look and deeper shadow. */
    readonly floating?: boolean;
    /**
     * Light or dark glass for this surface whatever the scene's appearance (a media viewer that
     * is always dark). Default: the scene's.
     */
    readonly appearance?: Appearance;
    /**
     * Draw the element's own box as glass. Turn off for surfaces that only show extra shapes
     * (a thumb's lens). Default: true.
     */
    readonly body?: boolean;
    /** Adapt to what is behind (see the scene's `adaptive`). Default: the scene's. */
    readonly adaptive?: boolean;
    /** 0..1: the shadow moving from resting glass's towards floating glass's (see material). */
    readonly shadowLift?: number;
    /**
     * Highlights along the rim that follow the pointer, or the device's tilt where the browser
     * reports it. Default: false.
     */
    readonly specular?: boolean;
    /** The shadow will lift (a menu's button): keep room for a floating shadow from the start. */
    readonly liftable?: boolean;
    /**
     * Keep the canvas in place when the element gets smaller, for glass that grows back.
     * A browser can show a resized canvas's picture in its old box for a frame.
     */
    readonly steady?: boolean;
}
/**
 * The tone of a surface's glass as resolved against what is behind it: "dark" glass wants light
 * labels, "light" glass dark ones. Small regular glass flips with its backdrop; large regular
 * glass keeps its appearance; clear glass carries light labels except over flat light content.
 */
export type GlassTone = Appearance;
export interface GlassSurfaceHandle {
    readonly id: number;
    readonly element: HTMLElement;
    /** The element's size before transforms, as last measured. */
    readonly size: {
        readonly width: number;
        readonly height: number;
    };
    /** The body's resolved corners at its current size. */
    readonly radii: Radii;
    /** How the corners curve (see `SurfaceOptions.smoothing`). */
    readonly smoothing: number;
    /**
     * The tone labels on this surface should take, resolved against what is behind it. Also on
     * the element as `data-lg-tone`, which the library's styles use for the default label color.
     */
    readonly tone: GlassTone;
    /** Called whenever `tone` changes. Returns a function that stops listening. */
    onTone(listener: (tone: GlassTone) => void): () => void;
    /**
     * Extra shapes (lens, pill, thumb) in the surface's px, replacing those previously set under
     * the same `layer`. A shape with role "body" replaces the default body.
     */
    setShapes(shapes: readonly Shape[], layer?: string): void;
    update(options: SurfaceOptions): void;
    remove(): void;
}
export interface GlassScene {
    readonly root: HTMLElement;
    readonly telemetry: Telemetry;
    readonly material: MaterialKind;
    readonly appearance: Appearance;
    /** Whether the person asked for reduced motion. */
    readonly reducedMotion: boolean;
    /** Whether input can come from 120 Hz controllers (iOS, iPadOS). */
    readonly controllers: boolean;
    /** Why glass is unavailable, once the renderer has failed (surfaces then fall back to CSS). */
    readonly error: string | null;
    addSurface(element: HTMLElement, options?: SurfaceOptions): GlassSurfaceHandle;
    surfaceOf(element: Element): GlassSurfaceHandle | null;
    /**
     * Run `callback` every frame, before surfaces are measured; it may write styles. Return true
     * while still moving, which keeps frames coming. Returns a function that stops it.
     * Pass `{ movesLayout: false }` for shape-only animations that do not change any surface's DOM
     * box, so the scene skips re-measuring every other surface on screen each frame.
     */
    animate(callback: (now: number, dt: number) => boolean, options?: {
        readonly movesLayout?: boolean;
    }): () => void;
    /** Feed a canvas or video element's frames live. Returns a stop function. */
    addSource(element: HTMLCanvasElement | HTMLVideoElement): () => void;
    /** Recapture an element's subtree (or everything) before the next frame. */
    invalidate(element?: Element): void;
    /** Draw a frame soon (something changed that the scene can't see). */
    requestFrame(): void;
    /**
     * Whether surfaces may have moved since the last frame: a scroll, a resize, a change to the
     * page, an animation that moves glass, or motion still running. Read it from `animate`
     * callbacks: glass placed from the layout only needs to read the layout again then.
     */
    readonly layoutChanged: boolean;
    /**
     * The number of the frame being prepared, and of the newest one on screen for a surface's
     * element (-1 while its canvas waits for a new size). Content moved along with shapes follows
     * `shown`, so it keeps to the glass however far that trails the page.
     */
    frameOf(element: HTMLElement): {
        readonly next: number;
        readonly shown: number;
    };
    /**
     * Resolves once every visible surface's glass is on screen and settled: the engine has loaded,
     * the capture holds everything under glass, adaptive glass has heard what is behind it, nothing
     * is moving, and the frame showing all of that has been presented. Resolves at once when glass
     * is unavailable (surfaces show their fallback) or the scene is gone. An app can keep its window
     * hidden until then, so the glass is there in its first frame; glass that keeps moving (a CSS
     * animation under it) never settles, so wait for it with a limit.
     */
    drawn(): Promise<void>;
    configure(options: Omit<GlassSceneOptions, "root">): void;
    /**
     * Lay an invisible endless scroller over `host` that reports touch drags at the display's
     * rate. Null where controllers aren't used (anything but iOS): use pointer events there.
     */
    createDragPad(host: HTMLElement, handlers: DragPadHandlers): DragPad | null;
    destroy(): void;
}
/** Whether a surface shows the CSS fallback body while waiting for its first glass frame. */
export declare const previewsFallback: (element: Element, body: boolean) => boolean;
export declare function primeEngineModules(createRenderClient: typeof import("../render/client.js").createRenderClient, createCapture: typeof import("../capture/index.js").createCapture): void;
export declare function createGlassScene(options?: GlassSceneOptions): GlassScene;
/**
 * What surfaces can show beyond their resting glass, read from their options: a lens over no body
 * is a switch's or slider's thumb, a lens over a body a tab bar's or segmented control's.
 */
export declare function preparedMotion(records: Iterable<{
    readonly options: {
        readonly body: boolean;
        readonly lensHeight: number;
    };
}>): PreparedMotion[];
