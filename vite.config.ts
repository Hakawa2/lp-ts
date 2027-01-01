import { institutional, inputs } from "./institutional";
import { currentYear } from "./src/year";
import { defineConfig, loadEnv } from "vite";
import { contact } from "./src/contact";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "STUDIO_");
  return {
    base: "./",
    build: { rollupOptions: { input: inputs } },
    plugins: [
      institutional(),
      {
        name: "studio-contact",
        transformIndexHtml(html) {
          const c = contact(env.STUDIO_WHATSAPP, env.STUDIO_EMAIL);
          return html
            .replaceAll("__YEAR__", currentYear())
            .replaceAll("__START__", env.STUDIO_WHATSAPP ? c.url : "#orcamento")
            .replaceAll("__CONTACT__", c.url.replaceAll("&", "&amp;"))
            .replaceAll("__LABEL__", c.label)
            .replaceAll("__CHANNEL__", c.channel);
        },
      },
    ],
  };
});
