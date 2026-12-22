/**
 * Controllers: 120 Hz finger positions on iOS.
 *
 * iOS Safari delivers touch and pointer events at 60 Hz, but a native scroller's position moves
 * at the display's 120 Hz and can be read at any time. So a draggable glass control lays an
 * invisible, endless native scroller (a pad) over itself; the finger scrolls it, and the frame
 * loop reads its position twice per 120 Hz frame. Moving the finger right scrolls the content
 * left, so the finger is at `origin − scrolled`.
 *
 * - DPR-scaled: the scroller is laid out `dpr` times larger and scaled down by the same factor,
 *   so one scroll unit is one device pixel and positions have sub-point precision.
 * - Endless: 400 000 units of content, re-centred in multiples of 120 units whenever the pad has
 *   been idle for 150 ms, with the jump folded into an offset so readings stay continuous.
 * - Momentum is stopped on release by hiding overflow for one frame, unless the control asks to
 *   coast, in which case native momentum keeps feeding positions until the scroller settles.
 *
 * Touches only: mouse and pen events pass through to the control's own pointer handling.
 */
import type { Telemetry } from "../telemetry.js";
export interface Point {
    readonly x: number;
    readonly y: number;
}
export interface DragPadHandlers {
    /** Follow sideways drags only, and leave swipes up and down to the page. */
    readonly sideways?: boolean;
    /** A finger went down at `point` (the host's border-box px). Return false to ignore it. */
    down(point: Point): boolean;
    /** The finger moved; called from the frame loop, up to twice per 120 Hz frame. */
    move(point: Point): void;
    /** The finger lifted (`commit`) or the touch was cancelled. */
    up(commit: boolean): void;
    /** With this, native momentum continues after the lift and keeps reporting positions. */
    coast?(point: Point): void;
    /** Momentum came to rest (only with `coast`). */
    rest?(): void;
}
export interface DragPad {
    readonly element: HTMLElement;
    /** Whether a finger is on the pad. */
    readonly active: boolean;
    destroy(): void;
}
/**
 * Scroll content extent, re-centre period, idle time, how far a tap may stray, and how much of
 * its distance to the finger a sideways drag makes up with every touch event.
 */
export declare const pad: {
    readonly extent: 400000;
    readonly period: 120;
    readonly idleMs: 150;
    readonly haltFrames: 1;
    readonly slop: 10;
    readonly join: 0.25;
};
export interface DragPadEnvironment {
    /** Run `read` at the start of every loop tick until the returned function is called. */
    addSampler(read: () => void): () => void;
    /** Make sure the loop is running. */
    wake(): void;
    readonly telemetry: Telemetry;
}
/** Hide overflow for a few frames: the one way to stop native momentum where it is. */
export declare function haltScroll(scroller: HTMLElement, frames: number): void;
export declare function createDragPad(host: HTMLElement, handlers: DragPadHandlers, env: DragPadEnvironment): DragPad;
