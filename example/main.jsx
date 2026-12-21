import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  GlassSegmented,
  GlassSlider,
  GlassButton,
  GlassSurface,
  GlassSwitch,
  preloadGlass,
} from "../dist/index.js";
import "../react/style.css";
import "./style.css";

const items = ["Dawn", "Dusk", "Night"].map((label) => ({
  value: label,
  label,
}));
const skies = {
  Dawn: ["#9abcc6", "#fdd3a4", "#fff7d7", "#1b4146"],
  Dusk: ["#76676c", "#ff9e67", "#fff1bf", "#301f31"],
  Night: ["#161d37", "#626c91", "#ebede6", "#0b1824"],
};
function Horizon({ period }) {
  const [high, low, sun, rock] = skies[period];
  return (
    <svg
      aria-hidden="true"
      className="horizon"
      viewBox="0 0 900 600"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor={high} />
          <stop offset=".63" stopColor={low} />
        </linearGradient>
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".64"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <path fill="url(#sky)" d="M0 0H900V600H0z" />
      <circle fill={sun} cx="565" cy={period === "Night" ? 115 : 190} r="58" />
      {Array.from({ length: 9 }, (_, i) => {
        const points = Array.from({ length: 451 }, (_, k) => {
          const x = k * 2;
          const wave = (a, f) => a * Math.sin(x * f + i * 2);
          const y =
            205 +
            i * 44 +
            wave(45, 0.007) +
            wave(23, 0.013) +
            wave(9, 0.032) +
            wave(4, 0.096) +
            wave(1.3, 0.45) +
            wave(0.6, 1.53);
          return x + "," + y.toFixed(2);
        });
        return (
          <polygon
            key={i}
            points={"0,600 " + points.join(" ") + " 900,600"}
            fill={rock}
            opacity={0.15 + i * 0.092}
          />
        );
      })}
      <rect
        width="900"
        height="600"
        opacity=".19"
        filter="url(#grain)"
        style={{ mixBlendMode: "soft-light" }}
      />
    </svg>
  );
}
const MemoHorizon = React.memo(Horizon);
function App() {
  const [period, setPeriod] = useState("Dusk");
  const [clear, setClear] = useState(false);
  const [tint, setTint] = useState(38);
  const [floating, setFloating] = useState(true);
  const [file, setFile] = useState(null);
  const [video, setVideo] = useState("");
  const [engine, setEngine] = useState("Loading");
  const [error, setError] = useState("");
  useEffect(() => {
    preloadGlass().then((ok) => setEngine(ok ? "Rust / WASM" : "CSS fallback"));
  }, []);
  useEffect(() => {
    if (!file) {
      setVideo("");
      return;
    }
    const url = URL.createObjectURL(file);
    setVideo(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const material = clear ? "clear" : "regular";
  return (
    <main>
      <header>
        <b>nSketch AI</b>
        <span>Glass &nbsp; / &nbsp; 0.1</span>
        <a href="https://github.com/Nsketch-AI/glass-rs">GitHub ↗</a>
      </header>
      <section
        className="scene"
        style={{ "--ng-tint": "rgba(19,24,33," + tint / 100 + ")" }}
      >
        {video ? (
          <video
            src={video}
            muted
            playsInline
            autoPlay
            loop
            onError={() => {
              setFile(null);
              setError("This browser cannot play that video.");
            }}
          />
        ) : (
          <MemoHorizon period={period} />
        )}
        <div className="caption">
          {video ? "Local video" : "The ridge"} &nbsp; / &nbsp; {period}
        </div>
        <GlassSegmented
          aria-label="Time of day"
          items={items}
          value={period}
          onValueChange={setPeriod}
          material={material}
          floating={floating}
        />
        <div className="tools">
          <GlassSurface className="sample" material={material} radius={22}>
            <label>
              Clear
              <GlassSwitch
                checked={clear}
                onChange={(e) => setClear(e.target.checked)}
              />
            </label>
            <label>
              Float
              <GlassSwitch
                checked={floating}
                onChange={(e) => setFloating(e.target.checked)}
              />
            </label>
            <label>
              Tint
              <GlassSlider
                min="5"
                max="75"
                value={tint}
                onChange={(e) => setTint(+e.target.value)}
              />
            </label>
          </GlassSurface>
          <input
            hidden
            id="video"
            type="file"
            accept="video/*"
            onChange={(e) => {
              setError("");
              setFile(e.target.files[0]);
              e.target.value = "";
            }}
          />
          <GlassButton
            onClick={() =>
              file ? setFile(null) : document.getElementById("video").click()
            }
          >
            {file ? "Restore landscape" : "＋ Try a video"}
          </GlassButton>
        </div>
      </section>
      {error && <p role="alert">{error}</p>}
      <article>
        <div>
          <h1>Glass in motion</h1>
          <p>
            Drag the lens across the ridge or try it over a video from your
            device. Your clip stays in this browser.
          </p>
        </div>
        <code>{engine}</code>
      </article>
      <details>
        <summary>Use in React</summary>
        <pre>{`npm install github:Nsketch-AI/glass-rs#v0.1.0

import { GlassSegmented } from '@nsketch-ai/glass'
import '@nsketch-ai/glass/style.css'

<GlassSegmented
  aria-label="Time of day"
  items={['Dawn','Dusk','Night'].map(label => ({ label, value: label }))}
  defaultValue="Dusk"
/>`}</pre>
      </details>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
