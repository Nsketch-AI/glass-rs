/** Retarget from the current presentation, keeping the spring velocity on reversal. */
export declare function useGlassTransition(open: boolean, initial: boolean, draw: (progress: number) => void, { enabled, onRest, openResponse, openDamping, closeResponse, }?: {
    enabled?: boolean;
    onRest?: () => void;
    openResponse?: number;
    openDamping?: number;
    closeResponse?: number;
}): import("react").RefObject<import("../core/spring.js").Spring>;
