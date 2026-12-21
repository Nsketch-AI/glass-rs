import { readdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { build } from "vite";
await build({
  configFile: false,
  worker: { format: "es" },
  build: {
    target: "es2023",
    outDir: "dist/live",
    lib: {
      entry: "react/live.tsx",
      formats: ["es"],
      fileName: () => "index.js",
    },
    rolldownOptions: {
      external: (id) => /^(react|react-dom)(\/|$)/.test(id),
    },
  },
});

// Moerat's source uses bundler resolution. Point declarations to explicit files
// so consumers using NodeNext also see all re-exported components.
const declarations = "dist/types";
for (const name of readdirSync(declarations, { recursive: true })) {
  if (!name.endsWith(".d.ts")) continue;
  const file = join(declarations, name);
  const content = readFileSync(file, "utf8");
  const esm = content
    .replace(/[ \t]+$/gm, "")
    .replace(
      /\b(from\s+|import\()["'](\.{1,2}(?:\/[^"']+)?)["']/g,
      (original, prefix, path) => {
        if (path.endsWith(".js")) return original;
        const base = join(dirname(file), path);
        if (existsSync(base + ".d.ts")) return prefix + '"' + path + '.js"';
        if (existsSync(join(base, "index.d.ts")))
          return prefix + '"' + path + '/index.js"';
        throw new Error(`Unresolved declaration in ${name}: ${path}`);
      },
    );
  if (esm !== content) writeFileSync(file, esm);
}
