/**
 * The library's only CSS, injected once per document, first in <head>.
 *
 * Two parts:
 * - Machinery (unlayered): canvas placement, isolation and the invisible iOS helpers. Apps have
 *   no reason to restyle these, and an app rule that did (a layered `canvas { position: ... }`
 *   reset) would break drawing, so they stay out of any layer.
 * - Everything else, in `@layer liquid-glass`. A page that declares that layer itself (for
 *   example `@layer reset, liquid-glass, app;`, so its reset sits below the library's defaults)
 *   keeps the place it chose. Otherwise the sheet goes first in the document, so the layer is
 *   declared before any app layer and has the lowest priority: every app rule wins over it,
 *   whatever its specificity. The look can also be tuned with the `--lg-*` custom properties
 *   read below, set anywhere up the tree.
 *
 * Glass whose tone flipped against the app's appearance (small regular glass over light content
 * in dark mode, clear glass over a photo in light mode) gives its own text the tone's color
 * (`--lg-label-light`, `--lg-label-dark`). The color was chosen for the app's appearance and no longer reads, so it is
 * `!important` (a `button { color: inherit }` reset would otherwise keep it); descendants with a
 * color of their own keep it, and the variables, `adaptive: false` or `[data-lg-tone]` rules
 * are the ways to change it.
 *
 * The tab bar owns its tabs' measure: their icons are drawn at `--lg-tab-icon-size` and the
 * selected tab takes `--lg-tab-selected-color` (system blue by default), `!important` too, so an app's `.icon { width }`
 * or `button { color: inherit }` can't shrink or bleach them; the variables are the way to change
 * them.
 *
 * Hidden labels (`[data-lg-labels]`, where the worker draws the text in the glass) must win over
 * any app `color`, so they are `!important` inside the layer. Important declarations reverse the
 * layer order: important rules in the first-declared layer beat important rules in later layers
 * and unlayered ones, and any important rule beats normal ones, so only an inline `!important`
 * style can show those labels again. Unlayered, an app's layered `!important` would beat them.
 */
export declare const boostClass = "lg-boost";
export declare const boostPacerClass = "lg-boost-pacer";
export declare const boostMarkClass = "lg-boost-mark";
export declare const padClass = "lg-pad";
export declare const padScrollerClass = "lg-pad-scroller";
export declare const tripwireClass = "lg-tripwire";
export declare const freshClass = "lg-fresh";
/** What the boost holds, styled inside its own shadow root. */
export declare const boostCss = "\n.lg-boost-pacer{position:absolute;top:0;left:0;width:8px;height:8px;overflow:scroll;scrollbar-width:none;pointer-events:none}\n.lg-boost-pacer::-webkit-scrollbar{display:none}\n.lg-boost-pacer>*{visibility:hidden}\n.lg-boost-mark{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;background:color-mix(in srgb,currentColor 1%,transparent);animation:lg-rate 1s linear infinite}\n@keyframes lg-rate{to{transform:translateX(1px)}}\n";
export declare function injectStyles(doc?: Document | undefined): void;
