/**
 * Every number the motion machines use, in one place. Springs are (dampingRatio, response seconds).
 */
import type { SpringParams } from "../core/spring.js";
/** The display rate the per-frame constants were tuned at. */
export declare const tunedHz = 120;
/** A lifted shape: rising, held at its peak, then falling. */
export interface LiftSprings {
    readonly rise: SpringParams;
    readonly fall: SpringParams;
    /**
     * Release while still rising: fall at once if the lift already peaked (true), or always
     * finish rising first so a quick tap still shows the whole lift (false).
     */
    readonly fallsIfPeakedOnRelease: boolean;
}
/** A lift counts as peaked at this value. */
export declare const peakAt = 0.99;
/** The light a press gathers in glass. Stepped in 1/120 s slices so it reads the same at any rate. */
export declare const pressLight: {
    readonly rise: {
        readonly dampingRatio: 0.8;
        readonly response: 0.18;
    };
    readonly fall: {
        readonly dampingRatio: 1;
        readonly response: 0.44;
    };
    readonly slice: number;
    /** Below this the light is gone. */
    readonly gone: 0.001;
    readonly restValue: 0.0005;
    readonly restRate: 0.005;
};
/** Pulling glass past its edge with a finger. */
export declare const stretch: {
    /** Furthest the pull can move an edge, px. */
    readonly limit: 32;
    readonly crossLimit: 12;
    readonly drift: 1.1;
    readonly resistance: 0.12;
    /** How much a pull along one axis squeezes the other. */
    readonly squeeze: 0.38;
    readonly segmentLimit: 6;
};
/** Proportional growth on a compact control, capped for a long capsule. */
export declare const press: {
    readonly lift: {
        rise: {
            dampingRatio: number;
            response: number;
        };
        fall: {
            dampingRatio: number;
            response: number;
        };
        fallsIfPeakedOnRelease: true;
    };
    readonly scale: number;
    readonly measuredSize: 90;
    readonly pullLimit: 32;
    readonly actionLimit: 4;
    readonly drift: 1.1;
    /** Every button grows by at least this much, px across its width. */
    readonly minimumGrow: 5.5;
    readonly follow: {
        readonly dampingRatio: 0.82;
        readonly response: 0.14;
    };
    readonly settle: {
        readonly dampingRatio: 0.62;
        readonly response: 0.33;
    };
};
/** The tab bar: a pill on the selected tab, lifted into a magnifying lens under a finger. */
export declare const lens: {
    readonly lift: {
        rise: SpringParams;
        fall: SpringParams;
        fallsIfPeakedOnRelease: true;
    };
    readonly tap: SpringParams;
    readonly snap: SpringParams;
    readonly follow: {
        readonly dampingRatio: 0.84;
        readonly response: 0.235;
    };
    readonly growRise: {
        readonly dampingRatio: 0.74;
        readonly response: 0.235;
    };
    readonly growFall: {
        readonly dampingRatio: 0.78;
        readonly response: 0.265;
    };
    readonly recoil: {
        readonly dampingRatio: 0.62;
        readonly response: 0.33;
    };
    readonly pressWidth: 1.047;
    readonly pressHeight: 1.06;
    readonly outsetAlong: 0.2;
    readonly outsetAcross: 0.2;
    readonly magnify: 1.12;
    readonly followSlopPx: 2;
    readonly minLiftMs: 190;
    readonly landing: {
        readonly spring: {
            readonly dampingRatio: 0.58;
            readonly response: 1.14;
        };
        readonly lag: 0.023;
        readonly maxOffset: 8;
        readonly compress: 1.5;
    };
};
/** A faint pill on the segment under a hovering pointer, sliding between segments. */
export declare const lensHover: {
    readonly fade: {
        readonly dampingRatio: 1;
        readonly response: 0.16;
    };
    readonly slide: {
        readonly dampingRatio: 0.9;
        readonly response: 0.15;
    };
    /** The hover pill's opacity, as a share of the selected pill's. */
    readonly ink: 0.48;
};
export interface DeformParams {
    readonly spring: SpringParams;
    readonly fastAt: number;
    readonly fastest: number;
    readonly jolt: number;
    readonly narrowest: number;
    readonly widest: number;
}
/**
 * The lens squashes along its path with speed and wobbles back when it stops: a spring whose
 * target is the speed, kicked the other way when the finger slows down.
 */
export declare const tabDrag: DeformParams;
export declare const tabTap: DeformParams;
/** A segmented control keeps its bar still and tracks the pointer more closely. */
export declare const segmentedLens: {
    readonly lift: {
        rise: {
            dampingRatio: number;
            response: number;
        };
        fall: SpringParams;
        fallsIfPeakedOnRelease: true;
    };
    readonly tap: {
        readonly dampingRatio: 0.84;
        readonly response: 0.34;
    };
    readonly snap: {
        readonly dampingRatio: 0.86;
        readonly response: 0.32;
    };
    readonly follow: {
        readonly dampingRatio: 0.82;
        readonly response: 0.14;
    };
    readonly outsetAlong: 0.4;
    readonly outsetAcross: 0.34;
    readonly followSlopPx: 3;
    readonly magnify: 1.19;
    readonly minLiftMs: 180;
};
export declare const segmentedDeform: DeformParams;
export declare const iosLens: {
    readonly lift: {
        readonly rise: SpringParams;
        readonly fall: SpringParams;
        readonly fallsIfPeakedOnRelease: true;
    };
    readonly follow: {
        readonly dampingRatio: 0.92;
        readonly response: 0.174;
    };
    readonly pullLimit: 22;
    readonly resistance: 0.44;
    readonly recoil: {
        readonly dampingRatio: 0.9;
        readonly response: 0.45;
    };
    readonly fillFade: SpringParams;
    readonly fillReturn: SpringParams;
    readonly settle: {
        readonly start: 0.15;
        readonly peak: 0.222;
        readonly end: 0.43;
        readonly fillDip: 0.26;
        readonly labelDim: 0.145;
    };
    readonly endCompression: 0.065;
    readonly outsetAlong: 0.43;
    readonly outsetAcross: number;
    readonly magnify: 1.035;
    readonly followSlopPx: 1;
    readonly minLiftMs: 110;
    readonly tap: {
        readonly dampingRatio: 0.84;
        readonly response: 0.34;
    };
    readonly snap: {
        readonly dampingRatio: 0.86;
        readonly response: 0.32;
    };
};
export declare const iosDeform: DeformParams;
export declare const iosSquashAcross = 1.19;
export declare const segmentedSquashAcross = 2.4;
export declare const tabSquashAcross = 2;
/** A pill that follows the row under a pointer in lists and menus. */
export declare const highlight: {
    readonly fade: {
        readonly dampingRatio: 1;
        readonly response: 0.28;
    };
    readonly slide: {
        readonly dampingRatio: 0.9;
        readonly response: 0.15;
    };
    readonly leadSeconds: 0.012;
    readonly maxLead: 0.18;
};
/** A 37 × 24 slider thumb rises into a 58 × 38 lens. */
export declare const slider: {
    readonly growX: number;
    readonly growY: number;
    readonly lift: {
        rise: {
            dampingRatio: number;
            response: number;
        };
        fall: {
            dampingRatio: number;
            response: number;
        };
        fallsIfPeakedOnRelease: true;
    };
    readonly follow: {
        readonly dampingRatio: 1;
        readonly response: 0.315;
    };
    readonly edge: {
        readonly dampingRatio: 0.78;
        readonly response: 0.24;
    };
    readonly pullLimit: 12;
    readonly pullStretch: 0.2;
    readonly trackSqueeze: 0.4;
    readonly deform: {
        readonly spring: {
            readonly dampingRatio: 0.5;
            readonly response: 0.415;
        };
        readonly fastAt: 520;
        readonly fastest: 0.1;
        readonly jolt: 7.4;
        /** Seconds of velocity difference, bounded in CSS px. */
        readonly lag: 0.011;
        readonly maxOffset: 4.5;
        readonly narrowest: -0.135;
        readonly widest: 0.13;
    };
};
/** Switch thumb. A 32 × 20 face becomes a 50 × 33 lens. */
export declare const thumb: {
    readonly travel: {
        readonly dampingRatio: 0.84;
        readonly response: 0.31;
    };
    readonly follow: {
        readonly dampingRatio: 0.82;
        readonly response: 0.23;
    };
    /** Maximum pull as a fraction of the thumb's travel. */
    readonly pullLimit: 0.4;
    readonly lift: {
        rise: SpringParams;
        fall: SpringParams;
        fallsIfPeakedOnRelease: true;
    };
    /** A tap stays glass until the thumb has crossed the track. */
    readonly minLiftMs: 200;
    readonly growX: 0.45;
    readonly growY: 0.325;
    readonly stretchMax: 0.075;
    readonly stretchPerSpeed: 0.00055;
    readonly stretchSpring: {
        readonly dampingRatio: 0.48;
        readonly response: 0.2;
    };
    /** Dragging from the opposite half commits after this share of the width. */
    readonly dragCommit: 0.4;
    readonly dragSlop: 3;
};
