import { test, expect } from "@playwright/test";
test("drag, touch, keyboard and material controls", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByText("Rust / WASM", { exact: true })).toBeVisible();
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
  await expect(page.getByRole("radiogroup")).toHaveAttribute(
    "data-material",
    "clear",
  );
  await expect
    .poll(() => page.locator(".ng-lens canvas").evaluate((c) => c.width))
    .toBeGreaterThan(0);
  expect(errors).toEqual([]);
  if (process.env.PREVIEW) await page.screenshot({ path: process.env.PREVIEW });
});
test("reduced motion and WASM fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    window.WebAssembly = undefined;
  });
  await page.goto("/");
  await expect(page.getByText("CSS fallback", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Night" }).tap();
  await expect(page.getByRole("radio", { name: "Night" })).toBeChecked();
  await expect
    .poll(() =>
      page
        .locator(".ng-lens")
        .evaluate((el) => Math.round(el.getBoundingClientRect().width)),
    )
    .toBe(84);
});

test("offline playground renders the built WASM control", async ({ page }) => {
  const { pathToFileURL } = await import("node:url");
  await page.goto(pathToFileURL("example/dist/glass.html").href);
  await expect(page.getByText("Rust / WASM", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Night" }).tap();
  await expect(page.getByRole("radio", { name: "Night" })).toBeChecked();
});
