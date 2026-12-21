import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  readdirSync,
  existsSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { build } from "vite";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
await build({ root: "preview", configFile: "../example/vite.config.js" });
const read = (path) => readFileSync(path, "utf8");
const resources = "Media/";
mkdirSync(resources, { recursive: true });
const media = "../playground/public/";
const assets = {};
for (const file of readdirSync(media).filter((x) =>
  /^photo-.+\.webp$|^clip\.mp4$/.test(x),
)) {
  // For a timed pass, play the exact same encoded frames continuously
  // through all three drags. Avoid two independent seeks every five seconds.
  if (file === "clip.mp4" && process.argv.includes("--continuous")) {
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-stream_loop",
      "5",
      "-i",
      media + file,
      "-c",
      "copy",
      "-movflags",
      "+faststart",
      resources + file,
    ]);
  } else copyFileSync(media + file, resources + file);
  assets[file] =
    "data:" +
    (file.endsWith("mp4") ? "video/mp4" : "image/webp") +
    ";base64," +
    readFileSync(resources + file).toString("base64");
}
// The offline preview creates same-origin Blob URLs for worker capture.
const html = read("preview/dist/index.html").replace(
  /<script[^>]+src="([^"]+)"[^>]*><\/script>/,
  (_, path) =>
    '<script type="module">' +
    read("preview/dist" + path).replace(/<\/script/gi, "<\\/script") +
    "</script>",
);
writeFileSync(
  resources + "index.html",
  html.replace(
    "<head>",
    "<head><script>window.assets=" + JSON.stringify(assets) + "</script>",
  ),
);
writeFileSync(
  resources + "Licenses.txt",
  [
    "../LICENSE",
    "../vendor/moerat/LICENSE",
    "../playground/LICENSE",
    ...["react", "react-dom", "scheduler"].map(
      (x) => "../node_modules/" + x + "/LICENSE",
    ),
  ]
    .map(read)
    .join("\n"),
);
if (!existsSync(resources + "clip.mp4"))
  console.warn("Supply playground/public/clip.mp4 to compare video.");
