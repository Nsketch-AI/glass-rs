import React from "react";
import { createRoot } from "react-dom/client";
import {
  GlassScene,
  GlassVideo,
  GlassButton,
  GlassSegmented,
  GlassSlider,
  GlassSurface,
  GlassSwitch,
  preloadGlass,
} from "../../dist/live/index.js";
for (const [key, data] of Object.entries(window.assets)) {
  if (key.endsWith(".webp"))
    window.assets[key] = URL.createObjectURL(
      new Blob(
        [Uint8Array.from(atob(data.split(",")[1]), (c) => c.charCodeAt(0))],
        { type: "image/webp" },
      ),
    );
}
const movie = window.assets["clip.mp4"];
const url =
  movie &&
  URL.createObjectURL(
    new Blob(
      [Uint8Array.from(atob(movie.split(",")[1]), (c) => c.charCodeAt(0))],
      { type: "video/mp4" },
    ),
  );
const root = createRoot(document.getElementById("root"));
const send = (obj) => window.webkit.messageHandlers.comparison.postMessage(obj);
for (const method of ["error", "warn"]) {
  const log = console[method];
  console[method] = (...args) => {
    log.apply(console, args);
    send({ warning: args.join(" ").slice(-240) });
  };
}
window.addEventListener("error", (e) => send({ warning: e.message }));
window.addEventListener("unhandledrejection", (e) =>
  send({ warning: String(e.reason) }),
);
const labels = ["Day", "Week", "Month"];
const feed = ["Keshin", "Agent"];
const items = (names) => names.map((label) => ({ label, value: label }));
function Example({
  kind,
  selection,
  progress,
  enabled,
  color,
  strong,
  buttonGlass,
  blueSelection,
}) {
  const rgb = {
    Blue: "#0a84ff",
    Pink: "#ff375f",
    Mint: "#32d7e8",
    Gold: "#ffb340",
  }[color];
  const tint = rgb && rgb + (strong ? "b3" : "40");
  if (kind === "Surface" || kind === "Clear")
    return (
      <GlassSurface
        tint={tint}
        material={kind === "Clear" ? "clear" : "regular"}
        radius={28}
        style={{ width: 224, height: 128, borderRadius: 28 }}
      />
    );
  if (kind === "Buttons")
    return (
      <div className="controls">
        {["menu", "search"].map((icon, i) => (
          <GlassButton
            tint={tint}
            key={icon}
            aria-label={icon}
            onClick={() => send({ enabled: !enabled })}
            style={{
              display: "grid",
              placeItems: "center",
              width: 44,
              height: 44,
              padding: 0,
              borderRadius: "50%",
            }}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {i ? (
                <>
                  <circle cx="9" cy="9" r="6.4" />
                  <path d="M14 14l5.2 5.2" />
                </>
              ) : (
                <path d="M2 6h18M2 11h18M2 16h18" />
              )}
            </svg>
          </GlassButton>
        ))}
      </div>
    );
  if (kind === "Slider")
    return (
      <GlassSlider
        aria-label="Position"
        value={progress}
        onValueChange={(progress) => send({ progress })}
        style={{ width: 240 }}
      />
    );
  if (kind === "Switch")
    return (
      <GlassSwitch
        aria-label="Enabled"
        checked={enabled}
        onCheckedChange={(enabled) => send({ enabled })}
      />
    );
  const names = kind === "Toolbar" ? ["Years", "Months", "All"] : kind === "Feed" ? feed : labels;
  return (
    <GlassSegmented
      tint={kind === "Inline" ? undefined : tint}
      floating={kind !== "Inline"}
      selectionStyle={blueSelection ? "blue" : undefined}
      track={kind === "Toolbar" ? "toolbar" : buttonGlass ? "glass" : "picker"}
      aria-label="Period"
      items={items(names)}
      value={names[selection]}
      onValueChange={(value) => send({ selection: names.indexOf(value) })}
      style={{ width: kind === "Feed" ? "calc(100% - 32px)" : kind === "Toolbar" ? 260 : 240 }}
    />
  );
}
function Scene(props) {
  const { theme, bg, playing } = props;
  const background = ["black", "white", "gray"].includes(bg)
    ? bg
    : bg === "video"
      ? "black"
      : 'center / cover url("' + window.assets["photo-" + bg + ".webp"] + '")';
  React.useEffect(() => {
    const v = document.querySelector("video");
    if (!v) return;
    // Let WebKit choose a decoded frame, then seek AVPlayer to its timestamp.
    // Pausing after setting currentTime can leave a stale composited frame.
    let handle,
      lastTime = -1;
    const tick = (_, { mediaTime }) => {
      if (!playing && mediaTime >= 1) {
        v.pause();
        send({ time: mediaTime });
        return;
      }
      if (playing && (mediaTime < lastTime || mediaTime - lastTime >= 0.65)) {
        lastTime = mediaTime;
        send({ time: mediaTime });
      }
      handle = v.requestVideoFrameCallback(tick);
    };
    if (!playing) v.currentTime = 0;
    handle = v.requestVideoFrameCallback(tick);
    v.play().catch(() => send({ status: "Video unavailable" }));
    return () => v.cancelVideoFrameCallback(handle);
  }, [playing, bg]);
  return (
    <GlassScene
      className="scene"
      preset={props.automaticGlass ? "ios-auto" : "ios-" + theme}
      appearance={theme}
      clearStyle={props.transparentClear ? "transparent" : "system"}
      adaptive={props.automaticGlass || props.kind === "Toolbar"}
      tintAmount={props.amount}
      style={{ background, color: theme === "dark" ? "white" : "black" }}
    >
      {bg === "video" && (
        <GlassVideo
          src={url}
          preload="auto"
          onError={(e) =>
            send({ warning: "Video: " + e.currentTarget.error?.message })
          }
          muted
          playsInline
          loop
          autoPlay={playing}
        />
      )}
      <Example {...props} key={props.kind} />
    </GlassScene>
  );
}
// Drive the same pointer path as a pen, leaving WebKit's real touch pad
// available for separate direct-touch comparisons. Coordinates are in points.
let marker;
window.pairDrag = (phase, x, y, trace) => {
  const bar = document.querySelector("[data-lg-segmented]");
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  if (phase === "down" && Math.abs(x) > rect.width / 2) return;
  if (trace) {
    if (!marker) {
      marker = document.createElement("div");
      marker.style.cssText =
        "position:fixed;pointer-events:none;z-index:1000;top:calc(50% + 42px);left:calc(50% - 2px);width:4px;height:8px;background:magenta";
      document.body.appendChild(marker);
    }
    marker.hidden = phase === "up" || phase === "cancel";
    marker.style.transform = "translateX(" + x + "px)";
  }
  bar.dispatchEvent(
    new PointerEvent("pointer" + phase, {
      pointerType: "pen",
      pointerId: 2001,
      isPrimary: true,
      bubbles: true,
      cancelable: true,
      clientX: rect.x + rect.width / 2 + x,
      clientY: rect.y + rect.height / 2 + y,
      button: 0,
      buttons: phase === "down" || phase === "move" ? 1 : 0,
    }),
  );
};
window.show = (props) => {
  document.documentElement.style.colorScheme = props.theme;
  root.render(<Scene {...props} />);
};

let rust = false;
preloadGlass().then((ok) => {
  rust = ok;
  report();
});
let last = "";
function report() {
  const surface = document.querySelector("[data-lg-entered]");
  const state = surface
    ? "Live"
    : document.querySelector("[data-lg-fallback]")
      ? "Fallback"
      : "Ready";
  const auto = surface?.closest('[data-lg-preset="ios-auto"]');
  const status = (rust ? "Rust / WebKit" : "JS / WebKit") + "  ·  " + state +
    (auto && surface.dataset.lgTone ? " · Auto " + surface.dataset.lgTone : "");
  if (last !== status) send({ status: (last = status) });
}
new MutationObserver(report).observe(document.getElementById("root"), {
  subtree: true,
  childList: true,
  attributes: true,
  attributeFilter: ["data-lg-entered", "data-lg-fallback", "data-lg-tone", "data-lg-preset"],
});
send({ ready: true });
