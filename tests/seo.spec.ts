import { expect, test } from "@playwright/test";

const site = "https://studiothaysilva.com.br/";
test.use({ javaScriptEnabled: false });
test("produção permite rastrear a página e os serviços sem JavaScript", async ({ page, request }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  expect(response?.headers()["x-robots-tag"] ?? "").not.toMatch(/noindex/i);
  await expect(page.locator('meta[name="robots"][content*="noindex" i]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site);
  await expect(page).toHaveTitle(/Marmoraria.*Campinas.*Sousas/);
  await expect(page.locator(".services")).toContainText("construção civil");
  await expect(page.locator(".services")).toContainText("Sousas");
  const org = JSON.parse(await page.locator('script[type="application/ld+json"]').innerHTML());
  expect(org).toMatchObject({ "@type": "Organization", name: "Studio Thay Silva", url: site });
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(new URL(image!).origin + "/").toBe(site);
  expect((await request.get(new URL(image!).pathname)).headers()["content-type"]).toContain("image/");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: " + site + "sitemap.xml");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("<loc>" + site + "</loc>");
});
