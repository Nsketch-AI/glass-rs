import type { Appearance, BackdropReading, Material, MaterialKind, Rgba } from "../protocol.js";
/**
 * How glass adapts to what is behind it, so what sits on it stays readable. The worker measures
 * each surface's backdrop (mean luma, variation, bright share; `BackdropReading`) and the page
 * decides:
 *
 * - Regular glass is adaptive. Under Moerat, small pieces (controls, toolbars, tab bars) flip between light
 *   and dark glass with what is behind them, and so do the symbols and text on them. Large
 *   pieces stay fixed. The ios-auto preset also adapts large surfaces. Fine detail behind a surface softens its
 *   color and deepens its shadow to keep labels legible.
 * - Clear glass has no adaptive look of its own: it stays transparent and needs a dimming layer
 *   between it and bright content for what is on it (bright, bold symbols and text) to read.
 *   That layer is black, up to 35% over bright content and none over dark content, applied by the glass itself, in proportion to how bright the content is.
 *
 * Adapting is meant to be noticed rarely. Content scrolling under glass changes every reading,
 * so the glass acts only on a reading that would change it visibly (a step of its dimming or
 * frost, or a tone it should take), eases into it, and takes a new tone only once the content has
 * called for it for a moment: scrolling past a bright line doesn't flip the labels and back.
 *
 * Everything is pure: a state goes in with the time step, the next state comes out.
 */
/** A backdrop reading without its surface id (see `BackdropReading`). */
export type BackdropLevels = Omit<BackdropReading, "id">;
export interface AdaptState {
    /** The readings acted on, or null before the first. */
    readonly target: BackdropLevels | null;
    /** The latest readings, averaged for clear glass (see `hear`). */
    readonly heard: BackdropLevels | null;
    /** What the glass shows now: eases toward `target`. */
    readonly shown: BackdropLevels | null;
    /** The resolved tone: dark glass (light labels) or light glass (dark labels). */
    readonly tone: Appearance;
    /** 0 = light glass, 1 = dark glass; eases toward `tone` (the flip's crossfade). */
    readonly mix: number;
    /**
     * 0 = dark labels (the "light" tone), 1 = light labels; eases toward `tone`. Clear glass's
     * dimming layer, which only light labels need, fades with it.
     */
    readonly labels: number;
    /** The tone the content calls for when it isn't `tone`, and for how long it has, seconds. */
    readonly pending: Appearance | null;
    readonly pendingFor: number;
}
export interface AdaptInput {
    readonly kind: MaterialKind;
    /** The appearance the surface would have without adapting (the scene's or its own). */
    readonly appearance: Appearance;
    /** Whether the surface may flip (regular, small, not floating, appearance not pinned). */
    readonly flips: boolean;
    /** Use the same background thresholds in either OS color scheme. */
    readonly automatic?: boolean;
    /** The light bottom toolbar tolerates dimmer media before changing tone. */
    readonly toolbar?: boolean;
    /** The tone a strong tint calls for (`tintTone`), which no backdrop overrides. */
    readonly tintTone?: Appearance | null;
}
/** A tint at least this opaque decides its labels' tone. */
export declare const STRONG_TINT = 0.45;
/**
 * The tone a strong tint calls for, whatever is behind the glass: light labels (the "dark"
 * tone) on a dark or saturated tint, dark labels on a pale one. Null for a faint tint, or a
 * midtone one either label reads on.
 */
export declare function tintTone(tint: Rgba | null): Appearance | null;
/**
 * When small regular glass flips: each appearance has a band of mean luma. Below the band the glass is dark, above it light, inside
 * it keeps what it was. Both bands favor the scene's appearance on midtones.
 */
export declare const HYSTERESIS: Readonly<Record<Appearance, readonly [low: number, high: number]>>;
/** The dimming layer for clear glass over bright content. */
export declare const CLEAR_DIM = 0.35;
/**
 * Extra dimming for clear glass over busy content (text, fine detail) with bright parts: its
 * bright strokes compete with the bright labels whatever the mean. Up to 0.6 in all.
 */
export declare const CLEAR_BUSY_DIM = 0.25;
/** Frost (Gaussian sigma, CSS px) clear glass takes over dense text. */
export declare const CLEAR_DETAIL_FROST = 3;
/** Regular glass's shadow: how much stronger over text, how much lighter over flat light. */
export declare const SHADOW_OVER_TEXT = 1.5;
export declare const SHADOW_OVER_LIGHT = 0.5;
export { TONE_FADE_S } from "./tone.js";
/** How long content must call for a new tone before the glass and its labels take it, seconds. */
export declare const TONE_HOLD_S = 0.35;
export declare function initialAdapt(appearance: Appearance): AdaptState;
/** Whether a regular surface of this size flips light/dark with its backdrop. */
export declare function isSmall(width: number, height: number, floating: boolean): boolean;
export declare function readingLevels(reading: BackdropReading): BackdropLevels;
/**
 * The tone labels on the glass should take. A strong tint decides it outright (`tintTone`).
 * Otherwise regular glass that doesn't flip keeps its
 * appearance. Small regular glass flips with hysteresis. Clear glass carries light labels
 * (its content is meant to be bright) except over flat, light content, where dark labels read
 * without any dimming.
 */
export declare function resolveTone(input: AdaptInput, levels: BackdropLevels | null, previous: Appearance): Appearance;
/**
 * Whether a new backdrop reading differs enough from the current one to act on. Below this the
 * adapted glass would change by less than a visible step, so the reading is dropped and the
 * surface keeps its pixels (and partial redraws stay partial). Clear glass is judged by what it
 * would show: its dimming, its frost and its tone.
 */
export declare function meaningfulChange(input: AdaptInput, tone: Appearance, current: BackdropLevels | null, next: BackdropLevels): boolean;
/** Take in a reading from the worker: what the surface hears (see `heard`). */
export declare function hear(state: AdaptState, input: AdaptInput, reading: BackdropLevels): AdaptState;
/**
 * Act on what a surface (or the group it adapts with) hears, when it would visibly change the
 * glass (see `meaningfulChange`). Returns the next state and whether it changed.
 */
export declare function settle(state: AdaptState, input: AdaptInput, levels: BackdropLevels): {
    state: AdaptState;
    changed: boolean;
};
/** Levels averaged by weight (a surface's area): what a group of glass hears as one. */
export declare function combineLevels(parts: readonly {
    readonly levels: BackdropLevels;
    readonly weight: number;
}[]): BackdropLevels | null;
/** Advance one frame of `dt` seconds. Returns the next state and whether it is still moving. */
export declare function stepAdapt(state: AdaptState, input: AdaptInput, dt: number, reducedMotion: boolean): {
    state: AdaptState;
    moving: boolean;
};
/** Cross-fade two materials resolved for light and dark glass: `mix` 0 is `light`. */
export declare function mixMaterials(light: Material, dark: Material, mix: number): Material;
/**
 * Clear glass dims bright content. Regular glass preserves local color over photos and
 * quiets the backdrop behind labels over text.
 */
export declare function adaptMaterial(material: Material, levels: BackdropLevels | null, tone: Appearance,
/** How far the labels are light (see `AdaptState.labels`); the tone's by default. */
labels?: number, toolbar?: boolean): Material;
