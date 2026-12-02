// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

// Dominio definitivo (pendiente: [DOMINIO]). Se define en `.env` o en CI con SITE_URL.
// Sin él, el build usa localhost y el sitio sale con `noindex` y robots.txt bloqueando todo,
// para que nunca se publique con una URL canónica incorrecta.
try {
  process.loadEnvFile(); // lee .env si existe (Node ≥ 20.12); en CI las variables ya vienen del entorno
} catch {
  // sin archivo .env
}
const site = process.env.SITE_URL || "http://localhost:4321";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  output: "static",
  // URLs sin barra final (/politica-de-privacidad): Cloudflare Pages sirve
  // politica-de-privacidad.html en esa ruta sin redirección extra.
  trailingSlash: "never",
  build: {
    format: "file",
    // Todo el CSS va en archivos externos: permite una CSP sin 'unsafe-inline'.
    inlineStylesheets: "never",
  },
  env: {
    schema: {
      SITE_URL: envField.string({ context: "server", access: "public", optional: true, url: true }),
      PUBLIC_CF_ANALYTICS_TOKEN: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
    },
  },
  integrations: [
    icon({
      // Solo empaquetamos el set Lucide.
      include: { lucide: ["*"] },
    }),
    sitemap({
      filter: (page) => !page.endsWith("/404"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // No incrustar assets como data: URI. El isotipo se repite en ~40 placeholders:
    // como archivo se descarga una vez y queda en caché. También mantiene los scripts
    // como archivos externos (CSP sin 'unsafe-inline').
    build: { assetsInlineLimit: 0 },
  },
});
