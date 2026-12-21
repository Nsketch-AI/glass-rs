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
