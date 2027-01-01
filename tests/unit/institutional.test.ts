import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { inputs } from "../../institutional";

it("inclui todas as páginas institucionais no sitemap", () => {
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  for (const path of inputs) {
    const route = path.replace(/index\.html$/, "");
    expect(sitemap).toContain(`<loc>https://studiothaysilva.com.br/${route}</loc>`);
  }
});

it("direciona relatos para a ouvidoria e separa os pedidos de privacidade", () => {
  for (const slug of ["ouvidoria", "canal-de-denuncias", "privacidade"]) {
    const subject = slug === "privacidade" ? "Privacidade%20e%20LGPD" : "OMBUDSMAN";
    expect(readFileSync(slug + "/index.html", "utf8")).toContain(
      `href="mailto:__EMAIL__?subject=${subject}"`,
    );
  }
});
