import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { GlassScene, GlassSegmented, GlassVideo } from "@nsketch-ai/glass";

// Compare a full motion trace before and after loading Rust, using the pinned
// Moerat equations as the independent JS reference. Exercise all three drag profiles.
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
      ["tabBar", "segmented", "ios"].map((profile) => trace(api, hz, profile)),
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
test("iOS picker keeps a 32 pt track fixed through lift, drag and release at 60 and 120 Hz", async () => {
  const api = await loadMotion();
  await api.preloadGlass();
  const picker = {
    bar: { x: 0, y: 0, width: 240, height: 32 },
    segments: [2, 82, 162].map((x) => ({ x, y: 2, width: 76, height: 28 })),
    dpr: 3,
  };
  for (const hz of [60, 120]) {
    const m = api.createLensMachine(picker, 1, { profile: "ios" });
    let frame;
    const step = (i) => {
      frame = m.advance(1 / hz, (i * 1000) / hz);
      assert.deepEqual(frame.bar, picker.bar);
      assert.equal(frame.barLight, 0);
    };
    m.press(1, { x: 120, y: 16 }, 0);
    for (let i = 1; i <= hz / 2; i++) step(i);
    assert.ok(Math.abs(frame.lens.width - 100) < 0.2);
    assert.ok(Math.abs(frame.lens.height - 44) < 0.2);
    m.move({ x: 270, y: 16 });
    let widest = 0;
    for (let i = hz / 2 + 1; i <= hz; i++) {
      step(i);
      widest = Math.max(widest, frame.lens.width);
    }
    assert.ok(widest > 101 && widest < 116);
    // The lens yields beyond the last slot while its bar stays anchored.
    assert.ok(frame.lens.x + frame.lens.width / 2 > 208);
    assert.equal(m.release(true, 1000), 2);
    for (let i = hz + 1; i <= hz * 2; i++) {
      step(i);
      if (i === hz + hz / 10) {
        assert.ok(frame.lift > 0 && frame.lift < 0.7);
        assert.ok(frame.pillAlpha > 0 && frame.pillAlpha < 0.6);
      }
    }
    assert.equal(frame.lift, 0);
    assert.equal(frame.pillAlpha, 1);
    assert.equal(frame.pill.x, 162);
  }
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

test("live texture reads respect object-fit, scroll, separate controls and filtering", async () => {
  const { sampledTexels } = await loadMotion();
  const item = {
    rect: { x: 20, y: 220, width: 200, height: 100 },
    source: { x: 100, y: 20, width: 400, height: 200 },
  };
  const sample = (boxes, dy = -200) =>
    sampledTexels(item, -10, dy, boxes, 2, 600, 240);
  const buttons = [
    [10, 20, 50, 60],
    [170, 20, 210, 60],
  ];
  assert.deepEqual(sample(buttons, 0), []);
  assert.deepEqual(sample(buttons), [
    [99, 19, 182, 102],
    [418, 19, 501, 102],
  ]);
  assert.deepEqual(sample([[0, 0, 300, 400]]), [[99, 19, 501, 221]]);
  assert.deepEqual(sample([[10, 20, 50, 60]], -220), [[99, 58, 182, 142]]);
  assert.deepEqual(
    sampledTexels(
      { ...item, rect: { ...item.rect, width: 0 } },
      0,
      0,
      buttons,
      3,
      600,
      240,
    ),
    [],
  );
});

test("the sampling region follows the stretched lens, never the shadow or an off-track pill", async () => {
  const { readBounds, frostReach, resolveMaterial } = await loadMotion();
  const body = { ...layout.bar, x: 0, y: 0 };
  const shape = { alpha: 1, lift: 0, magnify: 1, role: "body", rect: body };
  const pill = { ...shape, role: "pill", rect: { ...body, x: 500 } };
  assert.deepEqual(readBounds({ shapes: [shape, pill] }), [-4, -4, 264, 44]);
  const lens = { ...shape, role: "lens", lift: 1, rect: { ...body, x: -30 } };
  assert.ok(readBounds({ shapes: [shape, lens] })[0] < -34);
  assert.equal(frostReach(0), 0);
  assert.ok(frostReach(10) > 25);
  const opts = {
    appearance: "dark",
    kind: "regular",
    width: 240,
    height: 40,
    tint: null,
  };
  const base = resolveMaterial(opts),
    ios = resolveMaterial({ ...opts, preset: "ios-dark" });
  assert.ok(ios.shine < base.shine);
  for (const k of ["pull", "bezel", "falloff", "dispersion", "frost"])
    assert.equal(base[k], ios[k]);
});

test("iOS 27 regular glass matches sampled tones across the tint range", async () => {
  const { resolveMaterial } = await loadMotion();
  const anchors = {
    dark: [
      [32, 123, 146],
      [32, 116, 121],
      [32, 76, 83],
    ],
    light: [
      [103, 185, 254],
      [135, 201, 254],
      [183, 222, 254],
    ],
  };
  for (const appearance of ["light", "dark"]) {
    const options = {
      appearance,
      preset: "ios-" + appearance,
      width: 224,
      height: 128,
      tint: null,
    };
    for (let step = 0; step <= 100; step++) {
      const amount = step / 100;
      const face = resolveMaterial({
        ...options,
        kind: "regular",
        tintAmount: amount,
      });
      const response = (value) => {
        const x = Math.min(value / 255, face.gain / (2 * face.curve));
        return 255 * (face.lift + x * (face.gain - face.curve * x));
      };
      if (step % 50 === 0) {
        assert.deepEqual(
          [0, 128, 255].map((x) => Math.round(response(x))),
          anchors[appearance][step / 50],
        );
      }
      for (let x = 1; x <= 255; x++)
        assert.ok(response(x) >= response(x - 1) - 1e-5);
    }
    const clear = { ...options, kind: "clear" };
    assert.deepEqual(
      resolveMaterial({ ...clear, tintAmount: 0 }),
      resolveMaterial({ ...clear, tintAmount: 1 }),
    );
    for (const [name, amount] of [
      ["clear", 0],
      ["default", 0.5],
      ["tinted", 1],
    ]) {
      const regular = { ...options, kind: "regular" };
      assert.deepEqual(
        resolveMaterial({ ...regular, tintAmount: name }),
        resolveMaterial({ ...regular, tintAmount: amount }),
      );
    }
  }
});

test("small controls transmit highlights without changing Moerat", async () => {
  const { resolveMaterial } = await loadMotion();
  const opts = {
    kind: "regular",
    appearance: "dark",
    width: 44,
    height: 44,
    tint: null,
  };
  assert.deepEqual(
    resolveMaterial(opts),
    resolveMaterial({ ...opts, preset: "moerat" }),
  );
  const small = resolveMaterial({ ...opts, preset: "ios-dark" });
  const large = resolveMaterial({
    ...opts,
    preset: "ios-dark",
    width: 224,
    height: 128,
  });
  assert.ok(small.gain - small.curve > large.gain - large.curve);
  assert.equal(small.lift, large.lift);
});
