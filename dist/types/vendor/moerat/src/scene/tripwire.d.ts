/**
 * Wakes the parked frame loop the moment the page scrolls.
 *
 * A parked loop listens to nothing that runs per frame. Scroll events would wake it, but iOS
 * delivers them late during a fling. An IntersectionObserver is told by the compositor instead:
 * when the loop parks, a 1 px wide marker is laid across the top edge of the viewport, half in and
 * half out (4 device pixels each way). Any scroll of a few device pixels pushes it past 5% or 95%
 * visible, and the observer fires.
 */
export interface Tripwire {
    /** Lay the marker across the viewport's top edge where the page is now. */
    arm(): void;
    destroy(): void;
}
export declare function createTripwire(tripped: () => void): Tripwire | null;
