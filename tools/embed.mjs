import { readFileSync, writeFileSync } from "node:fs";
const bytes = readFileSync(
  "target/wasm32-unknown-unknown/release/nsketch_glass.wasm",
);
writeFileSync(
  "dist/kernel.js",
  'export default "' + bytes.toString("base64") + '"\n',
);
writeFileSync("dist/kernel.d.ts", readFileSync("react/kernel.d.ts"));
