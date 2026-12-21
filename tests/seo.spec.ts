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

test("ícone e cartão social estão disponíveis no HTML inicial", async ({ page, request }) => {
  await page.goto("/");
  const icon = await page.locator('link[rel="icon"]').getAttribute("href");
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Campinas e Sousas/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image!);
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
  for (const [path, mime, width, height] of [
    [icon!, "image/png", 192, 192],
    [new URL(image!).pathname, "image/jpeg", 1200, 630],
  ] as const) {
    const response = await request.get(path);
    expect(response.headers()["content-type"]).toContain(mime);
    const size = await page.evaluate(async src => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    }, path);
    expect(size).toEqual([width, height]);
  }
});
