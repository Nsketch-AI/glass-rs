import { morphFrame, type Morph } from "../motion/menu.js";
import type { Rect, Rgba } from "../protocol.js";
import type { GlassScene, GlassSurfaceHandle } from "../scene/scene.js";
export type PanelGeometry = Pick<Parameters<typeof morphFrame>[1], "panel" | "button" | "side">;
export declare function menuBody(rect: Rect, radius: number, merge: number, alpha?: number, tint?: Rgba | null): {
    role: "body";
    rect: Rect;
    radii: readonly [number, number, number, number];
    lift: number;
    magnify: number;
    alpha: number;
    merge: number;
    tint: Rgba | null;
    light: number;
};
export declare function resetTrigger(trigger: HTMLElement): void;
export declare function syncFaceProxy(host: HTMLElement | null, button: Rect, trigger: HTMLElement): void;
/** A single clock for the merging glass bodies, the trigger face and the clipped content. */
export declare function animatePanelMorph({ state, opening, geometry, trigger, mask, inner, proxy, scene, surface, radius, replace, listbox, popupTint, immediate, onClosed, }: {
    state: Morph;
    opening: boolean;
    geometry: React.RefObject<PanelGeometry | null>;
    trigger: HTMLElement;
    mask: HTMLElement;
    inner: HTMLElement;
    proxy: React.RefObject<HTMLElement | null>;
    scene: GlassScene | null;
    surface: GlassSurfaceHandle | null;
    radius: number;
    replace: boolean;
    listbox?: boolean;
    popupTint?: React.RefObject<string | null | undefined>;
    immediate?: boolean;
    onClosed: () => void;
}): (() => void) | undefined;
