import { expect, test } from "@playwright/test";

test("tema segue o sistema até a escolha manual e lembra a preferência", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const toggle = page.locator(".theme-toggle");
  await expect(toggle).toHaveAccessibleName("Ativar modo claro");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(toggle).toHaveAccessibleName("Ativar modo escuro");
  await toggle.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(toggle).toHaveAccessibleName("Ativar modo claro");
  await expect(page.locator(".intro .sts-quote")).toBeInViewport({ ratio: 1 });
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("tema funciona com armazenamento bloqueado", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", {
    get() { throw new Error("Bloqueado"); },
  }));
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Ativar modo escuro" }).click();
  await expect(page.locator(".theme-toggle .sun")).toBeVisible();
  await expect(page.locator(".poster")).toHaveCSS("opacity", "1");
});
