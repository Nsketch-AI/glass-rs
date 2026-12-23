import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";

/** Just enough WebGL to follow which textures exist and how big they are. */
function textures() {
  const live = new Map();
  const uploads = [];
  let bound = null;
  const gl = new Proxy(
    {
      MAX_TEXTURE_SIZE: "max",
      getParameter: () => 8192,
      createTexture: () => ({}),
      bindTexture: (_, texture) => void (bound = texture),
      texStorage2D: (_t, _l, _f, width, height) => void live.set(bound, width * height * 4),
      deleteTexture: (texture) => void live.delete(texture),
      texSubImage2D: (_t, _l, x, y, width, height) => void uploads.push([x, y, width, height]),
    },
    { get: (own, name) => own[name] ?? (() => null) },
  );
  return { gl, uploads, bytes: () => [...live.values()].reduce((sum, size) => sum + size, 0) };
}

const frame = (width, height) => ({ width, height, close() {} });
const MB = 1024 * 1024;

async function loadAtlas() {
  const bundle = await build({
    configFile: false,
    logLevel: "silent",
    build: { write: false, lib: { entry: "vendor/moerat/src/render/atlas.ts", formats: ["es"] } },
  });
  const code = bundle[0].output[0].code;
  return import(
    "data:text/javascript;base64," + Buffer.from(code).toString("base64")
  );
}

// A phone's grid scrolls video after video under its header. In shared pages the third one opened
// a 64 MB page, and nothing gave it back.
test("videos under glass cost their own size and give it back when they leave", async () => {
  const { Atlas } = await loadAtlas();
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

// Every step of a scroll moves the glass over a new part of the video. Each used to be an upload.
test("a video scrolling under glass is uploaded once per picture", async () => {
  const { Atlas } = await loadAtlas();
  const { gl, uploads } = textures();
  const atlas = new Atlas(gl);
  const item = {
    bitmap: 1,
    owner: 0,
    rect: { x: 0, y: 0, width: 360, height: 640 },
    source: { x: 0, y: 0, width: 720, height: 1280 },
  };
  const glass = [[20, 100, 60, 140]];
  const picture = () => {
    atlas.put(1, frame(720, 1280), false, true);
    uploads.length = 0;
  };
  picture();
  atlas.sample(item, 0, 0, glass, 3);
  // Still, only what the glass reads is taken.
  assert.equal(uploads.length, 1);
  assert.ok(uploads[0][2] < 100 && uploads[0][3] < 100, `took ${uploads[0]}`);
  for (let step = 1; step < 5; step += 1) atlas.sample(item, 0, -18 * step, glass, 3);
  assert.equal(uploads.length, 2);
  picture();
  for (let step = 5; step < 9; step += 1) atlas.sample(item, 0, -18 * step, glass, 3);
  assert.deepEqual(uploads, [[0, 0, 720, 1280]]);
  // Once it stops, back to only what the glass reads.
  atlas.sample(item, 0, -150, glass, 3);
  picture();
  atlas.sample(item, 0, -150, glass, 3);
  assert.equal(uploads.length, 1);
  assert.ok(uploads[0][3] < 100, `took ${uploads[0]}`);
});
