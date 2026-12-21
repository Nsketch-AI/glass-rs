import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
const path = (name) => fileURLToPath(new URL(name, import.meta.url));
export default {
  resolve: { alias: { "@nsketch-ai/glass": path("../dist/live/index.js") } },
  define: {
    __HAS_GRID__: JSON.stringify(
      existsSync(path("./public/clips/desert-rider.mp4")),
    ),
    __HAS_CLIP__: JSON.stringify(existsSync(path("./public/clip.mp4"))),
  },
};
