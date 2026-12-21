/**
 * Tracks animations that can move a glass surface: those running on a surface or on any element
 * containing one (a dialog scaling in, a sheet sliding up). While any runs, every frame
 * re-measures every surface; otherwise their last measurement is reused.
 *
 * CSS transitions and animations announce themselves with events, unless they began before the
 * scene was there to listen (a page entrance, on a slow load). Those, and animations started
 * from script (`element.animate()`, and libraries built on it), are looked up with
 * `document.getAnimations()`: at most once per 16 ms while the loop runs, and immediately on the
 * next frame after press, click, key, or DOM mutation. The same scan also feeds the page capture
 * so `getAnimations()` runs at most once.
 *
 * Animations inside a surface don't move it; the capture handles what they repaint.
 */
export interface Activity {
    /** Whether anything that may move a surface is running. Call it from the frame loop. */
    readonly active: boolean;
    /** Whether anything already known to move a surface is running, without scanning the DOM. */
    peek(): boolean;
    /**
     * Whether anything that may move a surface is running. With `idle`, script animations are
     * scanned on the slower idle cadence unless input or a DOM mutation hinted a change.
     */
    check(idle: boolean): boolean;
    /** Bypass the scan throttle on the next check (e.g. after a DOM mutation). */
    hint(): void;
    /** Running non-CSS animations from the shared `document.getAnimations()` scan. */
    scriptedAnimations(): readonly Animation[];
    destroy(): void;
}
/** Script animations are looked up at most this often (ms) while active. */
export declare const SCAN_EVERY_MS = 16;
/** Script animations are looked up at most this often (ms) while idle without input or mutations. */
export declare const IDLE_SCAN_MS = 250;
export declare function createActivity(doc: Document, onChange: () => void): Activity;
