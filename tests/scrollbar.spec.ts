import { expect, test } from "@playwright/test";

test("barra acompanha o tema e preserva os padrões de toque e alto contraste", async ({ page, hasTouch }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveCSS("scrollbar-width", hasTouch ? "auto" : "thin");
  await expect(root).toHaveCSS("scrollbar-color", hasTouch ? "auto" : "rgb(137, 80, 52) rgb(242, 241, 238)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveCSS("scrollbar-color", hasTouch ? "auto" : "rgb(239, 182, 136) rgb(29, 24, 21)");
  await page.emulateMedia({ forcedColors: "active" });
  await expect(root).toHaveCSS("scrollbar-width", "auto");
  await expect(root).toHaveCSS("scrollbar-color", "auto");
});
