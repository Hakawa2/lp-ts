import { expect, test } from "@playwright/test";
test("seis etapas, retorno e repouso", async ({ page }, info) => {
  test.setTimeout(60000);
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  const stops = [0, 0.1, 0.215, 0.25, 0.35, 0.6, 0.9, 1];
  for (const [direction, values] of [
    ["ida", stops],
    ["volta", [...stops].reverse()],
  ] as const) {
    for (const p of values) {
      await page.evaluate(
        (t) =>
          scrollTo(
            0,
            t *
              (document.querySelector(".story")!.clientHeight -
                document.querySelector(".hero")!.clientHeight),
          ),
        p,
      );
      if (p === 0) {
        await expect(page.locator(".signature")).toHaveCSS("opacity", "1");
        await expect(page.locator(".poster")).toHaveCSS("opacity", "0");
        await expect(page.locator(".steps button").first()).toHaveAttribute("aria-current", "true");
      }
      if (p === 0.6 || p === 1)
        await expect(page.locator("canvas")).toHaveCSS("opacity", "1");
      await page.waitForTimeout(120);
      await page.screenshot({ path: info.outputPath(direction + p + ".png") });
    }
  }
  await page.locator(".steps button").last().click();
  await expect(page.locator("canvas")).toHaveCSS("opacity", "1");
});
