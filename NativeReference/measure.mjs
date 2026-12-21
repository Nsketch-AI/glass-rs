// Evaluate the complete control rectangles, including text and anti-aliased
// edges, on paired iPhone 17 Pro Max screenshots from this app. No alignment,
// blur or exposure correction. Requires ffmpeg and Node.js.
import { execFileSync } from "node:child_process";
import { basename } from "node:path";
const sizes = {
  Segmented: [240, 32],
  Buttons: [104, 44],
  Feed: [376, 32],
  Surface: [224, 128],
  Clear: [224, 128],
};
for (const file of process.argv.slice(2)) {
  const component = Object.keys(sizes).find((kind) =>
    basename(file).split("-").includes(kind),
  );
  if (!component)
    throw Error("Include the component name in the screenshot filename");
  const data = execFileSync(
    "ffmpeg",
    [
      "-loglevel",
      "error",
      "-i",
      file,
      "-pix_fmt",
      "rgb24",
      "-f",
      "rawvideo",
      "-",
    ],
    { maxBuffer: 16000000 },
  );
  const width = 1320;
  if (data.length !== width * 2868 * 3)
    throw Error("Expected a portrait 1320 × 2868 simulator screenshot");
  // Clear omits the tint slider. SwiftUI distributes the spare height
  // across the rows, moving the first card and the gap between cards.
  const center = component === "Clear" ? 979 : 938;
  const offset = (component === "Clear" ? 1070 : 1029) * width * 3;
  function error(w, h, centerY) {
    let sum = 0;
    for (let y = centerY - h / 2; y < centerY + h / 2; y++) {
      const start = 3 * (y * width + (width - w) / 2);
      for (let i = start; i < start + 3 * w; i++)
        sum += Math.abs(data[i] - data[i + offset]);
    }
    return sum / (3 * w * h);
  }
  const [w, h] = sizes[component];
  const backdrop = error(1128, 102, center - 277);
  if (backdrop > 3)
    throw Error(
      "Different video frames or panel layout. Check the screenshot before measuring.",
    );
  console.log(
    basename(file),
    "RGB MAE",
    error(w * 3, h * 3, center).toFixed(2),
    "background",
    backdrop.toFixed(2),
  );
}
