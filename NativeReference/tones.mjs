// Measure native backgrounds, averaging across glyph-free parts of each control.
// Run with a 1320 x 2868 screenshot launched with -calibrate YES.
import { execFileSync } from "node:child_process";
import { basename } from "node:path";
for (const file of process.argv.slice(2)) {
  const data = execFileSync(
    "ffmpeg",
    ["-v", "error", "-i", file, "-pix_fmt", "rgb24", "-f", "rawvideo", "-"],
    { maxBuffer: 16000000 },
  );
  if (data.length !== 1320 * 2868 * 3)
    throw Error("Expected the 3x iPhone 17 Pro Max simulator in portrait");
  function average(x, y) {
    let v = 0;
    for (let i = x * 3 - 5; i < x * 3 + 5; i++)
      for (let j = y * 3 - 5; j < y * 3 + 5; j++) v += data[3 * (j * 1320 + i)];
    return Math.round(v / 100);
  }
  const result = {};
  for (const [key, x, dy] of [
    ["ground", 7, 0],
    ["picker", 80, 0],
    ["selection", 105, 0],
    ["capsule", 302, 0],
    ["button", 371, 0],
    ["inline", 80, 54],
  ]) {
    result[key] = Array.from({ length: 7 }, (_, i) =>
      average(x, 84 + i * 114 + dy),
    );
  }
  console.log(basename(file), JSON.stringify(result));
}
