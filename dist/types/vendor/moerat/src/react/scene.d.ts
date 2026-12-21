import type { ComponentPropsWithRef } from "react";
import type { GlassPreset, TintAmount } from "../core/material.js";
import type { Appearance, MaterialKind } from "../protocol.js";
import type { GlassScene as Scene } from "../scene/scene.js";
export interface GlassSceneProps extends ComponentPropsWithRef<"div"> {
    /** Capture a wider ancestor for overlays that render in a portal, such as document.body. */
    captureRoot?: HTMLElement;
    /**
     * Capture the scene's closest ancestor matching this selector (its scroller, say), found when
     * the scene mounts: unlike `captureRoot` it needs no render that has already found the element.
     * `captureRoot` wins when both are given.
     */
    captureClosest?: string;
    /** Use ios-auto for background-driven light and dark glass. Omit for Moerat. */
    preset?: GlassPreset;
    /** Default material for surfaces. Default: "regular". */
    material?: MaterialKind;
    /** Default: follows `prefers-color-scheme`. */
    appearance?: Appearance | "auto";
    /**
     * How tinted regular glass is: "clear", "tinted",
     * or 0 (clear) to 1 (tinted). Default: "default" (0.5). The clear material doesn't take it.
     */
    tintAmount?: TintAmount;
    /** Clear glass only. The default preserves the backdrop. "system" uses the iOS Clear tone curve. */
    clearStyle?: "transparent" | "system";
    /** CSS color drawn where the page is transparent. Default: the first opaque background up the tree. */
    backdrop?: string;
    /** Count frames and timings for `useGlassTelemetry`. Default: false. */
    telemetry?: boolean;
    /**
     * Adapt glass to what is behind it (small regular glass flips light/dark, clear glass dims
     * bright content, labels follow `data-lg-tone`). Enabled by default for Moerat and ios-auto.
     */
    adaptive?: boolean;
    /** Highlights that follow the pointer (or device tilt) on every surface. Default: false. */
    specular?: boolean;
}
/**
 * Starts loading the engine and warming a renderer now, ahead of the next `<GlassScene>`, so
 * glass is drawn sooner after it mounts. Call it as early as the app starts, and again ahead of a
 * scene that mounts later (a popover's, when the pointer reaches its trigger): every scene has a
 * renderer of its own, and the one warmed here is taken by the next scene to mount.
 */
export declare const preloadGlassEngine: () => void;
type SceneOptions = Parameters<Scene["configure"]>[0];
/** Whether configuring a scene made with `a` to `b` would change nothing. */
export declare function sameSceneOptions(a: SceneOptions, b: SceneOptions): boolean;
/**
 * The root of an app with glass. Its children are the content glass refracts; glass surfaces
 * anywhere inside it are drawn by one renderer. The engine (scene, capture, renderer, motion)
 * loads when the first scene mounts; until then components render as plain DOM and
 * `useGlassScene()` returns null.
 */
export declare function GlassScene({ captureRoot, captureClosest, preset, material, appearance, tintAmount, clearStyle, backdrop, telemetry, adaptive, specular, children, ref, ...props }: GlassSceneProps): import("react").JSX.Element;
export {};
