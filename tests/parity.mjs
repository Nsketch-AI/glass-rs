import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { GlassScene, GlassSegmented, GlassVideo } from "@nsketch-ai/glass";

// Compare a full motion trace before and after loading Rust, using the pinned
// Moerat equations as the independent JS reference. Exercise both drag profiles.
async function loadMotion() {
  const bundle = await build({
    configFile: false,
    logLevel: "silent",
    build: { write: false, lib: { entry: "tests/trace.ts", formats: ["es"] } },
  });
  const code = bundle[0].output[0].code;
  return import(
    "data:text/javascript;base64," + Buffer.from(code).toString("base64")
  );
}
const layout = {
  bar: { x: 0, y: 0, width: 260, height: 40 },
  segments: [4, 88, 172].map((x) => ({ x, y: 4, width: 84, height: 32 })),
  dpr: 3,
};
function trace(api, hz, profile) {
  const m = api.createLensMachine(layout, 0, { profile });
  m.press(0, { x: 46, y: 20 }, 0);
  const out = [];
  for (let i = 1; i <= hz * 2; i++) {
    const t = i / hz;
    if (i === hz) m.release(true, 1000);
    else if (i < hz)
      m.move({
        x: 120 - 152 * Math.cos(t * 3 * Math.PI),
        y: 20 + 40 * Math.sin(t * 4 * Math.PI),
      });
    out.push(m.advance(1 / hz, t * 1000));
  }
  return out;
}
function compare(a, b) {
  if (typeof a === "number")
    assert.ok(Math.abs(a - b) < 1e-8, a + " differs from " + b);
  else if (a && typeof a === "object")
    for (const k of Object.keys(a)) compare(a[k], b[k]);
  else assert.equal(a, b);
}
test("Moerat drag, stretch, reversal, edge resistance and release match in WASM", async () => {
  const api = await loadMotion();
  const run = () =>
    [60, 120].flatMap((hz) =>
      ["tabBar", "segmented"].map((profile) => trace(api, hz, profile)),
    );
  const before = run();
  assert.ok(
    before[0].some((frame) => frame.lens.width > 84 && frame.lift > 0.95),
  );
  const solve = () =>
    [0.6, 1, 1.2].map((dampingRatio) =>
      api.solveSpring({ dampingRatio, response: 0.4 }, 75, -110, 0.053),
    );
  const expected = solve();
  assert.equal(await api.preloadGlass(), true);
  assert.ok(api.solve({ dampingRatio: 1, response: 0.4 }, 75, -110, 0.053));
  compare(expected, solve());
  compare(before, run());
});
test("package renders a video and radio group on the server", () => {
  const html = renderToString(
    createElement(
      GlassScene,
      null,
      createElement(GlassVideo, {
        src: "/clip.mp4",
        muted: true,
        playsInline: true,
      }),
      createElement(GlassSegmented, {
        items: [
          { label: "A", value: "a" },
          { label: "B", value: "b" },
        ],
        "aria-label": "Mode",
      }),
    ),
  );
  assert.match(html, /data-lg-scene/);
  assert.match(html, /<video/);
  assert.match(html, /role="radiogroup"/);
  assert.match(html, /data-lg-segmented/);
});

test("canvas includes the full shadow and grows for a pull in any direction", async () => {
  const { lensCanvasRoom } = await loadMotion();
  const shadow = { blur: 48, x: 0, y: 8, spread: 0 };
  const rect = layout.bar;
  const room = (before, delta) =>
    lensCanvasRoom(
      168,
      before,
      rect,
      [{ rect: { ...rect, ...delta } }],
      shadow,
    );
  const compact = room(undefined, {});
  assert.ok(compact < 168 && compact >= 83);
  for (const delta of [{ x: -42 }, { x: 42 }, { y: -42 }, { y: 42 }]) {
    assert.equal(room(compact, delta), 168);
    assert.equal(room(168, {}), 168);
  }
});
