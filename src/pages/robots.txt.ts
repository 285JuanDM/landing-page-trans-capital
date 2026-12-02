/**
 * robots.txt generado en el build. Sin dominio definitivo (SITE_URL) bloquea todo,
 * para que una versión de prueba nunca se indexe.
 */
import type { APIRoute } from "astro";
import { SITE_URL } from "astro:env/server";

export const GET: APIRoute = () => {
  const body = SITE_URL
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", SITE_URL).href}\n`
    : "# Dominio definitivo pendiente (SITE_URL): sitio no indexable.\nUser-agent: *\nDisallow: /\n";

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
