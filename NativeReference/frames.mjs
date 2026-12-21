// Analyze iOS 27 Pro Max recordings made with -paired YES -trace YES.
// Keep display timestamps and compare both panels in the same decoded frame.
import { spawn, execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { once } from "node:events";
// -toolbar YES has the web panel above the native bottom bar. Crop both
// around the rail center at 3 pixels/pt, native first for both layouts.
const toolbar = process.argv.includes("--toolbar");
const file = process.argv[2];
const [nativeY, webY] = toolbar ? [2714, 445] : [938, 1967];
// The bottom bar sits 154 px above the screen edge. Leave enough
// room below it so ffmpeg never silently shifts a crop back on screen.
const center = toolbar ? 86 : 80;
const above = center * 1.5;
if (!file)
  throw new Error(
    "Pass a simulator MP4 captured with the trace marker enabled",
  );
const stem = file.replace(/\.mp4$/i, "");
const times = execFileSync(
  "ffprobe",
  [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_frames",
    "-show_entries",
    "frame=best_effort_timestamp_time",
    "-of",
    "csv=p=0",
    file,
  ],
  { encoding: "utf8" },
)
  .split("\n")
  .map(parseFloat)
  .filter(Number.isFinite);
const ff = spawn(
  "ffmpeg",
  [
    "-v",
    "error",
    "-i",
    file,
    "-filter_complex",
    `format=yuv444p,split[a][b];[a]crop=960:282:180:${nativeY - above}[A];[b]crop=960:282:180:${webY - above}[B];[A][B]vstack,scale=640:376,settb=1/60,setpts=N`,
    "-enc_time_base",
    "1:60",
    "-fps_mode",
    "passthrough",
    "-pix_fmt",
    "rgb24",
    "-f",
    "rawvideo",
    "-",
  ],
  { stdio: ["ignore", "pipe", "inherit"] },
);
const exit = once(ff, "close");
const half = 640 * 188 * 3,
  frame = Buffer.alloc(half * 2),
  rows = [];
function markerX(frame, offset) {
  let xsum = 0,
    n = 0;
  for (let y = center + 84; y < center + 99; y++)
    for (let x = 0; x < 640; x++) {
      let i = offset + (y * 640 + x) * 3;
      if (frame[i] > 175 && frame[i + 1] < 95 && frame[i + 2] > 175) {
        n++;
        xsum += x;
      }
    }
  return n >= 12 ? 60 + xsum / n / 2 : null;
}
function measure(frame) {
  // Each panel is sampled at two pixels per point. Both probes avoid
  // the controls, drop shadows and magenta input trace.
  let total = 0,
    rim = 0,
    bg = 0,
    inside = 0;
  const centerEnd = toolbar ? 38 : 24;
  const edgeEnd = toolbar ? 62 : 48;
  const backgroundStart = toolbar ? 70 : 62;
  for (let y = center - 76; y < center + 76; y++) {
    const dy = Math.abs(y - center);
    if (dy > edgeEnd && dy < backgroundStart) continue;
    let error = 0;
    for (let i = (y * 640 + 40) * 3; i < (y * 640 + 600) * 3; i++)
      error += Math.abs(frame[i] - frame[i + half]);
    error /= 560 * 3;
    if (dy >= backgroundStart) bg += error;
    else {
      total += error;
      if (dy >= centerEnd) rim += error;
      else inside += error;
    }
  }
  rows.push({
    index: rows.length,
    t: times[rows.length],
    touch: markerX(frame, 0),
    web: markerX(frame, half),
    bg: bg / (153 - 2 * backgroundStart),
    mae: total / (2 * edgeEnd + 1),
    rim: rim / (2 * (edgeEnd - centerEnd + 1)),
    inside: inside / (2 * centerEnd - 1),
  });
}
let offset = 0;
for await (const chunk of ff.stdout) {
  let pos = 0;
  while (pos < chunk.length) {
    const count = chunk.copy(frame, offset, pos);
    offset += count;
    pos += count;
    if (offset === frame.length) {
      measure(frame);
      offset = 0;
    }
  }
}
if ((await exit)[0] !== 0 || rows.length !== times.length || offset !== 0)
  throw new Error("Incomplete recording");
let runs = [];
for (let row of rows) {
  if (row.touch === null) continue;
  let prev = runs.at(-1);
  if (!prev || row.t - prev.end > 0.12) runs.push({ start: row.t, end: row.t });
  else prev.end = row.t;
}
runs = runs.filter((r) => r.end - r.start > 0.18);
if (runs.length !== (toolbar ? 2 : 3))
  throw new Error("Unexpected drag count " + JSON.stringify(runs));
let csv =
  "frame,seconds,touch_x_pt,web_touch_x_pt,gesture,phase,background_mae,control_mae,rim_band_mae,center_mae\n";
for (const r of rows) {
  let g = runs.findIndex(({ start, end }) => r.t >= start && r.t <= end + 0.3);
  r.phase = g < 0 ? "rest" : r.t <= runs[g].end ? "drag" : "release";
  r.gesture = g + 1;
  csv +=
    [
      r.index,
      r.t,
      r.touch?.toFixed(2),
      r.web?.toFixed(2),
      r.gesture,
      r.phase,
      ...[r.bg, r.mae, r.rim, r.inside].map((x) => x.toFixed(3)),
    ].join(",") + "\n";
}
writeFileSync(stem + ".csv", csv);
const bridgeMs = runs.map(({ start, end }) => {
  const firstWeb = rows.find(
    (r) => r.t >= start && r.t <= end && r.web !== null,
  );
  return firstWeb ? Math.round((firstWeb.t - start) * 1000) : null;
});
const metrics = {};
for (const phase of ["rest", "drag", "release"]) {
  const all = rows.filter((r) => r.phase === phase);
  const matched = all.filter((r) => r.bg <= 5);
  const mean = (data, key) =>
    data.length
      ? +(data.reduce((s, r) => s + r[key], 0) / data.length).toFixed(2)
      : null;
  metrics[phase] = {
    frames: all.length,
    matched: matched.length,
    allMAE: mean(all, "mae"),
    mae: mean(matched, "mae"),
    rim: mean(matched, "rim"),
    inside: mean(matched, "inside"),
    bg: mean(matched, "bg"),
  };
}
console.log(stem, rows.length, JSON.stringify(runs), JSON.stringify(metrics));
const samples = [];
for (const [i, { start, end }] of runs.entries()) {
  const targets =
    i === 0
      ? [
          start - 0.1,
          start + 0.08,
          start + 0.16,
          ...[0.35, 0.55, 0.75, 0.95].map((f) => start + (end - start) * f),
          end + 0.09,
          end + 0.22,
        ]
      : [0.25, 0.5, 0.8, 1]
          .map((f) => start + (end - start) * f)
          .concat(end + 0.12);
  for (const target of targets) {
    const closest = rows.reduce((a, b) =>
      Math.abs(a.t - target) < Math.abs(b.t - target) ? a : b,
    );
    samples.push(closest.index);
  }
}
writeFileSync(
  stem + ".json",
  JSON.stringify({ runs, bridgeMs, metrics, samples }, null, 2),
);
const select = [...new Set(samples)];
execFileSync("ffmpeg", [
  "-v",
  "error",
  "-y",
  "-i",
  file,
  "-filter_complex",
  "select='" +
    select.map((i) => "eq(n," + i + ")").join("+") +
    `',format=yuv444p,split[a][b];[a]crop=960:216:180:${nativeY - 108}[A];[b]crop=960:216:180:${webY - 108}[B];[A][B]hstack,scale=1536:172,tile=1x` +
    select.length +
    ":padding=3",
  "-frames:v",
  "1",
  stem + (toolbar ? "-samples.png" : ".png"),
]);
