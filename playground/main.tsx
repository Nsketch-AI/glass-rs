import { ClipGrid } from "./clip-grid";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { GlassScene, GlassVideo, preloadGlass } from "@nsketch-ai/glass";
import type { TintAmount } from "@nsketch-ai/glass";
import { defaultValuesOf, REGISTRY, GROUPS } from "./demos/registry";
import { selectionStyle } from "./demos/segments";
import type { Control, Entry, Values } from "./demos/registry";
import { PHOTOS } from "./site";
import type { Backdrop } from "./site";
import { CodeBlock } from "./code-highlight";
import { ComponentIcon, CopyIcon, CheckIcon, SocialIcon } from "./icons";
import { Meter } from "./meter";
import { snippet } from "./snippet";
import "./style.css";
import "./demos/styles.css";

declare const __HAS_CLIP__: boolean;
declare const __HAS_GRID__: boolean;
const testClip = import.meta.env.MODE === "test" ? "/colors.webm" : "";
const defaultClip = __HAS_CLIP__ ? "/clip.mp4" : testClip;
const hasGrid = __HAS_GRID__ || !!testClip;
const query = new URLSearchParams(location.search);
const test = query.get("feed");
const compare = query.get("compare") === "1";
const repo = "https://github.com/Nsketch-AI/glass-rs";
const current = () =>
  REGISTRY.find(
    (e) => location.pathname.split("/").filter(Boolean).at(-1) === e.id,
  ) ?? REGISTRY.find((e) => e.id === "segmented")!;
const initial = (entry: Entry) => ({
  ...defaultValuesOf(entry),
  ...(entry.id === "segmented" ? { floating: "on" } : {}),
  ...(compare ? { reference: "240" } : {}),
  ...(entry.id === "segmented" && query.get("track") === "picker"
    ? { track: "picker" }
    : {}),
});
function linkedValues(entry: Entry): Values {
  const params = new URLSearchParams(location.search);
  const values: Values = {
    ...initial(entry),
    ...(entry.id === "segmented" && params.get("layout") === "photos"
      ? { layout: "photos" }
      : {}),
    ...(params.get("clear") === "system" ? { clearStyle: "system" } : {}),
  };
  const selection = selectionStyle(params.get("selection"));
  return values.selection && selection ? { ...values, selection } : values;
}

const styles = {
  "iOS dark": "ios-dark",
  "iOS light": "ios-light",
  "iOS Auto": "ios-auto",
  Moerat: "moerat",
} as const;
const styleFromUrl = () => {
  const key = new URLSearchParams(location.search).get("style");
  return key === "auto"
    ? "iOS Auto"
    : key === "light"
      ? "iOS light"
      : key === "moerat"
        ? "Moerat"
        : "iOS dark";
};

function componentLink(entry: Entry, automatic: boolean, selection?: string) {
  const params = new URLSearchParams();
  if (automatic) params.set("style", "auto");
  if (selection && entry.controls.some((c) => c.key === "selection"))
    params.set("selection", selection);
  return "/liquid-glass/" + entry.id + (params.size ? "?" + params : "");
}

function TintIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none"
      stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="1" y="2.5" width="15" height="11" rx="5.5" />
      <rect x="6" y="6.5" width="15" height="11" rx="5.5"
        fill={filled ? "currentColor" : "none"} />
    </svg>
  );
}

const swatches = [
  "#ff6961",
  "#ffb340",
  "#ffd60a",
  "#30d158",
  "#32d7e8",
  "#0a84ff",
  "#bf5af2",
  "#ff375f",
];
const strength: Control = {
  key: "strength",
  label: "Tint strength",
  options: [
    { value: "regular", label: "Regular" },
    { value: "strong", label: "Strong" },
  ],
};

function Choices({
  options,
  value,
  label,
  change,
}: {
  options: readonly string[];
  value: string;
  label: string;
  change: (v: string) => void;
}) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((v) => (
        <button
          className="ui"
          key={v}
          aria-pressed={value === v}
          onClick={() => change(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

function Copy({ text }: { text: string }) {
  const [state, set] = useState("Copy");
  useEffect(() => {
    if (state === "Copy") return;
    const id = setTimeout(() => set("Copy"), 1700);
    return () => clearTimeout(id);
  }, [state]);
  async function copy() {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
      else {
        const box = document.createElement("textarea");
        box.value = text;
        box.style.position = "fixed";
        box.style.top = "0";
        document.body.append(box);
        box.select();
        try {
          if (!document.execCommand("copy")) throw new Error();
        } finally {
          box.remove();
        }
      }
      set("Copied");
    } catch {
      set("Copy failed");
    }
  }
  return (
    <button className="ui copy" onClick={copy} aria-label="Copy code">
      {state === "Copied" ? <CheckIcon /> : <CopyIcon />}
      {state}
    </button>
  );
}

function App() {
  const [entry, choose] = useState(current);
  const [values, set] = useState<Values>(() =>
    test && entry.id === "segmented"
      ? { ...linkedValues(entry), layout: "feed" }
      : linkedValues(entry),
  );
  const [style, setStyle] = useState<keyof typeof styles>(styleFromUrl);
  const preset = styles[style];
  const automatic = preset === "ios-auto";
  const ios = preset !== "moerat";
  const selection = selectionStyle(values.selection);
  const systemClear = values.clearStyle === "system";
  useEffect(() => {
    const url = new URL(location.href);
    if (automatic) url.searchParams.set("style", "auto");
    else if (url.searchParams.has("style")) {
      if (preset === "ios-dark") url.searchParams.delete("style");
      else url.searchParams.set("style", preset.replace("ios-", ""));
    }
    if (systemClear) url.searchParams.set("clear", "system");
    else url.searchParams.delete("clear");
    if (selection) url.searchParams.set("selection", selection);
    else url.searchParams.delete("selection");
    if (url.href !== location.href)
      history.replaceState(history.state, "", url);
  }, [selection, systemClear, automatic, preset]);
  const [grid, setGrid] = useState(hasGrid && test === "grid");
  const [amount, setAmount] = useState(() => {
    const value = query.get("tint");
    if (value === "clear") return 0;
    if (value === "tinted") return 1;
    return value && Number.isFinite(+value)
      ? Math.max(0, Math.min(1, +value))
      : 0.5;
  });
  const [mode, setMode] = useState("Preview");
  const [bg, setBg] = useState<Backdrop>(
    query.get("bg") === "light"
      ? "light"
      : query.get("bg") === "dark"
        ? "dark"
        : !query.has("photo") && (test || compare) && defaultClip
          ? "video"
          : "photo",
  );
  const [photo, setPhoto] = useState(
    () => PHOTOS.find((p) => p.id === query.get("photo")) ?? PHOTOS.at(-1)!,
  );
  const [clip, setClip] = useState(defaultClip);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState("");
  const [meter, setMeter] = useState(query.has("stats"));
  const [engine, setEngine] = useState("Loading");
  const [open, setOpen] = useState(false);
  const [revision, reset] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  const update = (key: string, v: string) => set((s) => ({ ...s, [key]: v }));
  const navigate = (next: Entry) => {
    choose(next);
    set(linkedValues(next));
    setMode("Preview");
    setOpen(false);
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    preloadGlass().then((ok) => setEngine(ok ? "Rust / WASM" : "JS fallback"));
    const back = () => {
      setStyle(styleFromUrl());
      navigate(current());
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  useEffect(() => {
    document.title = entry.name + " · Nsketch Glass";
  }, [entry]);
  useEffect(() => {
    if (open) mobile.current?.showModal();
    else mobile.current?.close();
  }, [open]);
  useEffect(
    () => () => {
      if (clip.startsWith("blob:")) URL.revokeObjectURL(clip);
    },
    [clip],
  );
  const videoMode = bg === "video";
  const appearance = automatic
    ? "auto"
    : preset === "ios-light"
      ? "light"
      : ios
        ? "dark"
        : bg === "photo"
          ? photo.appearance
          : bg === "light"
            ? "light"
            : "dark";
  const canShowGrid = videoMode && hasGrid &&
    (entry.id === "segmented" || entry.id === "button");
  const showingGrid = canShowGrid && grid;
  useEffect(() => {
    setPaused(false);
  }, [showingGrid, mode, clip, videoMode]);
  const code = snippet(
    entry,
    values,
    ios,
    videoMode,
    appearance,
    showingGrid,
    amount,
  );
  const rail = (
    <nav aria-label="Components">
      {GROUPS.map((group) => (
        <section key={group.id}>
          <h2>{group.label}</h2>
          {REGISTRY.filter((e) => e.group === group.id).map((e) => (
            <a
              key={e.id}
              aria-current={entry === e ? "page" : undefined}
              href={componentLink(e, automatic, selection)}
              onClick={(ev) => {
                if (
                  ev.button ||
                  ev.metaKey ||
                  ev.ctrlKey ||
                  ev.shiftKey ||
                  ev.altKey
                )
                  return;
                ev.preventDefault();
                if (e !== entry)
                  history.pushState({}, "", ev.currentTarget.href);
                navigate(e);
              }}
            >
              <ComponentIcon id={e.id} size={17} />
              {e.name}
            </a>
          ))}
        </section>
      ))}
    </nav>
  );
  const controls = (
    !entry.color && values.color
      ? [...entry.controls, strength]
      : entry.controls
  ).filter((c) => {
    if (c.key === "track")
      return (
        ios &&
        values.layout !== "photos" &&
        values.material === "regular" &&
        values.floating === "on"
      );
    return !ios || c.key !== "tint";
  });
  const Demo = entry.Demo;
  return (
    <>
      <aside>
        <div className="brand">
          <img src="/mark.svg" width="32" height="32" alt="" />
          Nsketch Glass
        </div>
        {rail}
        <a href={repo} className="github">
          <SocialIcon id="github" size={17} /> GitHub <span>↗</span>
        </a>
      </aside>
      <header>
        <button
          className="ui"
          aria-label="Browse components"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
        <div className="brand">
          <img src="/mark.svg" width="26" height="26" alt="" />
          Nsketch Glass
        </div>
        <a href={repo} aria-label="GitHub">
          <SocialIcon id="github" size={18} />
        </a>
      </header>
      <dialog
        ref={mobile}
        onClose={() => setOpen(false)}
        onClick={(ev) => {
          if (ev.target === mobile.current) setOpen(false);
        }}
      >
        <button
          className="ui close"
          onClick={() => setOpen(false)}
          aria-label="Close navigation"
        >
          ×
        </button>
        {open && rail}
      </dialog>
      <main>
        <div className="heading">
          <h1>{entry.name}</h1>
          <button
            className="ui perf"
            aria-pressed={meter}
            onClick={() => {
              setMeter(!meter);
              setMode("Preview");
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            >
              <path d="M1 10h4l3-7 4 14 3-7h4" />
            </svg>
            Stats
          </button>
        </div>
        <p className="subtitle">
          {entry.id === "segmented"
            ? "Drag the selection between options or tap to switch."
            : (entry.summary ?? entry.exportName)}
        </p>
        <div className="tools">
          <Choices
            options={["Preview", "Code"]}
            value={mode}
            change={setMode}
            label="View"
          />
          <div className="backdrops">
            <Choices
              options={["Light", "Dark", "Photo", "Video"]}
              label="Background"
              value={bg[0]!.toUpperCase() + bg.slice(1)}
              change={(v) => {
                if (v === "Video" && !clip) {
                  input.current?.click();
                  return;
                }
                setMode("Preview");
                setBg(v.toLowerCase() as Backdrop);
                setError("");
              }}
            />
            {bg === "photo" && (
              <div className="swatches" role="group" aria-label="Choose photo">
                {PHOTOS.map((p) => (
                  <button
                    className="dot"
                    aria-label={p.label}
                    key={p.id}
                    title={p.label}
                    aria-pressed={photo === p}
                    style={{ backgroundImage: "url(" + p.src + ")" }}
                    onClick={() => {
                      setPhoto(p);
                      setMode("Preview");
                    }}
                  />
                ))}
              </div>
            )}
            {videoMode && (
              <>
                <button
                  className="ui"
                  disabled={mode === "Code"}
                  onClick={() => {
                    const players = stage.current?.querySelectorAll("video");
                    if (!players?.length) return;
                    const play = Array.from(players).every((v) => v.paused);
                    for (const player of players) {
                      if (play)
                        player.play().catch(() => {
                          setPaused(true);
                          setError("Playback was blocked. Try another clip.");
                        });
                      else player.pause();
                    }
                    setPaused(!play);
                  }}
                >
                  {paused ? "Play" : "Pause"}
                </button>
                <button className="ui" onClick={() => input.current?.click()}>
                  Open file
                </button>
              </>
            )}
            <input
              hidden
              type="file"
              ref={input}
              accept="video/*"
              aria-label="Choose local video"
              onChange={(ev) => {
                const file = ev.currentTarget.files?.[0];
                if (!file) return;
                setGrid(false);
                setClip(URL.createObjectURL(file));
                setMode("Preview");
                setBg("video");
                setError("");
                ev.currentTarget.value = "";
              }}
            />
          </div>
          <Copy text={code} />
        </div>
        {mode === "Code" ? (
          <div className="code" tabIndex={0}>
            <CodeBlock code={code} />
          </div>
        ) : (
          <GlassScene
            ref={stage}
            className="stage"
            data-grid={showingGrid || undefined}
            data-backdrop={bg}
            preset={preset}
            clearStyle={ios && systemClear ? "system" : "transparent"}
            appearance={appearance}
            adaptive={
              entry.id === "materials"
                ? values.adaptive === "on"
                : automatic ||
                  !ios ||
                  (preset === "ios-light" &&
                    values.layout === "photos" &&
                    values.floating === "on" &&
                    values.material === "regular")
            }
            tintAmount={
              ios
                ? amount
                : entry.id === "materials"
                  ? (values.tint as TintAmount)
                  : undefined
            }
            telemetry={meter}
            style={{
              minHeight: entry.stageHeight,
              backgroundImage:
                bg === "photo" ? "url(" + photo.src + ")" : undefined,
            }}
          >
            {showingGrid && (
              <ClipGrid
                fixture={__HAS_GRID__ ? undefined : testClip}
                onError={() => setError("A sample video could not load.")}
              />
            )}
            {videoMode && !showingGrid && (
              <GlassVideo
                key={clip}
                src={clip}
                autoPlay
                muted
                playsInline
                loop
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
                onLoadedData={(ev) => setPaused(ev.currentTarget.paused)}
                onError={() =>
                  setError("This video cannot play here. Try another clip.")
                }
              />
            )}
            <div className="demo-stage-body">
              <Demo key={entry.id + revision} values={values} backdrop={bg} />
            </div>
            {meter && <Meter />}
          </GlassScene>
        )}
        {canShowGrid && (
          <div className="row playback">
            <span>Playback</span>
            <Choices
              label="Playback"
              options={["Single", "Grid"]}
              value={grid ? "Grid" : "Single"}
              change={(v) => {
                setGrid(v === "Grid");
                setError("");
              }}
            />
            {grid && <small>Scroll the videos</small>}
          </div>
        )}
        {videoMode && error && <p role="alert">{error}</p>}
        {meter && (
          <p className="hint">
            {engine} · Page counts animation callbacks. Glass counts worker
            renders and sleeps when still. Neither measures display Hz.
          </p>
        )}
        <div className="settings">
          <div className="row style-row">
            <span>Style</span>
            <Choices
              label="Style"
              options={Object.keys(styles)}
              value={style}
              change={(v) => setStyle(v as keyof typeof styles)}
            />
            <button
              className="ui reset"
              onClick={() => {
                set(initial(entry));
                setStyle("iOS dark");
                setAmount(0.5);
                reset((r) => r + 1);
              }}
            >
              ↺ Reset
            </button>
          </div>
          {ios && values.material !== "clear" && (
            <div className="row glass-tint">
              <span>
                {entry.id === "materials" ? "Regular tint" : "Glass tint"}
              </span>
              <div>
                <div className="tint-range">
                  <TintIcon />
                  <input
                    aria-label="Glass tint"
                    aria-valuetext={Math.round(amount * 100) + "%"}
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    style={{ "--fill": amount * 100 + "%" } as CSSProperties}
                    value={Math.round(amount * 100)}
                    onChange={(e) =>
                      setAmount(e.currentTarget.valueAsNumber / 100)
                    }
                  />
                  <TintIcon filled />
                </div>
                <div className="tint-stops">
                  {["Clear", "Default", "Tinted"].map((v, i) => (
                    <button
                      type="button"
                      key={v}
                      aria-pressed={amount === i / 2}
                      onClick={() => setAmount(i / 2)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <output>{Math.round(amount * 100)}%</output>
            </div>
          )}
          {ios && (entry.id === "materials" || values.material === "clear") && (
            <div className="row">
              <span>Clear finish</span>
              <Choices
                label="Clear finish"
                options={["Transparent", "iOS system"]}
                value={systemClear ? "iOS system" : "Transparent"}
                change={(v) =>
                  update(
                    "clearStyle",
                    v === "iOS system" ? "system" : "transparent",
                  )
                }
              />
            </div>
          )}
          {controls.map((c) => (
            <div className="row" key={c.key}>
              <span>{c.label}</span>
              <Choices
                label={c.label}
                options={c.options.map((o) => o.label)}
                value={
                  c.options.find((o) => o.value === values[c.key])?.label ?? ""
                }
                change={(label) =>
                  update(c.key, c.options.find((o) => o.label === label)!.value)
                }
              />
            </div>
          ))}
          <div className="row">
            <span>{entry.color ? "Accent" : "Color tint"}</span>
            <div className="swatches">
              <button
                className="dot none"
                aria-label="Default color"
                aria-pressed={values.color === entry.color}
                onClick={() => update("color", entry.color)}
              />
              {swatches.map((v) => (
                <button
                  className="dot"
                  key={v}
                  style={{ background: v }}
                  aria-label={"Color " + v}
                  aria-pressed={values.color === v}
                  onClick={() => update("color", v)}
                />
              ))}
              <label className="dot custom" title="Custom color">
                +
                <input
                  type="color"
                  aria-label="Custom color"
                  value={values.color || "#ffffff"}
                  onChange={(ev) => update("color", ev.target.value)}
                />
              </label>
            </div>
          </div>
        </div>
        <footer>
          <span>{entry.exportName}</span>
          <a href="https://github.com/unzoid/liquid-glass">
            Based on Moerat Liquid Glass ↗
          </a>
        </footer>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
