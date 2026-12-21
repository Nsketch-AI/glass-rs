import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { GlassButton, GlassIconButton, GlassGroup, GlassScene, GlassSegmented, GlassSurface, GlassVideo } from "../dist/live/index.js";

function Feed() {
  const [material, setMaterial] = useState("regular");
  const [selected, select] = useState("One");
  const [amount, setAmount] = useState(0.8);
  return (
    <GlassScene material={material} preset="ios-dark" tintAmount="tinted" style={{ position: "relative", width: 360 }}>
      <GlassVideo muted playsInline autoPlay loop src="/colors.webm"
        style={{ position: "absolute", inset: 0, width: "100%", height: 180, objectFit: "cover" }} />
      <GlassButton style={{ width: 80 }} tintAmount={amount}
        onClick={() => setAmount(amount === 0.8 ? 0 : undefined)}>Local</GlassButton>
      <GlassButton style={{ width: 100 }}>Inherited</GlassButton>
      <GlassSurface compositeBackdrop={amount === 0.8} tintAmount={amount}
        style={{ width: 120, height: 28, background: "rgb(32 32 32 / .7)", backdropFilter: "blur(10px)" }}>
        Surface
      </GlassSurface>
      <GlassGroup style={{ width: 140 }} tintAmount={amount}>
        <GlassButton tintAmount="default">Grouped</GlassButton>
      </GlassGroup>
      <GlassIconButton aria-label="Menu" tintAmount={amount}>≡</GlassIconButton>
      <GlassSegmented floating track="glass" labelsInGlass={false} aria-label="Feed"
        items={["One", "Two"].map(value => ({ value, label: value }))}
        value={selected} onValueChange={select} />
      <button type="button" style={{ position: "relative" }}
        onClick={() => setMaterial(material === "regular" ? "clear" : "regular")}>
        Change material
      </button>
      <GlassGroup>
        <GlassSegmented aria-label="Grouped picker" track="glass" floating
          items={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} />
        <GlassButton>More</GlassButton>
      </GlassGroup>
    </GlassScene>
  );
}

createRoot(document.getElementById("root")).render(<Feed />);
