import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { GlassSegmented, preloadGlass } from "../dist/index.js";
import encoded from "../dist/kernel.js";

test("WASM loads and exports readable motion and rim buffers", async () => {
  assert.equal(await preloadGlass(), true);
  const {
    instance: { exports: api },
  } = await WebAssembly.instantiate(Buffer.from(encoded, "base64"));
  const ptr = api.advance(0, 0, 0, 0, 1, 1, 1 / 60);
  const frame = new Float32Array(api.memory.buffer, ptr, 6);
  assert.ok(frame[0] > 0 && frame[0] < 1 && frame[4] > 1);
  const offset = api.rim(260, 40, 20, 1);
  const rgba = new Uint8Array(api.memory.buffer, offset, 260 * 40 * 4);
  assert.ok(rgba[130 * 4 + 3] > 80);
  assert.equal(rgba[(20 * 260 + 130) * 4 + 3], 0);
});
test("server output contains an accessible selected radio", () => {
  const html = renderToString(
    createElement(GlassSegmented, {
      "aria-label": "Period",
      items: [
        { label: "Day", value: "d" },
        { label: "Week", value: "w" },
      ],
      defaultValue: "w",
    }),
  );
  assert.match(html, /role="radiogroup"/);
  assert.match(html, /aria-checked="true"[^>]*>Week/);
});
