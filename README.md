# nSketch Glass

Glass controls for React 19 over moving video. Drag the segmented selector to lift and stretch the lens. Rust computes the motion and the highlights around the rim. Safari can composite the video underneath without sending a copy of every frame to a second renderer.

[Download the interactive playground](https://github.com/Nsketch-AI/glass-rs/releases/download/v0.1.0/glass.html) · [Rendering notes](#rendering) · [Development](#development)

Open the downloaded HTML in a modern browser. Choose **Try a video** to preview a local file. Everything runs on the device.

## Install

The GitHub tag includes the built JavaScript, TypeScript declarations and embedded WebAssembly. Consumers only need React and React DOM 19.

```sh
npm install github:Nsketch-AI/glass-rs#v0.1.0
```

```tsx
"use client"
import { useState } from "react"
import { GlassSegmented } from "@nsketch-ai/glass"
import "@nsketch-ai/glass/style.css"

const items = ["Day", "Week", "Month"].map(label => ({ label, value: label }))

export function PeriodPicker() {
  const [period, setPeriod] = useState("Week")
  return (
    <GlassSegmented
      aria-label="Period"
      items={items}
      value={period}
      onValueChange={setPeriod}
      material="regular"
      floating
    />
  )
}
```

## Controls

| Export | Usage |
| --- | --- |
| GlassSegmented | A single-choice radio group with equal-width segments. Use unique string values and short labels. Pass value with onValueChange or defaultValue. Supports disabled, className, style, floating, and regular or clear material. |
| GlassSurface | A div with a frosted or clear background. Set radius in CSS pixels (default 24). |
| GlassButton | A button with a capsule rim. Defaults to type="button". |
| GlassSwitch | A native checkbox styled as a switch. Pass checked or defaultChecked and onChange. |
| GlassSlider | A native range input with a configurable accent. Pass min, max, step and value or defaultValue. |

Give inputs an associated label. The selector supports touch, mouse, arrow keys, Home and End. It lays out left to right. Label magnification uses a second, aria-hidden text layer. The **example** folder shows all five controls together.

Customize with CSS properties on a parent. Check contrast over the brightest and darkest frames in your video.

```css
.player {
  --ng-color: white;
  --ng-accent: #76d8ff;
  --ng-tint: rgb(19 24 33 / 38%);
  --ng-selection: #172131d9;
  --ng-lifted: #273749ec;
  --ng-focus: #60dfff;
  --ng-on: #26b977;
}
```

## Rendering

- The Rust core evaluates damped springs, velocity stretch and rounded-rectangle rim lighting. A canvas holds the transparent highlight texture. Large surfaces skip it above 2048 pixels per axis or 1,048,576 pixels in total.
- The React layer handles input, semantics and layout. It writes transforms directly while the spring moves, then stops scheduling animation frames. The switch and slider use browser controls and CSS.
- The browser blurs and saturates the live backdrop. The lens magnifies its labels. This version does **not** refract individual video pixels, simulate pointer-driven reflections, or duplicate the complete Moerat component set.
- WebAssembly initializes asynchronously after mount. Call `await preloadGlass()` to warm it early. A false result indicates that the CSS fallback is active. Motion snaps when WASM is unavailable or reduced motion is requested.

### Why this design

In a Safari 26.5 iPhone 17 Pro **simulator** on an M4 Pro, a 260 × 40 px segmented control over four playing 472 × 840 H.264 clips at 24 fps reached a median 59.85 page animation callbacks/s across three 6.4-second trials. Each trial followed playback warmup and two scripted pointer sweeps. The median p95 interval was 17 ms. The same scene with video alone reached 59.85 callbacks/s. This measures page callback pacing, not displayed frames, physical touch latency, energy or ProMotion performance. It does not isolate Rust speed from the rendering strategy.

## Development

Use Node 22.13+ or 24, npm and stable Rust. The demo runs from the checked-in build. Rebuild after changing Rust or the React adapter.

```sh
npm ci
rustup target add wasm32-unknown-unknown
npm run build
npm test
npx playwright install chromium
npm run test:browser
npm run demo
npm run build:demo
```

The standalone demo is written to `example/dist/glass.html`. The build embeds the compiled kernel inside the package so a consuming app needs no WASM loader, worker configuration or asset URL.

## Credits

The interaction is inspired by [Moerat Liquid Glass](https://github.com/unzoid/liquid-glass) and [Glisse](https://github.com/0kzh/glisse). This repository contains an independent Rust and React implementation. Released under the [MIT license](LICENSE).
