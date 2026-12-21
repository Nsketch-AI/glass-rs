import type { BackdropReading, DisplayListPatch, FrameUpdate, PreparedMotion } from "../protocol.js";
import type { Telemetry } from "../scene/telemetry.js";
/**
 * Starts the render worker now: creating its WebGL2 context and compiling its shaders takes a
 * while, and needs nothing from the page. The next render client adopts it.
 */
export declare function warmRenderWorker(): void;
export interface RenderClient {
    attach(surface: number, canvas: HTMLCanvasElement): void;
    detach(surface: number): void;
    display(patch: DisplayListPatch, transfer: Transferable[]): void;
    frame(frame: Omit<FrameUpdate, "type">): void;
    /** Tell the worker what the scene's surfaces can show, to link its shaders ahead of use. */
    prepare(motion: readonly PreparedMotion[]): void;
    /**
     * Frames posted and not yet presented; unbounded until the worker is ready. A frame posted
     * while it compiles would be drawn when it's done, showing the page as it was then.
     */
    inFlight(): number;
    onPresented(listener: (sequence: number, at: number) => void): () => void;
    /** What the worker measured behind surfaces it redrew (only readings that moved). */
    onBackdrop(listener: (readings: readonly BackdropReading[]) => void): () => void;
    dispose(): void;
}
/**
 * The page's side of the render worker. It starts the worker, hands it each surface's canvas
 * and forwards display list patches and frames. It counts frames posted against frames
 * presented so the pacer can keep at most a couple in flight.
 *
 * When the worker cannot draw (no OffscreenCanvas, no WebGL2 in workers, a shader that fails),
 * `onError` is called once and the client stops accepting frames until the scene detaches it.
 */
export declare function createRenderClient(options: {
    desynchronized: boolean;
    telemetry: Telemetry;
    onError(message: string): void;
    /** The worker can draw: frames posted from now on show the page as it is. */
    onReady(): void;
    onLost(): void;
}): RenderClient;
