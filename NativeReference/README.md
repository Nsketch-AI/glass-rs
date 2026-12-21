# Nsketch Glass for iOS 27

The top panel runs native SwiftUI. The bottom panel runs a bundled React build of Nsketch Glass inside WKWebView. The renderer uses WebGL 2 and the motion engine uses Rust compiled to WebAssembly. Both panels use the same six photos and, when bundled, the same muted sample video. Nothing in the app needs a dev server.

## Try the comparison

Open `GlassReference.xcodeproj` in Xcode 27 and run the GlassReference scheme on an iOS 27 iPhone simulator. The packaged Xcode project includes the media and compiled web preview.

- Choose Segmented, Inline, Feed, Buttons, Surface, Clear, Switch or Slider from the title menu. Segmented and Feed use a native segmented Picker with a regular glass capsule. Inline uses the Picker by itself. The button reference uses interactive circles. Selection, toggle and slider values are shared across panels. Drag each panel separately to compare its movement.
- Use the appearance button for dark or light and the palette for color tints. Strong tint increases color opacity from 25% to 70%.
- Enable **Automatic SDK appearance** in the title menu or pass `-automaticGlass YES` to test brightness changes under glass. The WebKit status shows the current tone. For fixed light or dark comparisons, leave this off.
- Use **SDK tint** to adjust how much background passes through regular glass. Tap the percentage to return to Default. The slider controls only the SDK. For the Apple panel use [Settings → Appearance → Liquid Glass](https://support.apple.com/en-euro/guide/iphone/iphd6804774e/27/ios/27) on the simulator. Match the two sliders manually. Clear is a separate material.
- Choose the play swatch for live video. The pause button cues a frame at about one second and sends the decoded presentation timestamp to AVPlayer. The two decoders can drift during playback. Use the paused view for static measurements.
- **Rust / WebKit · Live** means a surface has entered the renderer. Ready is normal for a switch or slider at rest. Discard any sample that shows Fallback.

## Compare the floating light toolbar

Launch with `-toolbar YES -bg white` or `-toolbar YES -bg video`. In this view the native picker occupies the actual bottom toolbar. The SDK runs above it. Drag the native picker to mirror its gesture in the SDK. The photo button toggles the backdrop and the reset button selects Months. Use the [Photos layout](https://glass.nsketch.ai/liquid-glass/segmented?layout=photos&style=light&bg=light) in the playground to try the SDK on its own.

To measure this layout, launch with `-toolbar YES -theme light -bg video -still NO -automaticGlass NO -trace YES`. Record the simulator, drag Months to All, pause, then drag All to Years. Wait at least 300 ms before stopping. Run `node NativeReference/frames.mjs toolbar.mp4 --toolbar` with your recording. The 48 pt track needs its own screen coordinates and a rim band 19–31 pt from the center. The sample sheet puts Apple on the left and the SDK on the right. Check the bridge delays in the JSON before comparing timing. Launch with `-toolbar NO` to return to the main comparison.

## Rebuild from the SDK checkout

Install Xcode 27, the iOS 27 runtime, XcodeGen, npm and Rust with the wasm32-unknown-unknown target. The media and Xcode project are generated locally. To add video to a clean clone, put a short H.264 MP4 at `playground/public/clip.mp4` before building. The sample media is excluded from the source repository.

```sh
npm ci
npm run build
npm run build:reference
open NativeReference/GlassReference.xcodeproj
```

The preview uses an offline simulated page with local blob URLs. No remote content is fetched. Rebuild after changing the SDK. The packaged copy of the native app can be built on its own. Updating its embedded preview requires the SDK checkout.

## Compare drag frames

Choose **Mirror Apple drags** in the title menu. Drag the Apple picker in the top panel. A passive touch observer forwards that path to the bottom panel as pointer events. A separate drag on the bottom panel still exercises WebKit's real touch input. Mirroring includes the Swift-to-JavaScript bridge and skips the browser's native touch pad. It cannot measure hardware touch latency.

If using AXe, run `axe describe-ui --udid <simulator-udid>` after launch and let the accessibility inspection finish before starting the recording. In our simulator the initial accessibility connection sometimes coincided with a stalled WebKit panel. Record a separate cold run to check for stalls.

For a repeatable comparison, run `node NativeReference/prepare.mjs --continuous` before building the app. This optional mode requires ffmpeg. It joins six passes of the demo without re-encoding, avoiding independent loop seeks during the capture. With the default portrait 1320 × 2868 iPhone 17 Pro Max layout, run the commands below. Repeat with `-theme light` and a new filename.

```sh
xcrun simctl launch --terminate-running-process booted ai.nsketch.GlassReference -toolbar NO -kind Segmented -theme dark -bg video -still NO -paired YES -trace YES
xcrun simctl io booted recordVideo --codec=h264 dark.mp4
# Drag Week to Month, then quickly to Day, then past Month. Pause between drags.
# Stop recording with Ctrl+C.
node NativeReference/frames.mjs dark.mp4
```

The two magenta markers indicate native input and the mirrored input displayed by WebKit. The script decodes every recorded frame, preserves its presentation timestamp in CSV, and exports a JSON summary and a sheet of 19 paired samples. It uses the top marker to identify three drags and the next 300 ms after each release. The RGB error covers a 280 pt wide strip centered on the track, sampled at two pixels per point. The rim band is 12–24 pt from the centerline and includes the moving lens. Background error is measured above and below that strip. The summary reports both raw error and results for frames with an adjacent background error of at most 5 levels out of 255. Inspect the full recording for stalls and drift. A missing WebKit marker is reported as null. Turn off both launch flags for normal use.

## Compare default selection colors

Launch with `-selections YES -theme dark` or `-selections YES -theme light`. The reference shows an inline segmented picker, a second picker on regular glass and a native TabView over the same Night photograph. The app leaves the system accent and selection fills unchanged. Set `-selections NO` before continuing with calibration or recording.

Select **Blue SDK selection** in the title menu, or launch with `-blueSelection YES`, for the accent handoff test. The native picker retains its default text.

## Check a glass tint

In Settings → Appearance → Liquid Glass, choose a system tint. Launch the calibration card at that setting in each appearance. Run this on a 1320 × 2868 iPhone 17 Pro Max simulator in portrait. Let the glass settle before capturing.

```sh
xcrun simctl launch --terminate-running-process booted ai.nsketch.GlassReference -calibrate YES -theme dark
sleep 3
xcrun simctl io booted screenshot tone-dark.png
node NativeReference/tones.mjs tone-dark.png
```

To compare the separate Clear material, pass `-kind Clear -bg night`. The native surface uses SwiftUI `.clear`. The SDK starts with `clearStyle="system"`. Use **Transparent SDK Clear** or `-transparentClear YES` for Moerat's black point. The simulator hides the tint slider for this material. Include `-Clear-` in the screenshot name so `measure.mjs` uses the corresponding panel positions.

The card shows a native picker over regular glass, a plain glass capsule and a glass button across seven gray backgrounds. The second line in each row is the inline picker. The script samples the red channel away from text. At maximum tint over black, the dark picker measured 52, the capsule 32 and the button 31 out of 255. Only the SDK panel changes when selecting Button glass.

Use `-calibrate NO -buttonGlass NO` to return to the paired picker test. Pass `-buttonGlass YES` to compare the darker single layer against the same native picker. Match `-amount` to the simulator tint on a 0–1 scale. The web playground defaults to Button glass. The reference app and the SDK default to the picker treatment.

## Reproduce a measurement

Use the iPhone 17 Pro Max simulator at default text size in portrait. The calibrated layout uses 1320 × 2868 screenshots. Launch arguments select a repeatable sample. These commands assume only the target simulator is booted.

```sh
xcrun simctl launch --terminate-running-process booted ai.nsketch.GlassReference -kind Segmented -theme light -bg aurora -amount 0.5 -tint None
sleep 5
xcrun simctl io booted screenshot paired-Segmented-light-aurora.png
node NativeReference/measure.mjs paired-Segmented-light-aurora.png
```

For video, use `-bg video -still YES`. For a blue color tint, use `-tint Blue`. The script needs Node and ffmpeg. It measures the mean absolute difference between the 8-bit RGB channels in the full paired control rectangles, including edges, icons and labels. A lower score is closer. The separate background patch helps catch frame drift. The measurement does not quantify touch latency, frame pacing or device-specific HDR. Apple's renderer remains the visual reference.
