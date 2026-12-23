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
const picker = {
  bar: { x: 0, y: 0, width: 240, height: 32 },
  segments: [2, 82, 162].map((x) => ({ x, y: 2, width: 76, height: 28 })),
  dpr: 3,
};
test("iOS picker keeps a 32 pt track fixed through lift, drag and release at 60 and 120 Hz", async () => {
  const api = await loadMotion();
  await api.preloadGlass();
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
    assert.ok(frame.lens.width < 100 && frame.lens.height > 44);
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
test("iOS video picker follows the measured lift and restores the selection without a second fade", async () => {
  const { createLensMachine, lensShapes, preloadGlass } = await loadMotion();
  await preloadGlass();
  for (const hz of [60, 120]) {
    const machine = createLensMachine(picker, 2, { profile: "ios" });
    let elapsed = 0;
    function step() {
      elapsed += 1000 / hz;
      return machine.advance(1 / hz, elapsed);
    }
    machine.press(2, { x: 200, y: 16 }, 0);
    for (let i = 1; i <= hz / 2; i++) {
      machine.move({ x: Math.max(40, 200 - (400 * i) / hz), y: 16 });
      const frame = step();
      if (i === hz / 12) {
        // At 83 ms the native white selection still has a milky fill.
        assert.ok(frame.pillAlpha > 0.35 && frame.pillAlpha < 0.45);
        assert.ok(frame.pillAlpha > 1 - frame.lift);
      }
      if (i === hz / 3) {
        assert.ok(Math.abs(frame.lens.width - 108) < 1.5);
        assert.ok(Math.abs(frame.lens.height - 40) < 1);
      }
    }
    assert.equal(machine.release(true, elapsed), 0);
    const frames = Array.from({ length: hz / 2 }, step);
    const at = (ms) => frames[Math.round((ms * hz) / 1000) - 1];
    assert.ok(Math.abs(at(100).pillAlpha - 0.48) < 0.06);
    assert.ok(Math.abs(at(167).pillAlpha - 0.73) < 0.05);
    for (let i = 1; i < frames.length; i++)
      assert.ok(
        frames[i].pillAlpha >= frames[i - 1].pillAlpha,
        `opacity reversal at frame ${i} (${hz} Hz)`,
      );
    assert.ok(at(220).pillAlpha > 0.87);
    assert.ok(at(450).pillAlpha > 0.99);
    const shapes = lensShapes(at(220), {
      restBar: picker.bar,
      bar: "capsule",
      segment: null,
      nativeTrack: true,
    });
    assert.equal(shapes.find((shape) => shape.role === "pill").light, 0);
  }
});

test("interrupting the iOS picker release preserves the current fill and respects reduced motion", async () => {
  const { createLensMachine } = await loadMotion();
  let reduced = false;
  const machine = createLensMachine(picker, 1, {
    profile: "ios",
    reducedMotion: () => reduced,
  });
  const point = { x: 120, y: 16 };
  machine.press(1, point, 0);
  machine.advance(0.5, 500);
  machine.release(true, 500);
  const before = machine.advance(0.22, 720);
  machine.press(1, point, 720);
  const after = machine.advance(0, 720);
  assert.equal(after.pillAlpha, before.pillAlpha);
  assert.ok(machine.advance(0.05, 770).pillAlpha < after.pillAlpha);
  machine.advance(0.45, 1220);
  machine.release(true, 1220);
  const early = machine.advance(0.1, 1320);
  assert.ok(machine.advance(0.12, 1440).pillAlpha > early.pillAlpha);
  reduced = true;
  const still = machine.advance(1 / 60, 1457);
  assert.equal(still.pillAlpha, 1);
  assert.equal(still.lift, 0);
});

test("iOS track markup is stable before hydration on a dark device", () => {
  const render = () => renderToString(createElement(
    GlassScene, { preset: "ios-auto" },
    createElement(GlassSegmented, {
      material: "regular", floating: true, track: "glass",
      items: [{ label: "A", value: "a" }, { label: "B", value: "b" }],
    }),
  ));
  const server = render();
  const { CSS, matchMedia } = globalThis;
  try {
    globalThis.CSS = { supports: () => true };
    globalThis.matchMedia = () => ({ matches: true });
    assert.equal(render(), server);
  } finally {
    if (CSS === undefined) delete globalThis.CSS;
    else globalThis.CSS = CSS;
    if (matchMedia === undefined) delete globalThis.matchMedia;
    else globalThis.matchMedia = matchMedia;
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
  assert.equal(base.system, null);
  // The system bends inward only, so its wider blur never needs a wider read.
  assert.ok(ios.frost > base.frost && ios.system);
  // Lenses and thumbs still take their softer iOS highlight from here.
  assert.ok(ios.shine < base.shine && ios.sheen < base.sheen);
});

test("iOS glass fades between light and dark without a jump", async () => {
  const { resolveMaterial, mixMaterials } = await loadMotion();
  for (const size of [44, 128])
    for (const tintAmount of [0, 0.5, 0.65, 0.8, 1]) {
      const [light, dark] = ["light", "dark"].map((appearance) =>
        resolveMaterial({
          kind: "regular", appearance, preset: "ios-" + appearance, tintAmount,
          floating: false, width: size, height: size, tint: null,
        }),
      );
      for (const behind of [0, 128, 255]) {
        const at = (step) => systemFlat(mixMaterials(light, dark, step / 100).system, behind);
        for (let step = 1; step <= 100; step++)
          assert.ok(
            Math.abs(at(step) - at(step - 1)) < 4,
            `${size} px at tint ${tintAmount} over ${behind}: ${at(step - 1)} to ${at(step)}`,
          );
      }
    }
});

// What the shader's systemFace makes of an even backdrop, 0..255 (glass.frag.glsl).
function systemFlat(system, value) {
  const x = value / 255;
  let y = x * (1 - system.shade * x);
  y = system.black + (system.white - system.black) * y;
  y += (1 - y) * system.fill;
  const { dark } = system;
  const [white, black] = [1 - 0.5 * dark, 0.9 - 0.775 * dark];
  const weight = (y + (1 - 2 * y) * dark) ** 3 * system.bleed;
  y += (black + (white - black) * x - y) * weight;
  return 255 * Math.min(1, y + (1 - 0.875 * dark - y) * system.cover);
}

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
      const response = (value) =>
        systemFlat(face.system, value);
      if (step % 50 === 0)
        [0, 128, 255].forEach((x, i) => {
          const native = anchors[appearance][step / 50][i];
          assert.ok(
            Math.abs(response(x) - native) <= 6,
            `${appearance} ${amount} on ${x}: ${response(x)}, native ${native}`,
          );
        });
      // Dark glass eases down a little over near-white, as Apple's does (129 to 121).
      const rising = appearance === "dark" ? 180 : 255;
      for (let x = 1; x <= rising; x++)
        assert.ok(response(x) >= response(x - 1) - 1e-5);
      if (amount === 0.5)
        for (const [x, native] of appearance === "dark"
          ? [[160, 125], [191, 129], [224, 128], [240, 125]]
          : [[64, 168], [191, 229]])
          assert.ok(Math.abs(response(x) - native) <= 6, `${response(x)} on ${x}, native ${native}`);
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
  // Swatches of Apple's 44 pt button and 128 pt panel on black, gray and white.
  for (const [face, native] of [[small, [32, 134, 185]], [large, [32, 116, 121]]])
    [0, 128, 255].forEach((x, i) =>
      assert.ok(Math.abs(systemFlat(face.system, x) - native[i]) <= 3));
});

test("Clear preserves the backdrop or follows the iOS system curve independently of Regular tint", async () => {
  const { resolveMaterial } = await loadMotion();
  for (const appearance of ["dark", "light"]) {
    const options = {
      appearance,
      width: 144,
      height: 144,
      kind: "clear",
      tint: null,
    };
    const ios = { ...options, preset: "ios-" + appearance };
    const reference = resolveMaterial(options);
    for (const tintAmount of [0, 0.5, 1]) {
      assert.deepEqual(resolveMaterial({ ...ios, tintAmount }), reference);
      const system = resolveMaterial({
        ...ios,
        tintAmount,
        clearStyle: "system",
      });
      assert.deepEqual(
        [0, 128, 255].map((value) => {
          const x = value / 255;
          return Math.round(
            255 * (system.lift + x * (system.gain - system.curve * x)),
          );
        }),
        [32, 154, 255],
      );
    }
  }
});

test("the light Photos toolbar preserves contrast over video and returns to its resting size", async () => {
  const { adaptMaterial, resolveMaterial, resolveTone, createLensMachine } =
    await loadMotion();
  const input = {
    kind: "regular",
    appearance: "light",
    flips: true,
    toolbar: true,
  };
  const light = resolveMaterial({
    ...input,
    preset: "ios-light",
    width: 260,
    height: 48,
    tint: null,
  });
  const reading = (luma) => ({ luma, contrast: 0, bright: 0, detail: 0 });
  assert.equal(resolveTone(input, reading(0.23), "light"), "light");
  assert.equal(resolveTone(input, reading(0.02), "light"), "dark");
  assert.equal(resolveTone(input, reading(0.1), "dark"), "dark");
  assert.equal(resolveTone(input, reading(0.23), "dark"), "light");
  assert.equal(adaptMaterial(light, reading(1), "light", 0, true).dim, 0);
  assert.equal(adaptMaterial(light, reading(0.2), "light").dim, 0);
  assert.ok(adaptMaterial(light, reading(0.2), "light", 0, true).dim > 0.075);
  const layout = {
    bar: { x: 0, y: 0, width: 260, height: 48 },
    segments: [0, 1, 2].map((i) => ({
      x: 4 + (260 * i) / 3,
      y: 4,
      width: 260 / 3 - 8,
      height: 40,
    })),
  };
  for (const hz of [60, 120]) {
    const m = createLensMachine(layout, 1, { profile: "iosToolbar" });
    m.press(1, { x: 130, y: 24 }, 0);
    const step = (i) => m.advance(1 / hz, (1000 * i) / hz);
    for (let i = 1; i < hz; i++) step(i);
    const held = step(hz);
    assert.ok(Math.abs(held.lens.width * 1.06 - 110) < 1);
    assert.ok(Math.abs(held.lens.height * 1.06 - 60.5) < 1);
    m.release(true, 1000);
    for (let i = hz + 1; i < hz * 2; i++) step(i);
    const rest = step(hz * 2);
    assert.equal(rest.lift, 0);
    assert.equal(rest.pill.height, 40);
    assert.equal(rest.pillAlpha, 1);
  }
});

test("iOS Auto follows sustained contrast in either OS theme without reacting to a flash", async () => {
  const { initialAdapt, resolveMaterial, resolveTone, settle, stepAdapt } =
    await loadMotion();
  for (const appearance of ["light", "dark"]) {
    const input = {
      kind: "regular",
      appearance,
      flips: true,
      toolbar: true,
      automatic: true,
    };
    const look = { ...input, tint: null, width: 260, height: 48 };
    assert.deepEqual(
      resolveMaterial({ ...look, preset: "ios-auto" }),
      resolveMaterial({ ...look, preset: "ios-" + appearance }),
    );
    const levels = (luma) => ({ luma, contrast: 0, detail: 0, bright: luma });
    const pinned = { ...input, flips: false };
    assert.equal(
      resolveTone(pinned, levels(appearance === "light" ? 0 : 1), appearance),
      appearance,
    );
    assert.equal(resolveTone(input, levels(0.45), appearance), appearance);
    for (const hz of [60, 120]) {
      let state = initialAdapt(appearance);
      function hold(luma, seconds) {
        state = settle(state, input, levels(luma)).state;
        for (let n = 0; n < seconds * hz; n++)
          state = stepAdapt(state, input, 1 / hz, false).state;
      }
      hold(0.17, 0.1);
      assert.equal(state.tone, "dark");
      hold(0.94, 0.25);
      hold(0.2, 0.25);
      assert.equal(state.tone, "dark");
      assert.equal(state.mix, 1);
      hold(0.6, 0.5);
      assert.equal(state.tone, "light");
      assert.ok(state.mix > 0 && state.mix < 1);
      hold(0.45, 1);
      assert.equal(state.mix, 0);
      assert.equal(state.labels, 0);
      hold(0.1, 1);
      assert.equal(state.mix, 1);
    }
  }
});

test("regular iOS glass transmits progressively less detail across the tint slider", async () => {
  const { resolveMaterial, trackStyle } = await loadMotion();
  const options = { kind: "regular", width: 40, height: 40, tint: null };
  for (const appearance of ["dark", "light"]) {
    let previous = 1;
    let lastBlurred = 0;
    for (let step = 0; step <= 100; step++) {
      const tintAmount = step / 100;
      const { system } = resolveMaterial({
        ...options, appearance, preset: "ios-" + appearance, tintAmount,
      });
      // The share of a fine stripe's contrast left in the glass, before its tone.
      const detail = (1 - system.haze) * (1 - (system.darken + system.lighten) / 2);
      assert.ok(detail >= 0 && detail < previous);
      assert.ok(previous === 1 || previous - detail < 0.02);
      previous = detail;
      // The composited center clears and tints in the same direction.
      const filter = trackStyle(appearance === "light", true, tintAmount)["--lg-track-filter"];
      const blurred = Number(filter.match(/opacity\(([\d.]+)\)$/)[1]);
      assert.ok(blurred > lastBlurred);
      lastBlurred = blurred;
    }
    assert.equal(previous, 0);
    assert.equal(lastBlurred, 1);
    for (const tintAmount of [0, 0.5, 1]) {
      const moerat = resolveMaterial({ ...options, appearance, preset: "moerat", tintAmount });
      assert.equal(moerat.system, null);
    }
  }
});
