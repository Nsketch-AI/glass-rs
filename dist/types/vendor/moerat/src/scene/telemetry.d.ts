/**
 * Counters for measuring the scene while it runs. Every module ticks named counters (a count and
 * summed milliseconds); once per report interval the totals go to subscribers and start again
 * from zero. The worker keeps its own counters and sends them over; they are merged in under
 * "worker.".
 *
 * Disabled telemetry costs one property read per call: nothing is counted, no timer runs and
 * `time` calls straight through. Marks are the exception: they are recorded once per name
 * whatever the state, so boot phases are on the performance timeline even when the counters
 * are turned on later.
 */
import type { TelemetryCounters } from "../protocol.js";
export type { TelemetryCounters } from "../protocol.js";
export interface Telemetry {
    readonly enabled: boolean;
    tick(name: string, ms?: number): void;
    time<T>(name: string, run: () => T): T;
    /** performance.mark once per name. */
    mark(name: string): void;
    merge(counters: TelemetryCounters): void;
    /** Listen to the renderer's existing batches independently of page reporting. */
    subscribeWorker(listener: (counters: TelemetryCounters) => void): () => void;
    /** Whether anyone reads the worker's counters: telemetry is on or a worker listener is. */
    readonly workerWanted: boolean;
    /** Called whenever `workerWanted` changes, so the worker counts only while it is wanted. */
    watchWorkerWanted(listener: (wanted: boolean) => void): () => void;
    subscribe(listener: (report: TelemetryReport) => void): () => void;
    setEnabled(enabled: boolean): void;
}
export interface TelemetryReport {
    readonly at: number;
    readonly intervalMs: number;
    readonly counters: TelemetryCounters;
}
/** The counter names the library ticks. Apps may tick their own next to them. */
export declare const TelemetryCounter: {
    /** A frame posted to the worker. */
    readonly frame: "page.frame";
    /** Measuring surfaces for a frame (ms). */
    readonly measure: "page.measure";
    /** Capturing DOM into display list patches (ms). */
    readonly capture: "page.capture";
    /** Items captured; `ms` carries the number of items when ticked once per capture. */
    readonly captureItems: "page.capture.items";
    /** A gap of `frameGapMs` or more between frames while something moves. */
    readonly gap: "page.gap";
    /** Optional: ticked once per posted frame with `ms` carrying the frames in flight. */
    readonly inFlight: "page.inflight";
    /** A controller position read. */
    readonly inputSample: "input.sample";
    /** A controller read that differed from the previous one. */
    readonly inputUnique: "input.unique";
    /** A frame the worker presented. */
    readonly workerPresent: "worker.present";
    /** Decoded video frames delivered to the worker for atlas upload. */
    readonly workerVideo: "worker.video";
    /** Repainting the display list into the scene texture (ms). */
    readonly workerUnderlay: "worker.underlay";
    /** Downsample and blur (ms). */
    readonly workerFrost: "worker.frost";
    /** The glass shader pass (ms). */
    readonly workerGlass: "worker.glass";
    /** Copying each surface into its placeholder canvas (ms). */
    readonly workerCopy: "worker.copy";
};
/** Frames further apart than this while moving count as a gap. */
export declare const frameGapMs = 20;
export declare function createTelemetry(options: {
    enabled: boolean;
    reportEveryMs?: number;
}): Telemetry;
