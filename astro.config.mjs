// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://meralto.com.br",
  // Cada página vira um arquivo .html, servido sem barra final e sem
  // redirecionamento: /sobre, e não /sobre/.
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), sitemap()],
  // O destaque de código usa estilos embutidos, que a CSP bloqueia.
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
  security: {
    // Gera a política em uma meta tag por página, com o hash de cada script e
    // estilo embutido. O Astro completa script-src e style-src.
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self'",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
});
