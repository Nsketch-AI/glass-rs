# Nsketch Glass

React 19 glass controls with live video refraction. This SDK uses [Moerat Liquid Glass at ffc394c](https://github.com/unzoid/liquid-glass/tree/ffc394cc439af27c62523b3c47a83714b87488f1) for the visuals, controls and gesture handling. Rust compiled to WebAssembly evaluates the springs and drag stretch. A WebGL2 worker draws the glass with shaders adapted from Moerat.

[Download the interactive playground](https://github.com/Nsketch-AI/glass-rs/releases/download/v0.2.1/glass.html) · [React component reference](vendor/moerat/README.md) · [Performance](#performance)

Open the downloaded HTML in a browser and choose **Try a video**. Drag the selector across the moving image. Your video stays on the device.

## iOS comparison build

[Interactive playground](https://glass.nsketch.ai/liquid-glass/segmented) · [Light mode](https://glass.nsketch.ai/liquid-glass/segmented?style=light) · [Video grid](https://glass.nsketch.ai/liquid-glass/segmented?feed=grid) · [Native comparison app](NativeReference/README.md)

The comparison presets are included in this checkout. The older v0.2.1 release below predates these changes.

```tsx
<GlassScene preset="ios-dark" tintAmount={0.5}>
  <GlassSegmented
    floating aria-label="Period" defaultValue="Week" style={{ width: 240 }}
    items={["Day", "Week", "Month"].map(label => ({ label, value: label }))}
  />
</GlassScene>
```

- Select `ios-light` or `ios-dark` for the measured profiles. Omit the preset for Moerat.
- Choose [**iOS Auto**](https://glass.nsketch.ai/liquid-glass/segmented?style=auto&photo=aurora) or set `<GlassScene preset="ios-auto">`. Regular glass and its labels follow the brightness behind each control or group, including playing `GlassVideo` frames. The first reading picks a tone. Later changes must persist for 350 ms, so short flashes don't flip the controls. `appearance="auto"` alone follows the OS color scheme.
- In Auto, set `appearance="light"` or `appearance="dark"` on a regular control to pin its look. Color-tinted surfaces keep their tint. Clear glass keeps its transparent face and adapts label contrast separately. The **Selection** setting still controls the selected label's accent.
- On the regular iOS segmented control, the browser composites the track while the WebGL worker draws the refracting rim and moving lens. Non-scrolling labels are part of the lens image. Set `labelsInGlass={false}` to keep the labels in the DOM, the default for scrolling iOS categories.
- The [playground](https://glass.nsketch.ai/liquid-glass/segmented?compare=1&photo=night&tint=tinted) starts with **Button glass**. Set `track="glass"` on a floating, regular iOS `GlassSegmented` to use this single glass background. The SDK default, `track="picker"`, includes the extra fill measured on the [native segmented picker](https://glass.nsketch.ai/liquid-glass/segmented?compare=1&track=picker). The two treatments share the same lens and gesture behavior.
- For a [Photos-style segmented toolbar](https://glass.nsketch.ai/liquid-glass/segmented?layout=photos&style=light&bg=light), use `floating track="toolbar"` on a regular iOS segmented control. Its 48 pt track grows with the lens. The selection uses a translucent dark fill, as does Button glass in light mode. Add `adaptive` to the light scene for automatic contrast over [moving video](https://glass.nsketch.ai/liquid-glass/segmented?layout=photos&style=light&compare=1).
- Use `selectionStyle="blue"` on `GlassSegmented` or `GlassTabBar` for a blue label and a darker selection. Choose `selectionStyle="neutral"` for a white or black label with the track’s own selection fill. Leaving the prop out corresponds to **Auto** in the playground. The iOS picker uses neutral ink by default, and the tab bar and Moerat use blue. Try [blue segments](https://glass.nsketch.ai/liquid-glass/segmented?photo=night&selection=blue) or [neutral tabs](https://glass.nsketch.ai/liquid-glass/tab-bar?photo=night&selection=neutral).
- [Mirror a native drag in the iOS reference app](NativeReference/README.md#compare-drag-frames) and measure its recorded frames over a playing video.
- Set `tintAmount` between 0 and 1 for regular glass. The names `clear`, `default`, and `tinted` correspond to 0, 0.5 and 1.
- Use `material="clear"` for sharp refraction independent of the regular tint slider. [Transparent](https://glass.nsketch.ai/liquid-glass/materials?photo=night&tint=clear) preserves the Moerat black point. For the brighter [iOS system finish](https://glass.nsketch.ai/liquid-glass/materials?photo=night&tint=clear&clear=system), set `clearStyle="system"` on an iOS `GlassScene`. In the comparison app the system finish is selected by default.
- Set a control's `tint` to a CSS color with alpha, such as `#0a84ff40`, to apply a color tint.

The segmented control composites the frosted center over the current backdrop while the worker refracts the rim and moving lens. Video uploads are limited to regions the optics read, including the extra pixels needed by blur and the lens. Pinch zoom increases label and outline resolution in whole density steps, up to 9× with a four-megapixel budget for extra detail. This leaves the resolution of video uploads unchanged. A browser may still decode a complete video frame. The native comparison uses SwiftUI and an offline WebKit build of this SDK. It does not read the device's Liquid Glass settings.

## Install

The tag includes JavaScript, TypeScript declarations, an inline worker and embedded WASM. Use React and React DOM 19.

```sh
npm install github:Nsketch-AI/glass-rs#v0.2.1
```

```tsx
"use client"
import { GlassScene, GlassVideo, GlassSegmented, GlassSegmentedItem } from "@nsketch-ai/glass"

export function ClipPicker() {
  return (
    <GlassScene style={{ position: "relative", display: "grid", placeItems: "center" }}>
      <GlassVideo
        muted loop playsInline autoPlay src="/clip.mp4"
        style={{ gridArea: "1 / 1", width: "100%" }}
      />
      <GlassSegmented
        style={{ gridArea: "1 / 1", width: 260, height: 40 }}
        floating kind="radio" aria-label="Library" defaultValue="videos"
      >
        <GlassSegmentedItem value="images">Images</GlassSegmentedItem>
        <GlassSegmentedItem value="videos">Videos</GlassSegmentedItem>
        <GlassSegmentedItem value="saved">Saved</GlassSegmentedItem>
      </GlassSegmented>
    </GlassScene>
  )
}
```

Put the content and controls in the same `GlassScene`. The scene inserts the styles. Use `value` and `onValueChange` to control the selection, or pass an array of `{ value, label }` as `items` for a floating radio group. The full React controls are available from both `@nsketch-ai/glass` and `@nsketch-ai/glass/react`. Use these imports in the linked Moerat examples.

### Live video

- `GlassVideo` forwards native video props and its ref. It registers and unregisters the video with its scene automatically. For your own video element, call `scene.addSource(video)` and invoke its returned cleanup on unmount. Register each video once.
- Serve readable video from the same origin or use `crossOrigin="anonymous"` with an appropriate CORS response. The browser must allow access to decoded frames.
- On supported browsers, the SDK transfers decoded `VideoFrame` objects into the renderer for texture uploads as new frames arrive. It avoids creating a resized bitmap for every frame. The original bitmap path handles unsupported formats, rotated frames, large downscales and frames over 2048 px on either axis. Its performance can differ substantially.
- The live renderer needs a worker, WebGL2 and OffscreenCanvas. Controls retain Moerat's fallback when the renderer is unavailable. Motion starts with the original JavaScript equations while WASM loads. Call `await preloadGlass()` to warm up Rust and check availability. A false return keeps JavaScript motion active. `preloadGlassEngine()` separately warms the rendering engine.

### Upgrading from 0.1

The default export path now uses Moerat's React API. Wrap the controls in a scene and use `GlassVideo` for moving backgrounds. Switches use `onCheckedChange` and sliders use `onValueChange`. To keep the previous CSS backdrop controls, import them from `@nsketch-ai/glass/lite` with `@nsketch-ai/glass/style.css`.

## Performance

The iOS scheduler targets 120 updates per second with at most two frames in flight. Other browsers use requestAnimationFrame. Each video keeps its own playback rate. The glass continues to move between decoded frames.

Safari 26.5 on an iPhone 17 Pro **simulator** running on an M4 Pro, 402 × 714 CSS pixels at 3×. Medians of three alternating 6.4-second trials per configuration. Both renderers used live 472 × 840 H.264 clips at 24 fps and scripted drags across the same 260 × 40 floating control.

| Renderer | Playing clips | Page callbacks/s | Worker draws/s | Page p95 | Worker p95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Moerat ffc394c | 1 | 48.75 | 77.81 | 34 ms | 15 ms |
| Nsketch 0.2 | 1 | 60.00 | 120.00 | 17 ms | 11 ms |
| Moerat ffc394c | 4 | 21.23 | 14.52 | 117 ms | 214 ms |
| Nsketch 0.2 | 4 | 60.00 | 117.50 | 17 ms | 12 ms |

The three short Nsketch trials with four clips ranged from 105.47 to 119.38 worker draws/s. One trial had an 86 ms page gap. Safari reported zero dropped video frames across the six short Nsketch trials.

Across three additional 30-second runs with four videos, the SDK delivered a median 116.2 worker draws/s (range 116.2–119.3) and 60 page callbacks/s. Safari reported 4 dropped video frames across the four streams over those 90 seconds.

Worker rates count draw acknowledgements before display. Page rates count requestAnimationFrame callbacks. These results compare the entire video and rendering pipeline. They do not isolate Rust performance or establish a locked 120 Hz display rate, touch latency, battery use or sustained device performance.

## Development

Use Node 22.13+ or 24, npm and stable Rust.

```sh
npm ci
rustup target add wasm32-unknown-unknown
npm run build
npm test
npx playwright install chromium
npm run test:browser
npm run demo
npm run build:demo
npm run build:playground
npm run test:playground
```

The demo imports the built SDK. Rebuild after changing the source. The offline file is written to `example/dist/glass.html`. The motion test compares the Rust and JavaScript lens traces at both 60 and 120 Hz. The browser tests sample the glass canvas after seeking through a two-color video using both video upload paths.

## Credits

[Moerat Liquid Glass](https://github.com/unzoid/liquid-glass) by Glass HQ and unzoid provides the renderer, React controls, styles, shaders and motion equations. Its [MIT license](vendor/moerat/LICENSE) is included. The original lightweight controls also drew inspiration from [Glisse](https://github.com/0kzh/glisse). Nsketch Glass is [MIT licensed](LICENSE).
