import { test, expect } from "@playwright/test";
test("drag, touch, keyboard and material controls", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByText("Rust / WASM", { exact: true })).toBeVisible();
  // The WASM status precedes registration of the draggable surface.
  await expect(page.locator("[data-lg-segmented]")).toHaveAttribute(
    "data-lg-entered",
    "",
  );
  const radio = (name) => page.getByRole("radio", { name });
  const first = await radio("Dawn").boundingBox(),
    last = await radio("Night").boundingBox();
  await page.mouse.move(first.x + 25, first.y + 10);
  await page.mouse.down();
  await page.mouse.move(last.x + 32, last.y + 10, { steps: 10 });
  await page.mouse.up();
  await expect(radio("Night")).toBeChecked();
  await radio("Night").press("Home");
  await expect(radio("Dawn")).toBeChecked();
  await radio("Dusk").tap();
  await expect(radio("Dusk")).toBeChecked();
  await page.getByRole("switch", { name: "Clear" }).click();
  await expect(page.getByRole("switch", { name: "Clear" })).toBeChecked();
  await expect(
    page.locator("[data-lg-segmented] canvas[data-lg-canvas]"),
  ).toBeVisible();
  await expect(page.locator("[data-lg-segmented]")).not.toHaveAttribute(
    "data-lg-fallback",
    "",
  );
  expect(errors).toEqual([]);
  if (process.env.PREVIEW) await page.screenshot({ path: process.env.PREVIEW });
});
test("reduced motion and WASM fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    window.WebAssembly = undefined;
  });
  await page.goto("/");
  await expect(page.getByText("JS motion", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Night" }).tap();
  await expect(page.getByRole("radio", { name: "Night" })).toBeChecked();
  await expect(
    page.locator("[data-lg-segmented] canvas[data-lg-canvas]"),
  ).toBeVisible();
});

test("offline playground renders the built WASM control", async ({ page }) => {
  const { pathToFileURL } = await import("node:url");
  await page.goto(pathToFileURL("example/dist/glass.html").href);
  await expect(page.getByText("Rust / WASM", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Night" }).tap();
  await expect(page.getByRole("radio", { name: "Night" })).toBeChecked();
});

// colors.webm is a two-second test pattern: red for one second, then blue.
// Read from the renderer's own placeholder. Inspecting the page behind transparent
// glass instead would also pass if the video played but the refraction froze.
for (const fallback of [false, true]) {
  test(
    "glass follows live video, paused seeks and removal via " +
      (fallback ? "bitmap" : "VideoFrame"),
    async ({ page }) => {
      await page.addInitScript((fallback) => {
        if (fallback) window.VideoFrame = undefined;
        window.frameCount = 0;
        const post = Worker.prototype.postMessage;
        Worker.prototype.postMessage = function (m, ...args) {
          if (m.type === "display")
            for (const b of m.patch.bitmaps) {
              if ("displayWidth" in b.image) window.frameCount++;
            }
          return post.call(this, m, ...args);
        };
      }, fallback);
      await page.goto("/");
      await page.locator("#video").setInputFiles("tests/colors.webm");
      const video = page.locator("video");
      await expect
        .poll(() => video.evaluate((v) => v.currentTime))
        .toBeGreaterThan(0.15);
      if (!fallback)
        await expect
          .poll(() => page.evaluate(() => window.frameCount))
          .toBeGreaterThan(1);
      const tint = () =>
        page
          .locator("[data-lg-segmented] canvas[data-lg-canvas]")
          .evaluate((el) => {
            const c = document.createElement("canvas");
            c.height = c.width = 16;
            const ctx = c.getContext("2d");
            ctx.drawImage(el, 0, 0, 16, 16);
            const pixels = ctx.getImageData(0, 0, 16, 16).data;
            let sum = 0;
            for (let i = 0; i < pixels.length; i += 4)
              sum += pixels[i] - pixels[i + 2];
            return sum;
          });
      await video.evaluate((v) => {
        v.pause();
        v.currentTime = 0.35;
      });
      await expect.poll(tint).toBeGreaterThan(300);
      await video.evaluate((v) => {
        v.currentTime = 1.5;
      });
      await expect.poll(tint).toBeLessThan(-300);
      await page.getByRole("button", { name: "Restore landscape" }).click();
      await expect(video).toHaveCount(0);
    },
  );
}

async function openFeed(page, { fallback = false } = {}) {
  const { resolve } = await import("node:path");
  await page.route("**/colors.webm", route => route.fulfill({ path: "tests/colors.webm" }));
  await page.route("**/main.jsx", route => route.continue({
    url: new URL("/@fs/" + resolve("tests/feed.jsx"), route.request().url()).href,
  }));
  await page.goto("/");
  await expect(page.getByRole("radiogroup", { name: "Feed" })).toHaveAttribute(
    fallback ? "data-lg-fallback" : "data-lg-entered", "",
  );
}

test("only standalone regular segments use a separate backdrop", async ({ page }) => {
  await openFeed(page);
  const feed = page.getByRole("radiogroup", { name: "Feed" });
  const grouped = page.getByRole("radiogroup", { name: "Grouped picker" });
  const toggle = page.getByRole("button", { name: "Change material" });
  await expect(feed).toHaveAttribute("data-lg-backdrop", "true");
  await expect(grouped).not.toHaveAttribute("data-lg-backdrop");
  await toggle.click();
  await expect(feed).not.toHaveAttribute("data-lg-backdrop");
  await toggle.click();
  await expect(feed).toHaveAttribute("data-lg-backdrop", "true");
  await expect(grouped).not.toHaveAttribute("data-lg-backdrop");
});

test("a local tint updates, accepts zero and returns to the scene without retinting siblings", async ({ page }) => {
  await page.addInitScript(() => {
    window.haze = {};
    const post = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (m, ...args) {
      if (m.type === "frame") {
        for (const { size, material } of m.surfaces) {
          if (material) window.haze[size.width] = Number(material.system.haze.toFixed(2));
        }
      }
      return post.call(this, m, ...args);
    };
  });
  await openFeed(page);
  const local = page.getByRole("button", { name: "Local" });
  const haze = () => page.evaluate(() => [80, 100, 120, 140].map(width => window.haze[width]));
  await expect.poll(haze).toEqual([0.84, 1, 0.84, 0.84]);
  await expect(local).not.toHaveAttribute("tintamount");
  await local.tap();
  await expect.poll(haze).toEqual([0, 1, 0, 0]);
  await local.tap();
  await expect.poll(haze).toEqual([1, 1, 1, 0.5]);
});

test("rapid controlled selection reversals keep the same video playing and labels still", async ({ page }) => {
  await openFeed(page);
  const video = page.locator("video");
  await expect.poll(() => video.evaluate(v => v.currentTime)).toBeGreaterThan(0);
  await video.evaluate(v => {
    window.original = v;
    window.interruptions = [];
    for (const name of ["pause", "loadstart", "emptied"])
      v.addEventListener(name, () => window.interruptions.push(name));
  });
  const feed = page.getByRole("radiogroup", { name: "Feed" });
  const label = name => feed.getByRole("radio", { name });
  const metrics = () => feed.getByRole("radio").evaluateAll(nodes =>
    nodes.map(node => {
      const text = document.createRange();
      text.selectNodeContents(node);
      const { x, y, width, height } = text.getBoundingClientRect();
      const { fontWeight, letterSpacing } = getComputedStyle(node);
      return { x, y, width, height, fontWeight, letterSpacing };
    }),
  );
  const initial = await metrics();
  expect(initial).toHaveLength(2);
  for (const name of ["Two", "One", "Two", "One"]) {
    await label(name).tap();
    await expect(label(name)).toBeChecked();
    expect(await metrics()).toEqual(initial);
  }
  await video.evaluate(v => new Promise(resolve => v.requestVideoFrameCallback(() => resolve())));
  expect(await metrics()).toEqual(initial);
  expect(await video.evaluate(v => [v === window.original, v.paused, window.interruptions]))
    .toEqual([true, false, []]);
});

test("dark fallback glass keeps a soft rim when the worker is unavailable", async ({ page }) => {
  await page.addInitScript(() => { window.OffscreenCanvas = undefined; });
  await openFeed(page, { fallback: true });
  const surface = page.getByText("Surface", { exact: true });
  const button = page.getByRole("button", { name: "Local" });
  for (const control of [surface, button]) {
    await expect(control).toHaveAttribute("data-lg-fallback", "");
    await expect(control).toHaveAttribute("data-lg-tone", "dark");
    const { boxShadow, filter } = await control.evaluate(node => {
      const style = getComputedStyle(node);
      return { boxShadow: style.boxShadow, filter: style.backdropFilter };
    });
    expect(filter).toContain("blur(");
    expect(boxShadow).toContain("inset");
    expect(boxShadow).not.toContain("0px 0px 0px 1px inset");
  }
});

/** What the canvas covers of the browser's own glass: its middle, and anything down its center. */
const canvasAlpha = (canvas) => canvas.evaluate(el => {
  const c = document.createElement("canvas");
  c.width = el.width;
  c.height = el.height;
  const ctx = c.getContext("2d");
  ctx.drawImage(el, 0, 0);
  const column = ctx.getImageData(Math.floor(el.width / 2), 0, 1, el.height).data;
  const center = column[4 * Math.floor(el.height / 2) + 3];
  return { center, rim: column.some((value, i) => i % 4 === 3 && value > 0) };
});

test("the composer keeps a transparent canvas center and a rendered rim over video", async ({ page }) => {
  await openFeed(page);
  const panel = page.getByText("Surface", { exact: true });
  await expect(panel).toHaveAttribute("data-lg-entered", "");
  const canvas = panel.locator("canvas[data-lg-canvas]");
  const alpha = () => canvasAlpha(canvas);
  await expect.poll(alpha).toEqual({ center: 0, rim: true });
  await page.getByRole("button", { name: "Local" }).tap();
  await expect.poll(alpha).toEqual({ center: 255, rim: true });
});

test("the bent edge follows the page behind it and adds no ring over a flat one", async ({ page }) => {
  await openFeed(page);
  // An unreadable page reaches the glass as one flat color, like this one.
  await page.locator("video").evaluate(video => { video.style.visibility = "hidden"; });
  // With no tint, the glass lets through enough detail to see it bend.
  await page.getByRole("button", { name: "Local" }).tap();
  const canvas = page.getByRole("button", { name: "Menu" }).locator("[data-lg-canvas]");
  await expect.poll(() => canvasAlpha(canvas)).toEqual({ center: 0, rim: true });
  // The most the canvas covers 3 to 8 px inside the 40 px button's top edge, past the rim light.
  const cover = () => canvas.evaluate(el => {
    const c = document.createElement("canvas");
    c.width = el.width;
    c.height = el.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(el, 0, 0);
    const { data } = ctx.getImageData(Math.floor(el.width / 2), Math.floor(el.height / 2) - 17, 1, 6);
    return Math.max(...data.filter((_, i) => i % 4 === 3));
  });
  expect(await cover()).toBeLessThan(30);
  // Black stripes on the light page, measured from the button because fonts move it.
  await page.getByRole("button", { name: "Menu" }).evaluate(button => {
    const video = document.querySelector("video");
    const top = button.getBoundingClientRect().top - video.getBoundingClientRect().top;
    for (let y = top + 2; y < top + 40; y += 12) {
      const stripe = document.createElement("div");
      stripe.style.cssText = `position:absolute;left:0;top:${y}px;width:100%;height:6px;background:black`;
      video.after(stripe);
    }
  });
  await expect.poll(cover, { timeout: 10_000 }).toBeGreaterThan(60);
});

test("round buttons use local tint, accept zero and inherit the scene again", async ({ page }) => {
  await openFeed(page);
  const menu = page.getByRole("button", { name: "Menu" });
  const local = page.getByRole("button", { name: "Local" });
  await expect(menu).toHaveAttribute("type", "button");
  await expect(menu).toHaveAttribute("data-lg-entered", "");
  await expect(menu).toHaveCSS("width", "40px");
  await expect(menu).toHaveCSS("height", "40px");
  await expect(menu).toHaveCSS("background-color", "rgba(57, 57, 57, 0.64)");
  await expect(menu).toHaveCSS("backdrop-filter", "blur(18px) saturate(1.55) brightness(1.36) opacity(0.9)");
  // The bent edge is drawn over the browser's own fill and never covers its middle.
  await expect.poll(() => canvasAlpha(menu.locator("[data-lg-canvas]"))).toEqual({ center: 0, rim: true });
  await local.tap();
  await expect(menu).toHaveCSS("backdrop-filter", /opacity\(0.24\)/);
  await expect(menu).toHaveCSS("opacity", "1");
  await local.tap();
  await expect(menu).toHaveCSS("backdrop-filter", /opacity\(1\)/);
});

/** The iPhone-only loop, which `GestureEvent` turns on, with everything that would keep a phone awake counted. */
async function openPhoneFeed(page) {
  await page.addInitScript(() => {
    window.GestureEvent = class {};
    Object.defineProperty(navigator, "platform", { get: () => "MacIntel" });
    Object.defineProperty(navigator, "maxTouchPoints", { get: () => 5 });
    window.ticks = window.scrolls = window.frames = window.taken = 0;
    const post = MessagePort.prototype.postMessage;
    MessagePort.prototype.postMessage = function (...args) {
      window.ticks++;
      return post.apply(this, args);
    };
    const send = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (m, ...args) {
      if (m.type === "frame") window.frames++;
      if (m.type === "display") window.taken += m.patch.bitmaps.length;
      return send.call(this, m, ...args);
    };
    window.addEventListener("scroll", () => window.scrolls++, { capture: true, passive: true });
  });
  await openFeed(page);
}

/** What happened in a second and a half, once whatever the page was doing has settled. */
const quietly = (page) => page.evaluate(async () => {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  await wait(2500);
  window.ticks = window.scrolls = window.frames = window.taken = 0;
  await wait(1500);
  return { ticks: window.ticks, scrolls: window.scrolls, frames: window.frames, taken: window.taken };
});

// The loop's own hidden scroller used to count as the page scrolling, so it never stopped.
test("on a phone the frame loop stops when nothing moves", async ({ page }) => {
  await openPhoneFeed(page);
  await page.locator("video").evaluate(video => video.pause());
  expect(await quietly(page)).toEqual({ ticks: 0, scrolls: 0, frames: 0, taken: 0 });
  // Nor does a clip going round again start it, which it reports as a seek. Its picture is drawn.
  await page.locator("video").evaluate(video => video.dispatchEvent(new Event("seeked")));
  await expect.poll(() => page.evaluate(() => window.frames)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.ticks)).toBe(0);
  // It still starts again for a touch, which lands on the pad over the control.
  await page.getByRole("radiogroup", { name: "Feed" }).getByRole("radio", { name: "Two" }).tap({ force: true });
  await expect.poll(() => page.evaluate(() => window.ticks)).toBeGreaterThan(20);
});

test("on a phone a playing video doesn't hold the frame loop on", async ({ page }) => {
  await openPhoneFeed(page);
  const video = page.locator("video");
  await expect.poll(() => video.evaluate(v => v.currentTime)).toBeGreaterThan(0);
  const { ticks, scrolls, frames, taken } = await quietly(page);
  expect(scrolls).toBe(0);
  // Its pictures are drawn, one frame each. The clip turns from red to blue every second, and only
  // the glass fading to suit that runs the loop; held on, it ticks 360 times and draws 80 frames.
  expect(taken).toBeGreaterThan(5);
  expect(frames).toBeLessThan(45);
  expect(ticks).toBeLessThan(200);
  // However fast its pictures come, the phone copies one per 60 ms at most.
  await video.evaluate(v => { v.playbackRate = 4; });
  expect((await quietly(page)).taken).toBeLessThanOrEqual(26);
});

// The loop ticks up to 120 times a second, and anything that changed used to get a frame of its
// own: a phone that paints 60 drew the glass again for a page that hadn't moved.
test("on a phone scrolling draws the glass once per step", async ({ page }) => {
  await openPhoneFeed(page);
  const drawn = await page.evaluate(async () => {
    const paint = () => new Promise(requestAnimationFrame);
    // Content behind the control that changes between the steps.
    const behind = document.createElement("div");
    behind.style.cssText = "position:absolute;inset:0;z-index:0";
    document.querySelector("video").after(behind);
    document.body.append(Object.assign(document.createElement("div"), { style: "height: 4000px" }));
    let hue = 0;
    const change = () => (behind.style.background = `hsl(${(hue += 40)} 80% 50%)`);
    const beat = setInterval(change, 7);
    let extra = 0;
    for (let step = 0; step < 90; step += 1) {
      window.frames = 0;
      scrollBy(0, step % 40 < 20 ? 4 : -4);
      await paint();
      if (step >= 20) extra += Math.max(0, window.frames - 1);
    }
    clearInterval(beat);
    // The last change, made as the page stops, isn't left waiting for a step that never comes.
    await paint();
    window.frames = 0;
    change();
    await new Promise(resolve => setTimeout(resolve, 100));
    return { extra, last: window.frames };
  });
  expect(drawn.extra).toBeLessThan(8);
  expect(drawn.last).toBeGreaterThan(0);
});

// Labels are read from the page, then drawn by a worker that may skip to a later frame. They used
// to be placed by where the bar was in that frame, so a flicked page threw them out of the bar.
test("on a phone a pinned bar keeps its labels while the page is flicked", async ({ page }) => {
  await page.addInitScript(() => {
    window.GestureEvent = class {};
    Object.defineProperty(navigator, "platform", { get: () => "MacIntel" });
    Object.defineProperty(navigator, "maxTouchPoints", { get: () => 5 });
    // A phone's worker: every frame takes 16 ms longer than here.
    const Native = window.Worker;
    window.Worker = class extends Native {
      constructor(url, options) {
        const code = `const add = self.addEventListener.bind(self), handlers = [], early = [];
          let ready = false;
          const run = event => {
            if (event.data?.type === "frame") { const start = performance.now(); while (performance.now() - start < 16); }
            for (const handler of handlers) handler(event);
          };
          add("message", event => ready ? run(event) : early.push(event));
          self.addEventListener = (type, handler, ...rest) => type === "message" ? handlers.push(handler) : add(type, handler, ...rest);
          await import(${JSON.stringify(String(new URL(url, location.href)))});
          ready = true;
          early.forEach(run);`;
        super(URL.createObjectURL(new Blob([code], { type: "text/javascript" })), { ...options, type: "module" });
      }
    };
  });
  const { resolve } = await import("node:path");
  await page.route("**/main.jsx", route => route.continue({
    url: new URL("/@fs/" + resolve("tests/feed.jsx"), route.request().url()).href,
  }));
  await page.goto("/#pinned");
  await expect(page.getByLabel("Pinned", { exact: true })).toHaveAttribute("data-lg-labels", /.*/);
  const seen = await page.evaluate(async () => {
    const wait = ms => new Promise(done => setTimeout(done, ms));
    const bar = document.querySelector("[aria-label=Pinned]");
    const canvas = bar.querySelector("canvas") ?? bar.parentElement.querySelector("canvas");
    const copy = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    /** White pixels inside the bar, which are its labels, and how far down they sit. */
    const ink = () => {
      const { width, height } = Object.assign(copy.canvas, { width: canvas.width, height: canvas.height });
      copy.drawImage(canvas, 0, 0);
      const box = bar.getBoundingClientRect(), all = canvas.getBoundingClientRect(), scale = width / all.width;
      const { data } = copy.getImageData((box.left - all.left) * scale, (box.top - all.top) * scale, box.width * scale, Math.min(height, box.height * scale));
      let count = 0, rows = 0;
      for (let i = 0; i < data.length; i += 4) if (Math.min(data[i], data[i + 1], data[i + 2], data[i + 3]) > 200) {
        count += 1;
        rows += Math.floor(i / 4 / Math.floor(box.width * scale));
      }
      return { count, middle: rows / count / scale };
    };
    scrollTo(0, 900);
    await wait(1200);
    const rest = ink();
    let flicking = true, y = 900, step = 48;
    // The page moves between frames and says so at the next one, as in a phone's flick. Its cards
    // change as they come into view, so it is also read between two frames of the glass.
    const cards = document.querySelectorAll("[data-row]");
    const flick = (async () => {
      while (flicking) {
        await wait(7);
        if (y > 7000) step = -48;
        if (y < 900) step = 48;
        scrollTo(0, y += step);
        cards[Math.floor((y + 500) / 150)].style.background = `hsl(${y % 360} 60% 25%)`;
      }
    })();
    let blank = 0, moved = 0;
    for (const end = performance.now() + 5000; performance.now() < end;) {
      await new Promise(requestAnimationFrame);
      const now = ink();
      if (now.count < rest.count / 4) blank += 1;
      else if (Math.abs(now.middle - rest.middle) > 2) moved += 1;
    }
    flicking = false;
    await flick;
    return { rest: rest.count, blank, moved };
  });
  expect(seen.rest).toBeGreaterThan(50);
  expect(seen).toMatchObject({ blank: 0, moved: 0 });
});
