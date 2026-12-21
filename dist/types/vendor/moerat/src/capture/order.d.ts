/**
 * Paint order, computed from the record tree without touching the DOM.
 *
 * Within a stacking context CSS paints: the context's own background, then descendants with a
 * negative z-index, then in-flow content in tree order, then positioned descendants with
 * z-index auto or 0 and those with a positive z-index, sorted by z-index then tree order. A
 * positioned element without a z-index is not a stacking context: its own positioned descendants
 * are sorted in the same list as it. Top-layer elements (modal dialogs, open popovers) come after
 * everything.
 *
 * The approximation: in-flow content is painted element by element (each box, then its
 * children), where CSS paints all block backgrounds of a context before its inline content and
 * floats in between. That only differs when an in-flow box overlaps the text of an earlier one.
 *
 * Orders are floats. After a change, the items that keep their relative order keep their number
 * (a longest increasing subsequence of the previous orders) and the rest are spread between
 * their neighbours, so inserting a message does not renumber every item after it.
 */
import type { Draft, ElementRecord } from "./types.js";
export declare function paintSequence(root: ElementRecord): Draft[];
/**
 * Give every draft an order that increases along `sequence`, keeping as many previous orders as
 * possible. `changed` is called for each draft whose order changed.
 */
export declare function assignOrders(sequence: readonly Draft[], changed: (draft: Draft) => void): void;
