import { readFileSync } from "node:fs";
import { relative } from "node:path";
import type { Plugin } from "vite";

const pages = [
  ["integridade", "Integridade"],
  ["codigo-de-etica", "Código de Ética"],
  ["direitos-humanos", "Direitos Humanos"],
  ["privacidade", "Privacidade"],
  ["fornecedores", "Fornecedores"],
  ["canal-de-denuncias", "Canal de denúncias"],
  ["ouvidoria", "Ouvidoria"],
] as const;

export const inputs = ["index.html", ...pages.map(([slug]) => slug + "/index.html")];

export function institutional(): Plugin {
  return {
    name: "studio-institutional",
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const path = relative(process.cwd(), ctx.filename).replaceAll("\\", "/");
        const page = pages.find(([slug]) => path === slug + "/index.html");
        const base = page ? "../" : "./";
        if (page) {
          const [slug, title] = page;
          const layout = readFileSync("src/institutional.html", "utf8");
          html = layout.replace("__ARTICLE__", html)
            .replaceAll("__TITLE__", title)
            .replaceAll("__SLUG__", slug)
            .replaceAll("__EMAIL__", "1910thay@gmail.com");
        }
        const links = pages.map(([slug, title]) =>
          `<a href="${base}${slug}/"${slug === page?.[0] ? ' aria-current="page"' : ''}>${title}</a>`
        ).join("\n");
        return html.replace("<!-- useful-links -->",
          `<nav class="useful" aria-label="Links úteis"><strong>Links úteis</strong><div>${links}</div></nav>`);
      },
    },
  };
}
