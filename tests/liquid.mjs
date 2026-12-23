import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { GlassLiquidPanel } from "@nsketch-ai/glass";

const bundle = await build({
  configFile: false,
  logLevel: "silent",
  build: { write: false, lib: { entry: "vendor/moerat/src/motion/liquid.ts", formats: ["es"] } },
});
const api = await import(
  "data:text/javascript;base64," + Buffer.from(bundle[0].output[0].code).toString("base64")
);

const panel = { width: 256, height: 220 };
const geometry = { panel, button: { x: 224, y: 0, width: 32, height: 32 }, radius: 32 };

function play(state, opening, hz = 60, seconds = 3) {
  api.aimLiquid(state, opening, geometry);
  const frames = [];
  for (let i = 0; i <= hz * seconds; i++) {
    const moving = api.stepLiquid(state, i ? 1 / hz : 0);
    frames.push({ time: i / hz, moving, ...api.liquidFrame(state, geometry) });
    if (!moving) break;
  }
  return frames;
}
const at = (frames, time) => frames.find((frame) => frame.time >= time - 1e-6);

test("the menu starts inside its button, lands exactly on the panel and melts back", () => {
  const state = api.createLiquid();
  const opening = play(state, true);
  const { rect } = opening[0].menu;
  assert.ok(rect.x >= 224 && rect.x + rect.width <= 256 && rect.y >= 0 && rect.y + rect.height <= 32);
  assert.deepEqual(opening.at(-1).menu, { rect: { x: 0, y: 0, ...panel }, radius: 32 });
  assert.ok(opening.at(-1).time < 1.2);
  const closing = play(state, false);
  assert.equal(closing.at(-1).face.alpha, 1);
  assert.ok(closing.at(-1).time < 0.8);
});

test("a neck joins the two drops on the way out and is gone at rest", () => {
  const opening = play(api.createLiquid(), true, 120);
  const pieces = (frame) => frame.path.split("M").length - 1;
  assert.ok(opening.some((frame) => pieces(frame) === 3));
  const last = opening.at(-1);
  assert.equal(api.neck(last.menu, last.source, 0), "");
  for (const frame of opening) assert.doesNotMatch(frame.path + frame.rim, /NaN|Infinity/);
});

test("the rows never leave the glass", () => {
  const state = api.createLiquid();
  for (const { menu, labels } of [...play(state, true), ...play(state, false)]) {
    const [top, right, bottom, left] = labels.clip.match(/-?[\d.]+(?=px)/g).map(Number);
    // The rows scale about the middle of their top edge.
    const x = panel.width / 2 + labels.x + (left - panel.width / 2) * labels.scale;
    const y = labels.y + top * labels.scale;
    const width = (panel.width - left - right) * labels.scale;
    const height = (panel.height - top - bottom) * labels.scale;
    for (const [clip, glass] of [[x, menu.rect.x], [y, menu.rect.y], [width, menu.rect.width], [height, menu.rect.height]])
      assert.ok(Math.abs(clip - glass) < 0.1, `${clip} is not ${glass}`);
  }
});

test("the motion is the same at 30, 60 and 120 frames a second", () => {
  const [slow, normal, fast] = [30, 60, 120].map((hz) => play(api.createLiquid(), true, hz));
  for (const time of [0.1, 0.2, 0.3]) {
    const width = at(fast, time).menu.rect.width;
    assert.ok(Math.abs(at(normal, time).menu.rect.width - width) < 3);
    assert.ok(Math.abs(at(slow, time).menu.rect.width - width) < 6);
  }
});

test("reduced motion skips straight to the end, and a menu can turn back halfway", () => {
  const still = api.createLiquid();
  api.aimLiquid(still, true, geometry, true);
  assert.equal(api.stepLiquid(still, 0), false);
  assert.deepEqual(api.liquidFrame(still, geometry).menu.rect, { x: 0, y: 0, ...panel });
  const state = api.createLiquid();
  api.aimLiquid(state, true, geometry);
  for (let i = 0; i < 8; i++) api.stepLiquid(state, 1 / 60);
  const before = api.liquidFrame(state, geometry).menu.rect.width;
  const turned = play(state, false);
  assert.ok(Math.abs(turned[0].menu.rect.width - before) < 1);
  assert.equal(turned.at(-1).moving, false);
});

test("the panel renders its rows on the server", () => {
  const html = renderToString(
    createElement(GlassLiquidPanel, { open: true, trigger: { current: null } }, "Rename"),
  );
  assert.match(html, /data-lg-liquid-labels[^>]*>Rename/);
});
