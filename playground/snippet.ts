import type { Entry, Values } from "./demos/registry";

export function snippet(
  entry: Entry,
  values: Values,
  ios: boolean,
  video: boolean,
  appearance: string,
  grid: boolean,
  amount: number,
) {
  const body = entry
    .code(ios ? values : { ...values, track: "moerat" })
    .replace(/ tintAmount="\w+"/, (text) => (ios ? "" : text));
  const system =
    values.clearStyle === "system" &&
    (values.material === "clear" || entry.id === "materials");
  const toolbar =
    ios && appearance === "light" && body.includes('track="toolbar"');
  const preset = ios
    ? 'preset="ios-' +
      appearance +
      '" tintAmount={' +
      amount +
      "}" +
      (system ? ' clearStyle="system"' : "") +
      (toolbar ? " adaptive" : "")
    : 'appearance="' + appearance + '"';
  if (body.includes("<GlassScene"))
    return body.replace("<GlassScene", "<GlassScene " + preset);
  // Full examples in the catalog own their imports. Short fragments fit in a scene.
  if (body.includes("import "))
    return "// Wrap the demo in <GlassScene " + preset + ">.\n" + body;
  const names = new Set(
    ["GlassScene", ...body.matchAll(/<(Glass\w+)/g)].map((m) =>
      typeof m === "string" ? m : m[1]!,
    ),
  );
  if (video) names.add("GlassVideo");
  const background = grid
    ? `      <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, overflowY: "auto" }}>
        {Array.from({ length: 8 }, (_, i) => (
          <GlassVideo key={i} autoPlay playsInline muted loop src={"/clips/" + i + ".mp4"}
            style={{ width: "100%", height: 240, objectFit: "cover" }} />
        ))}
      </div>\n`
    : video
      ? '      <GlassVideo autoPlay playsInline muted loop src="/clip.mp4"\n        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />\n'
      : "";
  return `import { ${[...names].join(", ")} } from "@nsketch-ai/glass";

export function Demo() {
  return (
    <GlassScene ${preset}
      style={{ position: "relative", display: "grid", placeItems: "center", minHeight: 360 }}>
${background}${body
    .split("\n")
    .map((line) => "      " + line)
    .join("\n")}
    </GlassScene>
  );
}`;
}
