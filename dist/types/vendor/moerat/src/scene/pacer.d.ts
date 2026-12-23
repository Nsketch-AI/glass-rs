/**
 * The frame loop.
 *
 * Everywhere but iOS it is plain requestAnimationFrame: one tick per display frame.
 *
 * On iOS (where `GestureEvent` exists) rAF is held to 60 Hz while the display runs at 120, and
 * the worker's placeholder canvases can present at 120 (`desynchronized`). So the loop runs on
 * MessageChannel + setTimeout instead, phase-locked to an empty rAF loop: rAF timestamps give
 * the display's vsync phase, and ticks are scheduled on a grid of two samples per 120 Hz frame
 * (every 4.17 ms) from that phase, 1 ms early. A tick draws only if 5.75 ms have passed since the
 * last frame (allowing for timer quantisation), and only while at
 * most two frames are in flight (posted − presented), so the worker never queues stale frames.
 * The empty rAF loop also paces the boost that keeps ProMotion at 120 Hz.
 *
 * With nothing moving for 400 ms the loop parks: no timers, no rAF. It wakes on any request,
 * and an IntersectionObserver tripwire wakes it as soon as the page scrolls. A new picture under
 * still glass (a playing video) is not motion: `refresh` draws it on a single rAF and leaves the
 * loop parked, so a video in view doesn't hold the display at 120 Hz. The boost is held
 * for another second after parking, so a quick follow-up gesture starts at 120 Hz.
 */
import type { Telemetry } from "./telemetry.js";
import type { Boost } from "./ios/boost.js";
export declare const loop: {
    readonly displayHz: 120;
    readonly samplesPerFrame: 2;
    readonly leadMs: 1;
    /** The boost keeps going this long after the loop parks. */
    readonly holdMs: 1000;
    readonly parkAfterMs: 400;
    readonly framesInFlight: 2;
    /** On a phone, new pictures under still glass (videos, each on its own beat) are drawn at most
     * this often. */
    readonly refreshHz: 30;
    /** Keep real time at 30 Hz and across missed frames. Bound long stalls
     * to the 100 ms window used by the substepped motion machines. */
    readonly stepCapFrames: 12;
};
/** Leave 0.5 ms for clock rounding on top of the half-sample tolerance. */
export declare const minFrameMs: number;
export interface PacerOptions {
    /** True where `GestureEvent` exists: use the phase-locked timer loop and the boost. */
    readonly gesture: boolean;
    /** An iPhone or iPad: spend less on pictures that change under still glass. */
    readonly touchDevice: boolean;
    readonly boost: Boost | null;
    readonly telemetry: Telemetry;
    /** Read inputs for this tick (controllers). Runs every tick, drawn or not. */
    sample(now: number): void;
    /**
     * `draw`: something changed or is moving, so a frame is due. `motion`: something is moving, so
     * more frames follow. `awake`: keep ticking even without drawing (a finger is down, the page
     * may still be scrolling).
     */
    wants(now: number): {
        draw: boolean;
        motion: boolean;
        awake: boolean;
    };
    /** Frames posted and not yet presented. */
    inFlight(): number;
    /** Draw a frame; `dt` is seconds of motion to advance. Returns whether a frame was posted. */
    draw(now: number, dt: number): boolean;
    /** Advance motion without posting a frame, while the worker is behind. */
    step(now: number, dt: number): void;
    /** The loop is parking. */
    park(): void;
}
export interface Pacer {
    wake(): void;
    /** Draw what changed under the glass on the next frame, without starting the loop. */
    refresh(): void;
    /** Draw now, without waiting for the next frame: the first frame of a scene that just started. */
    drawNow(): void;
    /** Keep the boost running regardless of motion (a finger is down). */
    pin(pinned: boolean): void;
    readonly running: boolean;
    destroy(): void;
}
export declare function createPacer(options: PacerOptions): Pacer;
