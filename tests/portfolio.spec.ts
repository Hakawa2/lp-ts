import { expect, test } from "@playwright/test";

test("galeria com teclado, toque e retorno do foco", async ({ page, hasTouch }) => {
  await page.goto("/#obras");
  const first = page.locator(".prints a").first();
  if (hasTouch) await first.tap();
  else await first.press("Enter");
  const viewer = page.getByRole("dialog");
  await expect(viewer).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toContainText("Alvenaria");
  await viewer.getByLabel("Próxima foto").click();
  await expect(viewer).toContainText("Recepção");
  if (hasTouch) {
    const slide = viewer.locator(".slide");
    await slide.dispatchEvent("touchstart", { touches: [{identifier: 1, clientX: 260, clientY: 200}] });
    await slide.dispatchEvent("touchend", { changedTouches: [{identifier: 1, clientX: 50, clientY: 201}] });
    await expect(viewer).toContainText("Salão");
  }
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
});

test("links e imagens funcionam sem scripts", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/#obras");
  for (const image of await page.locator(".prints img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await page.locator(".prints a").last().click();
  await expect(page).toHaveURL(/alvenaria.webp$/);
  await page.close();
});

test("a falha de uma foto não impede avançar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/obras/recepcao.webp", route => route.abort());
  await page.goto("/#obras");
  await page.locator(".prints a").first().click();
  await expect(page.locator(".slide img")).toHaveAttribute("alt", /Balcão/);
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => page.locator(".slide img").evaluate(el =>
    (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("button", { name: /Fechar/ }).click();
  await expect(page.locator("dialog")).toBeHidden();
});

test("refeitório industrial reúne três ambientes na mesma obra", async ({ page }) => {
  await page.goto("/#refeitorio");
  const group = page.getByRole("group", { name: "Refeitório industrial" });
  await expect(group.getByRole("link")).toHaveCount(3);
  await group.getByRole("link", { name: /Distribuição/ }).click();
  for (const label of ["Distribuição", "Cozinha", "Salão de refeições"]) {
    await expect(page.locator(".controls span")).toContainText(label);
    await expect.poll(() => page.locator(".slide img").evaluate(el =>
      (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await page.keyboard.press("ArrowRight");
  }
});

test("marmoraria mostra o nicho inteiro e permite ampliar a foto", async ({ page, hasTouch }) => {
  await page.goto("/#marmoraria");
  const link = page.getByRole("group", { name: "Marmoraria" }).getByRole("link");
  const photo = link.locator("img");
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(960);
  const box = (await photo.boundingBox())!;
  expect(box.width / box.height).toBeCloseTo(0.75, 2);
  if (hasTouch) await link.tap();
  else await link.press("Enter");
  await expect(page.locator(".slide img")).toHaveAttribute("src", /banheiro-nicho.webp$/);
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});
