import { expect, test } from "@playwright/test";
test("movimento reduzido e salto com teclado", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".steps")).toBeHidden();
  await page.locator(".skip").press("Enter");
  await expect(page.locator("#servicos")).toBeFocused();
});
test("salto com carga tardia", async ({ page }) => {
  await page.route("**/scene-*.js", async (r) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await r.continue();
  });
  await page.goto("/");
  await page.evaluate(() => scrollTo(0, 250));
  await page.waitForTimeout(90);
  await page.locator(".skip").press("Enter");
  await page.waitForTimeout(700);
  await expect(page.locator("#servicos")).toBeFocused();
  await expect(page.locator("#servicos")).toBeInViewport();
});
for (const mode of ["rede", "contexto", "sem WebGL"]) {
  test(mode, async ({ page }) => {
    if (mode === "rede") await page.route("**/scene-*.js", (r) => r.abort());
    if (mode === "sem WebGL")
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    await page.goto("/");
    await page.evaluate(() => scrollTo(0, 1300));
    if (mode === "contexto")
      await page
        .locator("canvas")
        .evaluate((c) =>
          (c as HTMLCanvasElement)
            .getContext("webgl2")!
            .getExtension("WEBGL_lose_context")!
            .loseContext(),
        );
    await expect(page.locator(".steps")).toBeHidden();
    await expect(page.locator(".poster")).toHaveCSS("opacity", "1");
    await expect(page.locator(".intro a")).toBeInViewport();
  });
}
test("acesso direto aos serviços preserva a leitura", async ({ page }) => {
  await page.goto("/#servicos");
  await expect(page.locator("#servicos")).toBeInViewport();
  await expect(page.locator("canvas")).toHaveCount(0);
});
