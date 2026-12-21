import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const bundle = (path) => read("example/dist" + path);
const licenses =
  read("LICENSE") +
  "\n" +
  read("vendor/moerat/LICENSE") +
  "\n" +
  ["react", "react-dom", "scheduler"]
    .map((name) => name + "\n" + read("node_modules/" + name + "/LICENSE"))
    .join("\n");
const result = bundle("/index.html")
  .replace(
    /<script[^>]+src="([^"]+)"[^>]*><\/script>/,
    (_, path) =>
      '<script type="module">' +
      bundle(path).replace(/<\/script/gi, "<\\/script") +
      "</script>",
  )
  .replace(
    /<link[^>]+href="([^"]+\.css)"[^>]*>/,
    (_, path) => "<style>" + bundle(path) + "</style>",
  );
writeFileSync(
  "example/dist/glass.html",
  result + "\n<!--\n" + licenses + "\n-->",
);
