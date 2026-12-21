/**
 * How tinted regular glass is: from 0, "clear" (more of what is behind shows through, sharper), to 1, "tinted" (frostier, a
 * milkier face in light, a darker one in dark). "default" is 0.5. Only regular glass takes it: the clear material is a different glass, for
 * controls over media.
 */
export type TintAmount = number | "clear" | "default" | "tinted";
/** A `TintAmount` as a number in 0..1. */
export declare function tintAmountOf(amount: TintAmount | undefined): number;
