import { expect, test } from "@playwright/test";
test("orçamento visível e acionável", async ({ page, hasTouch, javaScriptEnabled }) => {
  await page.goto("/");
  if (javaScriptEnabled === false)
    await expect(page.locator(".poster")).toHaveCSS("opacity", "1");
  const cta = page.locator(".intro a");
  await expect(cta).toBeInViewport({ ratio: 1 });
  expect((await cta.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  expect(
    await page.evaluate(() => document.body.scrollWidth <= innerWidth),
  ).toBe(true);
  await cta.focus();
  await expect(cta).toBeFocused();
  const href = await cta.getAttribute("href");
  if (href === "#orcamento") {
    if (hasTouch) await cta.tap();
    else await cta.press("Enter");
    await expect(page.locator("footer a").first()).toHaveAttribute(
      "href",
      /^mailto:/,
    );
    await expect(page.locator("footer")).toBeInViewport();
  } else {
    await page.route("https://wa.me/**", (route) =>
      route.fulfill({ body: "ok" }),
    );
    await cta.click();
    await expect(page).toHaveURL(/^https:\/\/wa.me\//);
    await page.goBack();
    await page.locator("footer").scrollIntoViewIfNeeded();
  }
  const top = page.locator(".top-contact");
  await top.focus();
  await expect(top).toBeInViewport({ ratio: 1 });
  await top.click({ trial: true });
});

test("rodapé preserva o crédito e atualiza o ano ao abrir", async ({
  page, javaScriptEnabled,
}) => {
  if (javaScriptEnabled !== false)
    await page.clock.setFixedTime(new Date("2032-01-01T01:00:00Z"));
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText(/© \d{4} Studio Thay Silva/);
  if (javaScriptEnabled !== false)
    await expect(footer.locator("#copyright-year")).toHaveText("2031");
  await expect(footer.getByRole("link", { name: "Feito por Hakawã" }))
    .toHaveAttribute("href", "https://www.linkedin.com/in/hakawa-alves/");
  await expect(footer.getByRole("link", { name: "Solicitar orçamento" })).toBeVisible();
});
