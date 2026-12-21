import { expect, test } from "@playwright/test";

for (const hasTouch of [false, true]) {
  test.describe(hasTouch ? "Touch tab bar" : "Desktop tab bar", () => {
    test.use({
      hasTouch,
      viewport: { width: hasTouch ? 390 : 1024, height: 768 },
    });

    test("Profile stays blue and moves with one canvas through a fold and back", async ({
      page,
    }) => {
      await page.goto("/liquid-glass/tab-bar?selection=blue");
      const button = (name) => page.getByRole("button", { name, exact: true });
      await button("Dark").click();
      await button("3").click();
      const bar = page.locator("[data-lg-tabbar]");
      const profile = bar.locator('[data-value="profile"]');
      await profile.click();
      await expect(profile).toHaveAttribute("aria-selected", "true");
      await expect(bar).toHaveAttribute("data-lg-labels", "");
      const width = await bar.evaluate((el) => el.offsetWidth);
      await bar.evaluate((el) => {
        const canvas = el.querySelector("canvas");
        const frames = [];
        window.tabFrames = frames;
        requestAnimationFrame(function sample() {
          const icon = el.querySelector("[data-selected] [data-lg-tab-icon]");
          frames.push({
            width: el.offsetWidth,
            canvas: canvas.width,
            x: Math.round(icon.getBoundingClientRect().x),
            color: el.hasAttribute("data-lg-labels")
              ? null
              : getComputedStyle(icon).color,
          });
          if (window.tabFrames) requestAnimationFrame(sample);
        });
      });

      await button("Minimize").click();
      await expect(bar).toHaveAttribute("data-minimized", "true");
      await expect(bar).toHaveCSS("width", "58px");
      await expect(profile).toHaveAttribute("aria-selected", "true");
      if (hasTouch) await profile.tap();
      else await button("Expand").click();
      await expect(bar).toHaveAttribute("data-lg-labels", "");
      await expect(profile).toHaveAttribute("aria-selected", "true");
      const frames = await page.evaluate(() => {
        const result = window.tabFrames;
        delete window.tabFrames;
        return result;
      });
      expect(new Set(frames.map((f) => f.width))).toEqual(new Set([width, 58]));
      expect(new Set(frames.map((f) => f.canvas)).size).toBe(1);
      expect(new Set(frames.map((f) => f.color))).toEqual(
        new Set([null, "rgb(0, 145, 255)"]),
      );
      // The outermost icon moves 80px. Both directions must show intermediate positions.
      const compact = frames.findIndex((f) => f.width === 58);
      for (const phase of [frames.slice(0, compact), frames.slice(compact)]) {
        expect(new Set(phase.map((f) => f.x)).size).toBeGreaterThan(2);
      }
    });
  });
}

test("interrupting a fold keeps the selected tab and keyboard navigation", async ({
  page,
}) => {
  await page.goto("/liquid-glass/tab-bar?selection=blue");
  const bar = page.locator("[data-lg-tabbar]");
  const profile = bar.locator('[data-value="profile"]');
  await page.getByRole("button", { name: "3", exact: true }).click();
  await profile.click();
  await expect(bar).toHaveAttribute("data-lg-labels", "");
  await page.getByRole("button", { name: "Minimize", exact: true }).click();
  await expect(bar).toHaveAttribute("data-lg-native-labels", "true");
  await page.getByRole("button", { name: "Expand", exact: true }).click();
  await expect(bar).toHaveAttribute("data-lg-labels", "");
  await expect(profile).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Minimize", exact: true }).click();
  await expect(bar).toHaveAttribute("data-minimized", "true");
  await profile.press("Enter");
  await expect(bar).toHaveAttribute("data-lg-labels", "");
  await expect(profile).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(bar.locator('[data-value="search"]')).toHaveAttribute(
    "aria-selected",
    "true",
  );
});
