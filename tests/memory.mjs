import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";

/** Just enough WebGL to follow which textures exist and how big they are. */
function textures() {
  const live = new Map();
  let bound = null;
  const gl = new Proxy(
    {
      MAX_TEXTURE_SIZE: "max",
      getParameter: () => 8192,
      createTexture: () => ({}),
      bindTexture: (_, texture) => void (bound = texture),
      texStorage2D: (_t, _l, _f, width, height) => void live.set(bound, width * height * 4),
      deleteTexture: (texture) => void live.delete(texture),
    },
    { get: (own, name) => own[name] ?? (() => null) },
  );
  return { gl, bytes: () => [...live.values()].reduce((sum, size) => sum + size, 0) };
}

const frame = (width, height) => ({ width, height, close() {} });
const MB = 1024 * 1024;

// A phone's grid scrolls video after video under its header. In shared pages the third one opened
// a 64 MB page, and nothing gave it back.
test("videos under glass cost their own size and give it back when they leave", async () => {
  const bundle = await build({
    configFile: false,
    logLevel: "silent",
    build: { write: false, lib: { entry: "vendor/moerat/src/render/atlas.ts", formats: ["es"] } },
  });
  const code = bundle[0].output[0].code;
  const { Atlas } = await import(
    "data:text/javascript;base64," + Buffer.from(code).toString("base64")
  );
  const { gl, bytes } = textures();
  const atlas = new Atlas(gl);
  atlas.put(1, frame(200, 40));
  const page = bytes();
  let most = 0;
  for (let id = 10; id < 40; id += 1) {
    atlas.put(id, frame(720, 1280), false, true);
    // A new frame of the same video goes in the same texture.
    atlas.put(id, frame(720, 1280), false, true);
    if (id >= 14) atlas.release(id - 4);
    most = Math.max(most, bytes());
  }
  assert.ok(most - page <= 5 * 720 * 1280 * 4, `held ${Math.round(most / MB)} MB`);
  for (let id = 36; id < 40; id += 1) atlas.release(id);
  assert.equal(bytes(), page);
  assert.ok(atlas.get(1), "text and icons keep their shared page");
});
