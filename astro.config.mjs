// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  output: "static",
  // URLs sin barra final (/politica-de-privacidad): Cloudflare Pages sirve
  // politica-de-privacidad.html en esa ruta sin redirección extra.
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    icon({
      // Solo empaquetamos el set Lucide.
      include: { lucide: ["*"] },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // No incrustar assets como data: URI. El isotipo se repite en ~40 placeholders:
    // como archivo se descarga una vez y queda en caché.
    build: { assetsInlineLimit: 0 },
  },
});
