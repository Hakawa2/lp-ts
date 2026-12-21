import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });
test("endereço oferece três destinos por teclado sem scripts", async ({ page }) => {
  await page.goto("/#orcamento");
  const directions = page.locator(".directions");
  const summary = directions.locator("summary");
  await expect(summary).toContainText("Couto de Barros, 300");
  await expect(directions.locator("a").first()).toBeHidden();
  await summary.press("Enter");
  for (const [name, host, key] of [
    ["Google Maps", "www.google.com", "destination"],
    ["Waze", "www.waze.com", "q"],
    ["Uber", "m.uber.com", "dropoff[formatted_address]"],
  ]) {
    const link = directions.getByRole("link", { name });
    await expect(link).toBeVisible();
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin).toBe("https://" + host);
    expect(url.searchParams.get(key)).toBe("Av. Dr. Antônio Carlos Couto de Barros, 300, Sousas, Campinas - SP, Brasil");
  }
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  await summary.press("Space");
  await expect(directions.locator("a").first()).toBeHidden();
});
