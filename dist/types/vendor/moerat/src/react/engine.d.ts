/**
 * Everything the React bindings need beyond React itself: the scene and the motion machines.
 * `<GlassScene>` loads this module with `import()` when it mounts, so importing the React entry
 * costs only the components; the files in `react/` may import from here with `import type` only.
 */
export { createGlassScene, primeEngineModules } from "../scene/scene.js";
export { computedRadii } from "../scene/surface.js";
export { resolveRadii } from "../core/geometry.js";
export { resolveColor } from "../core/color.js";
export { press, slider, thumb } from "../motion/constants.js";
export { createPressMachine, pressShapes } from "../motion/press.js";
export { createLensMachine, lensRoom, lensShapes } from "../motion/lens.js";
export { createHighlightMachine, highlightShapes } from "../motion/highlight.js";
export { createSwitchMachine } from "../motion/switch.js";
export { createSliderMachine } from "../motion/slider.js";
export { thumbShapes } from "../motion/thumb.js";
export { sameShapes } from "../motion/shape.js";
