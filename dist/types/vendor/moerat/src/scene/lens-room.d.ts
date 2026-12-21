import type { Material, Shape } from "../protocol.js";
export declare const initialLensRoom = 112;
/**
 * WebKit commits the whole placeholder, even its transparent edges. Reserve less
 * than the maximum pull if the full draw bounds fit. Keep the larger allocation
 * after a long pull so the canvas never shrinks during the spring's release.
 */
export declare function lensCanvasRoom(original: number, previous: number | undefined, size: {
    width: number;
    height: number;
}, shapes: readonly Pick<Shape, "rect">[], shadow: Material["shadow"]): number;
