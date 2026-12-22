import { test, expect } from "@playwright/test";

test("iOS track stays fixed while the lens moves, including after a horizontal scroll", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/liquid-glass/segmented");
  const control = page.locator("[data-lg-segmented]");
  const btn = (name) => page.getByRole("button", { name, exact: true });
  await expect(control).toHaveAttribute("data-lg-entered", "");
  await expect(control).toHaveAttribute("data-lg-labels", "");
  await expect(control).toHaveAttribute("data-lg-backdrop", "true");
  const { x, y, width, height } = await control.boundingBox();
  expect(height).toBe(32);
  await page.mouse.move(x + width / 2, y + 20);
  await page.mouse.down();
  await page.mouse.move(x + width * 0.9, y + 20, { steps: 15 });
  expect(await control.boundingBox()).toEqual({ x, y, width, height });
  await expect(control).toHaveCSS("--lg-segment-selected-color", "#fff");
  await page.mouse.up();
  await expect(page.getByRole("radio", { name: "Month" })).toBeChecked();
  await btn("Categories").click();
  await page.getByRole("radio", { name: "Nsketch" }).press("End");
  const last = page.getByRole("radio", { name: "Baby" });
  await expect(last).toBeChecked();
  await expect(last).toBeInViewport({ ratio: 0.95 });
  await expect(control).not.toHaveAttribute("data-lg-labels", "");
  await expect(control).toHaveAttribute("data-lg-native-labels", "true");
  await expect(last).toHaveCSS("color", "rgb(255, 255, 255)");
  await btn("Moerat").click();
  await expect(control).not.toHaveAttribute("data-lg-backdrop", "true");
  await btn("iOS dark").click();
  await btn("Code").click();
  await expect(page.locator("pre")).toContainText('preset="ios-dark"');
  await expect(page.locator("pre")).toContainText("scrollable");
  expect(errors).toEqual([]);
});

test("reference links open the 240 pt picker over a playing clip in each mode", async ({
  page,
}) => {
  for (const theme of ["dark", "light"]) {
    await page.goto("/liquid-glass/segmented?compare=1&style=" + theme);
    const bar = page.getByRole("radiogroup", { name: "Period" });
    await expect(bar).toHaveAttribute("data-lg-ios", theme);
    await expect(bar).toHaveAttribute("data-lg-entered", "");
    await expect(bar).toHaveCSS("width", "240px");
    await expect(bar).toHaveCSS("height", "32px");
    await expect(page.getByRole("radio", { name: "Week" })).toBeChecked();
    const video = page.locator("video").first();
    await expect
      .poll(() => video.evaluate((v) => v.currentTime))
      .toBeGreaterThan(0.12);
    await page.getByRole("button", { name: "Code", exact: true }).click();
    await expect(page.locator("pre")).toContainText("min(240px, 100%)");
  }
});

test("catalog opens all components and their code", async ({ page }) => {
  await page.setViewportSize({ width: 1190, height: 880 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/liquid-glass/segmented");
  const links = page.locator("aside nav a");
  await expect(links).toHaveCount(19);
  for (const link of await links.all()) {
    const heading = await link.innerText();
    await link.click();
    await expect(page.locator("h1")).toHaveText(heading);
    await expect(page.locator(".stage")).toBeVisible();
    await page.getByRole("button", { name: "Code", exact: true }).click();
    await expect(page.locator("pre")).toContainText("Glass");
  }
  expect(errors).toEqual([]);
});

test("videos outside the glass stop sending frames and resume on scroll", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.live = new Map();
    const post = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (m, ...args) {
      if (m.type === "display")
        for (const b of m.patch.bitmaps)
          if (b.live) window.live.set(b.id, (window.live.get(b.id) || 0) + 1);
      return post.call(this, m, ...args);
    };
  });
  await page.goto("/liquid-glass/segmented?feed=grid");
  const feed = page.locator(".clip-grid");
  test.skip(!(await feed.count()), "Optional grid clips are not installed");
  await expect(feed.locator("video")).toHaveCount(8);
  const ids = () => page.evaluate(() => [...window.live.keys()]);
  await expect.poll(async () => (await ids()).length).toBeGreaterThanOrEqual(2);
  const first = await ids();
  expect(first.length).toBeLessThan(8);
  await feed.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect
    .poll(async () => (await ids()).length)
    .toBeGreaterThan(first.length);
  const rates = () =>
    page.evaluate((first) => first.map((id) => window.live.get(id)), first);
  await page.waitForTimeout(300);
  const before = await rates();
  await page.waitForTimeout(400);
  expect(await rates()).toEqual(before);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect
    .poll(() =>
      feed.evaluate((el) =>
        [...el.querySelectorAll("video")].every((v) => v.paused),
      ),
    )
    .toBe(true);
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect
    .poll(() =>
      feed.evaluate((el) =>
        [...el.querySelectorAll("video")].some((v) => !v.paused),
      ),
    )
    .toBe(true);
});

// The tint slider is glass, not a form field: set it with the keyboard, as a person can.
async function setTint(slider, percent) {
  await slider.press("Home");
  for (let i = 0; i < Math.floor(percent / 10); i++) await slider.press("PageUp");
  for (let i = 0; i < percent % 10; i++) await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", String(percent));
}

test("iOS light, glass tint and color tint are independent and exportable", async ({
  page,
}) => {
  await page.goto("/liquid-glass/segmented?style=light&tint=tinted");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const bar = page.locator("[data-lg-segmented]");
  await expect(bar).toHaveAttribute("data-lg-entered", "");
  await expect(bar).toHaveAttribute("data-lg-ios", "light");
  await expect(bar).toHaveCSS("--lg-segment-selected-color", "#000");
  await expect(bar).toHaveAttribute("data-lg-labels", "");
  const slider = page.getByRole("slider", { name: "Glass tint" });
  await expect(slider).toHaveAttribute("aria-valuenow", "100");
  const track = () =>
    bar.evaluate((el) => getComputedStyle(el).backgroundColor);
  const strong = await track();
  await setTint(slider, 25);
  await expect.poll(track).not.toEqual(strong);
  await button("Color #0a84ff").click();
  await expect(bar).toHaveAttribute("data-lg-backdrop", "true");
  await expect(bar).toHaveCSS("background-image", /gradient/);
  await button("Code").click();
  await expect(page.locator("pre")).toContainText(
    'preset="ios-light" tintAmount={0.25}',
  );
  await expect(page.locator("pre")).toContainText("#0a84ff40");
  await button("Preview").click();
  await button("Default").click();
  await expect(slider).toHaveAttribute("aria-valuenow", "50");
  await page
    .getByRole("group", { name: "Material", exact: true })
    .getByRole("button", { name: "Clear", exact: true })
    .click();
  await expect(slider).toHaveCount(0);
  await expect(bar).not.toHaveAttribute("data-lg-backdrop", "true");
  await button("Moerat").click();
  await expect(bar).not.toHaveAttribute("data-lg-ios", "light");
});

test("the tint slider's thumb turns to glass while held and sets the tint as it moves", async ({ page }) => {
  await page.goto("/liquid-glass/segmented");
  const slider = page.getByRole("slider", { name: "Glass tint" });
  const face = slider.locator("[data-lg-thumb-face]");
  await slider.scrollIntoViewIfNeeded();
  await expect(slider.locator("canvas[data-lg-canvas]")).toHaveCount(1);
  const { x, y, width, height } = await slider.boundingBox();
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  // The white face gives way to the lens.
  await expect(face).toHaveCSS("opacity", "0");
  await expect(slider).toHaveAttribute("aria-valuenow", "50");
  await page.mouse.move(x + width / 2 + 500, y + height / 2, { steps: 12 });
  await expect(slider).toHaveAttribute("aria-valuetext", "100%");
  await expect(page.getByRole("button", { name: "Tinted", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.mouse.up();
  await expect(face).toHaveCSS("opacity", "1");
});

test("with iOS touch handling, the tint slider follows sideways drags and leaves swipes up to the page", async ({ page }) => {
  // GestureEvent is how the SDK recognizes iOS, where a native scroller reads the finger.
  await page.addInitScript(() => { window.GestureEvent ??= class extends Event {}; });
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/liquid-glass/segmented");
  const slider = page.getByRole("slider", { name: "Glass tint" });
  const track = page.locator(".tint-range [data-lg-slider]");
  await expect(track).toHaveAttribute("data-lg-padded", "");
  const cdp = await page.context().newCDPSession(page);
  // A finger going down `from` along the track, then by each of `moves` in turn.
  const swipe = async (from, ...moves) => {
    await track.evaluate((el) => el.scrollIntoView({ block: "center" }));
    const { x, y, width, height } = await track.boundingBox();
    const before = await page.evaluate(() => scrollY);
    const finger = { x: x + width * from, y: y + height / 2 };
    const touch = (type) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [finger] });
    await touch("touchStart");
    for (const [dx, dy] of moves)
      for (let i = 0; i < 12; i++) {
        finger.x += dx / 12;
        finger.y += dy / 12;
        await touch("touchMove");
        await page.waitForTimeout(16);
      }
    await touch("touchEnd");
    return (await page.evaluate(() => scrollY)) - before;
  };
  // Up from the bare track, up and part of the way back, then up from the thumb.
  for (const [from, ...moves] of [[0.2, [0, -90]], [0.2, [0, -90], [0, 85]], [0.5, [0, -90]]]) {
    const scrolled = await swipe(from, ...moves);
    if (moves.length === 1) expect(scrolled).toBeGreaterThan(40);
    await expect(slider.locator("[data-lg-thumb-face]")).toHaveCSS("opacity", "1");
    await expect(slider).toHaveAttribute("aria-valuenow", "50");
  }
  // Sideways, the thumb ends up under the finger.
  expect(await swipe(0.5, [80, 0])).toBe(0);
  const rail = await track.evaluate((el) => el.offsetWidth - 37);
  await expect.poll(async () => Math.abs(Number(await slider.getAttribute("aria-valuenow")) - 50 - 8000 / rail)).toBeLessThan(2);
  // Another finger resting on the track, and lifting last, doesn't take the thumb with it.
  const value = await slider.getAttribute("aria-valuenow");
  const box = await track.boundingBox();
  const first = { id: 1, x: box.x + 18.5 + (rail * value) / 100, y: box.y + box.height / 2 };
  const second = { id: 2, x: box.x + 20, y: first.y };
  const touches = (type, ...touchPoints) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  await touches("touchStart", first);
  for (let i = 0; i < 12; i++) {
    first.x -= 5;
    await touches("touchMove", first);
    await page.waitForTimeout(16);
  }
  await touches("touchStart", first, second);
  // Leaving the first finger out lifts it.
  await touches("touchMove", second);
  await touches("touchEnd");
  await expect(slider.locator("[data-lg-thumb-face]")).toHaveCSS("opacity", "1");
  expect(Math.abs(Number(await slider.getAttribute("aria-valuenow")) - value + 6000 / rail)).toBeLessThan(6);
  // A tap on the bare track still goes there.
  const { x, y, width, height } = await track.boundingBox();
  await page.touchscreen.tap(x + width * 0.2, y + height / 2);
  await expect.poll(async () => Number(await slider.getAttribute("aria-valuenow"))).toBeLessThan(25);
});

test("the tint slider stays visible in high contrast", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/liquid-glass/segmented");
  const range = page.locator(".tint-range");
  for (const [part, color] of [
    ["[data-lg-slider-track]", "rgb(59, 59, 64)"],
    ["[data-lg-slider-fill]", "rgb(0, 136, 255)"],
    ["[data-lg-thumb-face]", "rgb(255, 255, 255)"],
  ])
    await expect(range.locator(part)).toHaveCSS("background-color", color);
});

test("dark Button glass preserves backdrop color through high tint", async ({ page }) => {
  // Center of a SwiftUI regular capsule over sRGB #785438 on iOS 27.
  // Sample the open space to the left of Day, away from the rim and glyphs.
  await page.goto("/liquid-glass/segmented?style=dark&photo=dunes&tint=0.6");
  const bar = page.getByRole("radiogroup", { name: "Period" });
  await expect(bar).toHaveAttribute("data-lg-entered", "");
  await expect(bar).toHaveAttribute("data-lg-track", "glass");
  // A second patch of 12 pt stripes checks how much detail survives.
  await page.addStyleTag({
    content: `.stage { background:
      linear-gradient(to right, #785438 50%, transparent 50%),
      repeating-linear-gradient(to right, #252525 0 12px, #e0e0e0 12px 24px) !important }`,
  });
  const slider = page.getByRole("slider", { name: "Glass tint" });
  for (const [percent, reference, contrast] of [
    [60, [128, 92, 64], 24],
    [80, [104, 77, 55], 9],
    [95, [91, 69, 52], 2], // RGB midpoint of the 90% and 100% samples.
    [100, [86, 67, 51], 0],
  ]) {
    await setTint(slider, percent);
    const png = await bar.screenshot({ scale: "css" });
    const { rgb, range } = await page.evaluate(async (encoded) => {
      const image = new Image();
      image.src = "data:image/png;base64," + encoded;
      await image.decode();
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.drawImage(image, 0, 0);
      const rgb = [...ctx.getImageData(20, 16, 1, 1).data].slice(0, 3);
      // Above the Month label, spanning one full light/dark cycle.
      const row = ctx.getImageData(188, 6, 24, 1).data;
      const values = row.filter((_, i) => i % 4 === 0);
      return { rgb, range: Math.max(...values) - Math.min(...values) };
    }, png.toString("base64"));
    const error = Math.max(...reference.map((value, i) => Math.abs(value - rgb[i])));
    expect(error, `${percent}% tint rendered rgb(${rgb})`).toBeLessThanOrEqual(4);
    expect(Math.abs(range - contrast), `${percent}% stripe range ${range}`).toBeLessThanOrEqual(4);
    if (percent < 100) expect(range).toBeGreaterThan(0);
  }
});

test("button glass removes the second picker fill without changing tint or selection", async ({
  page,
}) => {
  await page.goto("/liquid-glass/segmented?compare=1&photo=night&tint=tinted");
  const bar = page.getByRole("radiogroup", { name: "Period" });
  const button = (name) => page.getByRole("button", { name, exact: true });
  await expect(bar).toHaveAttribute("data-lg-entered", "");
  await expect(bar).toHaveAttribute("data-lg-track", "glass");
  await expect(page.locator(".stage")).toHaveCSS(
    "background-image",
    /photo-night/,
  );
  const dark = await bar.evaluate((el) => getComputedStyle(el).backgroundColor);
  await button("iOS picker").click();
  await expect(bar).toHaveAttribute("data-lg-track", "picker");
  await expect(bar).not.toHaveCSS("background-color", dark);
  await expect(page.getByRole("slider", { name: "Glass tint" })).toHaveAttribute("aria-valuenow", "100");
  await button("Button glass").click();
  await expect(bar).toHaveCSS("background-color", dark);
  await button("iOS light").click();
  await expect(bar).toHaveAttribute("data-lg-recessed", "true");
  await expect(bar).not.toHaveCSS("background-color", dark);
  await button("iOS dark").click();
  await expect(bar).not.toHaveAttribute("data-lg-recessed", "true");
  await expect(bar).toHaveCSS("background-color", dark);
  await expect(page.getByRole("radio", { name: "Week" })).toBeChecked();
  await button("Code").click();
  await expect(page.locator("pre")).toContainText('track="glass"');
  await button("Moerat").click();
  await expect(page.locator("pre")).not.toContainText('track="glass"');
});

test("selection links, preview and exported code agree across presets and controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1190, height: 880 });
  await page.goto("/liquid-glass/segmented?selection=blue&track=picker");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const bar = page.locator("[data-lg-segmented]");
  const code = page.locator("pre");
  const go = (name) => page.getByRole("link", { name, exact: true }).click();
  await expect(button("Blue")).toHaveAttribute("aria-pressed", "true");
  await expect(bar).toHaveAttribute("data-lg-selection", "blue");
  await expect(bar).toHaveAttribute("data-lg-track", "picker");
  await button("Code").click();
  await expect(code).toContainText('selectionStyle="blue"');
  await button("Moerat").click();
  await expect(code).toContainText('selectionStyle="blue"');
  await go("Tab Bar");
  await expect(page).toHaveURL(/tab-bar\?selection=blue$/);
  await expect(page.locator("[data-lg-tabbar]")).toHaveAttribute(
    "data-lg-selection",
    "blue",
  );
  await button("Neutral").click();
  await expect(page).toHaveURL(/tab-bar\?selection=neutral$/);
  await page.reload();
  await expect(bar).toHaveAttribute("data-lg-selection", "neutral");
  await button("Code").click();
  await expect(code).toContainText('selectionStyle="neutral"');
  await go("Overview");
  await expect(bar).toHaveAttribute("data-lg-selection", "neutral");
  await button("iOS light").click();
  await button("Auto").click();
  await expect(bar).not.toHaveAttribute("data-lg-selection");
  await expect(page).toHaveURL(/liquid-glass\/overview$/);
  await button("Code").click();
  await expect(code).not.toContainText("selectionStyle=");
  await go("Segmented");
  await expect(button("Auto")).toHaveAttribute("aria-pressed", "true");
});

test.describe("pinch zoom", () => {
  test.use({ deviceScaleFactor: 2 });

  test("3× pinch sharpens the picker and glyphs without enlarging live video", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Uses Chromium pinch emulation");
    await page.addInitScript(() => {
      window.zoomProbe = { live: 0, textWidth: 0, sceneDpr: 0 };
      const post = Worker.prototype.postMessage;
      Worker.prototype.postMessage = function (m, ...args) {
        const probe = window.zoomProbe;
        if (m.type === "frame") probe.sceneDpr = m.viewport.dpr;
        if (m.type === "display") {
          // The initial poster can be uploaded without the live flag.
          // Only count textures owned by this page's glass surfaces.
          const labels = new Set(
            m.patch.upsert
              .filter((item) => item.kind === "bitmap" && item.owner !== 0)
              .map((item) => item.bitmap),
          );
          for (const { live, image, id } of m.patch.bitmaps) {
            if (live) probe.live++;
            else if (labels.has(id))
              probe.textWidth = Math.max(probe.textWidth, image.width);
          }
        }
        return post.call(this, m, ...args);
      };
    });
    await page.goto("/liquid-glass/segmented?compare=1&track=picker");
    const bar = page.locator("[data-lg-segmented]");
    await expect(bar).toHaveAttribute("data-lg-labels", "");
    const density = () =>
      page
        .locator("[data-lg-canvas]")
        .first()
        .evaluate((canvas) =>
          Math.round(canvas.width / canvas.getBoundingClientRect().width),
        );
    const probe = () => page.evaluate(() => window.zoomProbe);
    await expect.poll(density).toBe(2);
    await expect.poll(async () => (await probe()).live).toBeGreaterThan(0);
    const normal = await probe();
    expect(normal.textWidth).toBeGreaterThan(0);
    const session = await page.context().newCDPSession(page);
    const zoom = (pageScaleFactor) =>
      session.send("Emulation.setPageScaleFactor", { pageScaleFactor });
    await zoom(3);
    await expect.poll(density).toBe(6);
    await expect(bar).toHaveCSS("width", "240px");
    await expect
      .poll(async () => (await probe()).live)
      .toBeGreaterThan(normal.live);
    await expect
      .poll(async () => (await probe()).textWidth)
      .toBeGreaterThan(normal.textWidth * 2);
    const enlarged = await probe();
    expect(enlarged.sceneDpr).toBe(2);
    await zoom(1);
    await expect.poll(density).toBe(2);
  });
});

test("blue ink stays blue through the entire segmented lens release", async ({
  page,
}) => {
  for (const style of ["dark", "light"]) {
    await page.goto(
      "/liquid-glass/segmented?photo=night&compare=1&selection=blue&style=" +
        style,
    );
    const bar = page.locator("[data-lg-segmented]");
    await expect(bar).toHaveAttribute("data-lg-entered", "");
    const { x, y, width, height } = await bar.boundingBox();
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + (width * 5) / 6, y + height / 2, { steps: 14 });
    await page.waitForTimeout(340);
    await page.mouse.up();
    const frames = await bar.evaluate(async (bar) => {
      const source = document.querySelector("[data-lg-canvas]");
      const bounds = source.getBoundingClientRect();
      const slot = bar
        .querySelector('[data-value="Month"]')
        .getBoundingClientRect();
      const scale = source.width / bounds.width;
      const panel = document.createElement("canvas");
      panel.width = Math.round(32 * scale);
      panel.height = Math.round(12 * scale);
      const ctx = panel.getContext("2d", { willReadFrequently: true });
      const x = Math.round(
        (slot.x + slot.width / 2 - bounds.x) * scale - panel.width / 2,
      );
      const y = Math.round(
        (slot.y + slot.height / 2 - bounds.y) * scale - panel.height / 2,
      );
      const frames = [];
      const start = performance.now();
      do {
        await new Promise((resolve) => requestAnimationFrame(resolve));
        ctx.clearRect(0, 0, panel.width, panel.height);
        ctx.drawImage(source, -x, -y);
        const pixels = ctx.getImageData(0, 0, panel.width, panel.height).data;
        let count = 0,
          red = 0,
          blue = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i + 3] < 220 || pixels[i + 2] < 160) continue;
          count++;
          red += pixels[i];
          blue += pixels[i + 2];
        }

        frames.push([
          Math.round(performance.now() - start),
          count,
          count ? Math.round(red / count) : 0,
          count ? Math.round(blue / count) : 0,
        ]);
      } while (performance.now() - start < 600);
      return frames;
    });
    expect(frames.length).toBeGreaterThan(6);
    // The landing takes about 300 ms. Test opaque glyph interiors in every
    // displayed frame, including while the last few percent of lens fade.
    for (const [ms, count, red, blue] of frames) {
      expect(count, style + " missing ink " + ms).toBeGreaterThan(0);
      expect(blue - red, style + " blue contrast " + ms).toBeGreaterThan(170);
    }
    await expect(page.getByRole("radio", { name: "Month" })).toBeChecked();
  }
});

test("Clear can match Moerat or the lifted black point in SwiftUI", async ({
  page,
}) => {
  await page.goto("/liquid-glass/materials?photo=night&tint=clear");
  const button = (name) => page.getByRole("button", { name, exact: true });
  await expect(button("Transparent")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-lg-entered]").first()).toBeVisible();
  await button("iOS system").click();
  await expect(page).toHaveURL(/clear=system/);
  await button("Code").click();
  await expect(page.locator("pre")).toContainText('clearStyle="system"');
  await button("Transparent").click();
  await expect(page.locator("pre")).not.toContainText('clearStyle="system"');
  await button("Moerat").click();
  await expect(button("iOS system")).toHaveCount(0);
});

test("search and composer keep one accessible focus ring", async ({ page }) => {
  for (const field of ["search", "composer"]) {
    await page.goto("/liquid-glass/" + field + "?bg=dark&tint=1");
    const capsule = page.locator("[data-lg-field=" + field + "]");
    const input = capsule.locator("input");
    await input.click();
    await input.fill("Glass");
    await expect(input).toBeFocused();
    await expect(input).toHaveCSS("outline-style", "none");
    const ring = capsule.locator("[data-lg-search-ring]");
    if (field === "search") await expect(ring).toHaveCSS("opacity", "1");
    else await expect(capsule).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Tab");
    await expect(input).not.toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(input).toBeFocused();
    await expect(input).toHaveCSS("outline-style", "none");
    await page.emulateMedia({ forcedColors: "active" });
    await expect(capsule).toHaveCSS("outline-style", "solid");
    if (field === "search") await expect(ring).toHaveCSS("display", "none");
    await page.emulateMedia({ forcedColors: "none" });
  }
});

test("the selection never pulses after releasing over the first segment", async ({
  page,
}) => {
  for (const selection of ["blue", "neutral"]) {
    await page.goto(
      "/liquid-glass/segmented?bg=dark&tint=1&selection=" + selection,
    );
    const bar = page.locator("[data-lg-segmented][data-lg-entered]");
    const { x, y, width, height } = await bar.boundingBox();
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + width / 6, y + height / 2, { steps: 10 });
    await page.waitForTimeout(320);
    await page.mouse.up();
    const alpha = await bar.evaluate(async (bar) => {
      const source = bar.querySelector("[data-lg-canvas]");
      const bounds = source.getBoundingClientRect();
      const slot = bar
        .querySelector('[data-value="Day"]')
        .getBoundingClientRect();
      const scale = source.width / bounds.width;
      // Choose a point on the flat fill clear of the type and refracting rim.
      const x = Math.round((slot.x + slot.width / 2 + 22 - bounds.x) * scale);
      const y = Math.round((slot.y + slot.height / 2 - bounds.y) * scale);
      const pixel = document.createElement("canvas");
      pixel.width = pixel.height = 1;
      const ctx = pixel.getContext("2d", { willReadFrequently: true });
      ctx.globalCompositeOperation = "copy";
      const values = [];
      const start = performance.now();
      do {
        await new Promise(requestAnimationFrame);
        ctx.drawImage(source, x, y, 1, 1, 0, 0, 1, 1);
        values.push(ctx.getImageData(0, 0, 1, 1).data[3]);
      } while (performance.now() - start < 620);
      return values;
    });
    expect(alpha.length).toBeGreaterThan(6);
    expect(alpha.at(-1)).toBeGreaterThan(70);
    expect(alpha.at(-1)).toBeLessThan(90);
    for (let i = 1; i < alpha.length; i++)
      expect(alpha[i], selection + " frame " + i).toBeGreaterThanOrEqual(
        alpha[i - 1] - 1,
      );
  }
});

test("Photos toolbar responds to press and backdrop and preserves the selection", async ({
  page,
}) => {
  await page.goto("/liquid-glass/segmented?layout=photos&style=light&bg=light");
  const field = page.getByRole("radiogroup", { name: "Photo period" });
  const button = (name) => page.getByRole("button", { name, exact: true });
  await expect(field).toHaveAttribute("data-lg-entered", "");
  await expect(field).toHaveAttribute("data-lg-recessed", "true");
  await expect(field).toHaveAttribute("data-lg-ios", "light");
  await expect(field).toHaveCSS("height", "48px");
  const { x, y, width, height } = await field.boundingBox();
  expect(width).toBe(260);
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  await expect
    .poll(async () => (await field.boundingBox()).width)
    .toBeGreaterThan(274);
  await page.mouse.move(x + (width * 5) / 6, y + height / 2, { steps: 10 });
  await page.mouse.up();
  await expect(page.getByRole("radio", { name: "All" })).toBeChecked();
  await expect.poll(async () => (await field.boundingBox()).width).toBe(260);
  await button("Dark").click();
  await expect(field).toHaveAttribute("data-lg-ios", "dark");
  await button("Light").click();
  await expect(field).toHaveAttribute("data-lg-ios", "light");
  await button("Code").click();
  await expect(page.locator("pre")).toContainText('track="toolbar"');
  await expect(page.locator("pre")).toContainText("adaptive");
});

test("iOS Auto reads each backdrop, preserves the selection and carries through to tabs and code", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1190, height: 880 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/liquid-glass/segmented?photo=aurora&style=auto&tint=1");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const bar = page.locator("[data-lg-segmented]");
  await expect(button("iOS Auto")).toHaveAttribute("aria-pressed", "true");
  await expect(bar).toHaveAttribute("data-lg-entered", "");
  await expect(bar).toHaveAttribute("data-lg-ios", "light");
  await expect(bar).toHaveCSS("--_lg-selection", "#000");
  await page.getByRole("radio", { name: "Day" }).click();
  await button("Night").click();
  await expect(bar).toHaveAttribute("data-lg-ios", "dark");
  await expect(bar).toHaveCSS("--_lg-selection", "#fff");
  await expect(page.getByRole("radio", { name: "Day" })).toBeChecked();
  await button("Blue").click();
  await expect(bar).toHaveCSS("--_lg-selection", "#0091ff");
  await button("Light").click();
  await expect(bar).toHaveAttribute("data-lg-ios", "light");
  await expect(bar).toHaveCSS("--_lg-selection", "#0066d3");
  await button("Code").click();
  await expect(page.locator("pre")).toContainText(
    'preset="ios-auto" tintAmount={1}',
  );
  await page.getByRole("link", { name: "Tab Bar", exact: true }).click();
  await expect(page).toHaveURL(/tab-bar\?style=auto&selection=blue$/);
  const tabs = page.locator("[data-lg-tabbar]");
  await expect(tabs).toHaveAttribute("data-lg-tone", "light");
  await expect(tabs).toHaveCSS("--_lg-selection", "#0066d3");
  await button("Dark").click();
  await expect(tabs).toHaveAttribute("data-lg-tone", "dark");
  await expect(tabs).toHaveCSS("--_lg-selection", "#0091ff");
  await button("iOS light").click();
  await expect(tabs).toHaveAttribute("data-lg-tone", "light");
  await button("iOS dark").click();
  await expect(page).not.toHaveURL(/style=/);
  await button("iOS Auto").click();
  await page.reload();
  await expect(button("iOS Auto")).toHaveAttribute("aria-pressed", "true");
});

test("Auto switches on the playing frames of one video without remounting the picker", async ({
  page,
}) => {
  await page.goto("/liquid-glass/segmented?style=auto&compare=1");
  const video = page.locator(".stage video").first();
  const bar = page.locator("[data-lg-segmented]");
  await expect(bar).toHaveAttribute("data-lg-entered", "");
  await expect
    .poll(() => video.evaluate((v) => v.currentTime))
    .toBeGreaterThan(0.1);
  await expect(bar).toHaveAttribute("data-lg-ios", "dark");
  // Feed a real MediaStream through the registered video. This keeps the
  // DOM, poster, source URL, OS appearance and surrounding page unchanged.
  await video.evaluate(async (v) => {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 240;
    const context = canvas.getContext("2d");
    const stream = canvas.captureStream(24);
    let tone = "white";
    function draw() {
      context.fillStyle = tone;
      context.fillRect(0, 0, 320, 240);
      context.fillStyle = "#999";
      context.fillRect(Math.floor(performance.now() / 10) % 320, 0, 4, 240);
    }
    draw();
    const clock = setInterval(draw, 40);
    v.srcObject = stream;
    window.testVideo = {
      dark() {
        tone = "black";
      },
      stop() {
        clearInterval(clock);
        stream.getTracks()[0].stop();
      },
    };
    await v.play();
  });
  try {
    const first = await bar.elementHandle();
    await expect(bar).toHaveAttribute("data-lg-ios", "light");
    await page.getByRole("radio", { name: "Month" }).click();
    await page.evaluate(() => window.testVideo.dark());
    await expect(bar).toHaveAttribute("data-lg-ios", "dark");
    await expect(page.getByRole("radio", { name: "Month" })).toBeChecked();
    expect(await first.evaluate((node) => node.isConnected)).toBe(true);
    expect(await video.evaluate((v) => v.paused)).toBe(false);
  } finally {
    await page.evaluate(() => window.testVideo.stop());
  }
});

test("round feed button follows the slider without remounting the video", async ({ page }) => {
  await page.goto("/liquid-glass/button?feed=grid&tint=0.8");
  const icon = page.getByRole("button", { name: "Add", exact: true });
  const slider = page.getByRole("slider", { name: "Glass tint" });
  await expect(icon).toHaveAttribute("data-lg-icon-button", "live");
  await expect(icon).toHaveCSS("backdrop-filter", /opacity\(0.9\)/);
  await expect(slider).toHaveAttribute("aria-valuenow", "80");
  const grid = page.locator(".clip-grid");
  if (await grid.count()) {
    const playing = () => grid.evaluate((el) =>
      [...el.querySelectorAll("video")].some(v => v.currentTime > 0 && !v.paused));
    await expect.poll(playing).toBe(true);
    const first = await grid.locator("video").first().elementHandle();
    const before = await icon.boundingBox();
    await grid.evaluate(el => { el.scrollTop = el.scrollHeight; });
    await expect.poll(() => grid.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    expect(await icon.boundingBox()).toEqual(before);
    await slider.press("Home");
    expect(await first.evaluate(v => v.isConnected)).toBe(true);
    await expect.poll(playing).toBe(true);
  } else {
    await slider.press("Home");
  }
  await expect(icon).toHaveCSS("backdrop-filter", /opacity\(0.24\)/);
  await expect(icon).toHaveCSS("color", "rgb(255, 255, 255)");
  await slider.press("End");
  await expect(icon).toHaveCSS("backdrop-filter", /opacity\(1\)/);
  await page.getByRole("button", { name: "Default", exact: true }).click();
  await expect(icon).toHaveCSS("backdrop-filter", /opacity\(0.7\)/);
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.locator("pre")).toContainText("GlassIconButton");
  await expect(page.locator("pre")).toContainText("tintAmount={0.5}");
  await page.getByRole("button", { name: "Preview", exact: true }).click();
  for (const name of ["iOS light", "iOS Auto", "Moerat"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(icon).toHaveAttribute("data-lg-icon-button", "");
    await expect(icon).toHaveCSS("backdrop-filter", "none");
  }
});
