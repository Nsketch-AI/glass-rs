import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const path = (name) => fileURLToPath(new URL(name, import.meta.url));
export default ({ mode }) => ({
  // Exercise video on clean checkouts without shipping the test pattern.
  // Every playground route draws glass immediately. Start the renderer
  // downloads with the page, before the video grid starts loading clips.
  plugins: [
    mode === "test" && {
      name: "test-video",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "colors.webm",
          source: readFileSync(path("../tests/colors.webm")),
        });
      },
    },
    {
      name: "preload-glass",
      transformIndexHtml(html, { bundle }) {
        if (!bundle) return html;
        return Object.values(bundle)
          .filter((chunk) => chunk.type === "chunk" && chunk.isDynamicEntry)
          .map((chunk) => ({
            tag: "link",
            attrs: {
              rel: "modulepreload",
              crossorigin: true,
              href: "/" + chunk.fileName,
            },
            injectTo: "head-prepend",
          }));
      },
    },
  ],
  resolve: { alias: { "@nsketch-ai/glass": path("../dist/live/index.js") } },
  define: {
    __HAS_GRID__: JSON.stringify(
      existsSync(path("./public/clips/desert-rider.mp4")),
    ),
    __HAS_CLIP__: JSON.stringify(existsSync(path("./public/clip.mp4"))),
  },
});
