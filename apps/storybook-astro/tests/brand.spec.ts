import { expect, test, type Page } from "@playwright/test";
import { openStory } from "./story";

/** The path data one drawing emits; the budget is about 40KB an instance. */
const pathBytes = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("#storybook-root path")].reduce(
      (total, path) => total + (path.getAttribute("d")?.length ?? 0),
      0,
    ),
  );

for (const [id, hairline] of [
  ["core-hem--default", true],
  ["core-microtext--default", false],
  ["core-rosette--default", true],
  ["core-rosette--small", true],
  ["core-watermark--default", false],
] as const) {
  test(`${id}: hidden from screen readers`, async ({ page }) => {
    await openStory(page, id);
    const ornament = page.locator("#storybook-root > *").first();
    await expect(ornament).toHaveAttribute("aria-hidden", "true");
    expect(await pathBytes(page)).toBeLessThan(41_000);
    if (!hairline) return;
    await expect(ornament.locator("path").first()).toHaveCSS(
      "vector-effect",
      "non-scaling-stroke",
    );
    await expect(ornament).toHaveCSS("stroke-width", "0.6px");
  });
}

// A stretched drawing would lengthen the waves and cut off the crests
for (const [id, height] of [
  ["core-hem--default", 12],
  ["core-hem--bill", 10],
  ["core-hem--notice", 8],
] as const) {
  test(`${id}: keeps its size on a wide screen`, async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 400 });
    await openStory(page, id);
    const hem = page.locator("#storybook-root > svg");
    await expect(hem).not.toHaveAttribute("viewBox", /./);
    const tile = hem.locator("pattern");
    await expect(tile).toHaveAttribute("width", "36");
    await expect(tile).toHaveAttribute("height", String(height));
    const strands = await tile.locator("path").evaluate((path) => {
      const box = (path as SVGPathElement).getBBox();
      return [box.y, box.y + box.height];
    });
    expect(strands[0]).toBeGreaterThanOrEqual(0.5);
    expect(strands[1]).toBeLessThanOrEqual(height - 0.5);
  });
}

test("microtext: cannot be selected", async ({ page }) => {
  await openStory(page, "core-microtext--default");
  await expect(page.locator("#storybook-root > *").first()).toHaveCSS(
    "user-select",
    "none",
  );
});

test("mark: decorative without a title", async ({ page }) => {
  await openStory(page, "core-mark--default");
  await expect(page.locator("#storybook-root svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(page.getByRole("img")).toHaveCount(0);
});

test("mark: a title makes it an image with that name", async ({ page }) => {
  await openStory(page, "core-mark--titled");
  const mark = page.getByRole("img", { name: "FTDS", exact: true });
  await expect(mark).toBeVisible();
  // Said outright: some browsers infer a role for any labelled <svg>
  await expect(mark).toHaveAttribute("role", "img");
  await expect(mark).not.toHaveAttribute("aria-hidden", "true");
});

test("mark: solid below 96px, engraved from 96px", async ({ page }) => {
  await openStory(page, "core-mark--size-48");
  await expect(page.locator("#storybook-root svg")).toHaveAttribute(
    "viewBox",
    "0 0 100 100",
  );
  await openStory(page, "core-mark--size-96");
  await expect(page.locator("#storybook-root svg")).toHaveAttribute(
    "viewBox",
    "-500 -500 1000 1000",
  );
  expect(await pathBytes(page)).toBeLessThan(41_000);
});

for (const [motion, animated] of [
  ["no-preference", true],
  ["reduce", false],
] as const) {
  test(`success seal: motion ${motion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: motion });
    await openStory(page, "core-success-seal--default");
    const seal = page.locator("[data-ftds-success-seal]");
    await expect(seal).toHaveAttribute("aria-hidden", "true");
    const name = await seal.evaluate(
      (element) => getComputedStyle(element).animationName,
    );
    expect(name !== "none").toBe(animated);
  });
}
