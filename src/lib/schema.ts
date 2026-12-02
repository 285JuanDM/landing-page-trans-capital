/**
 * Datos estructurados (schema.org) de la empresa. Solo datos reales de empresa.yaml:
 * sin horario, coordenadas, redes sociales ni reseñas (no existen o están pendientes).
 */
import type { Empresa } from "@/lib/empresa";

export function localBusinessSchema(empresa: Empresa, siteUrl: string | undefined) {
  const url = siteUrl ? new URL("/", siteUrl).href : undefined;
  const abs = (path: string) => (siteUrl ? new URL(path, siteUrl).href : undefined);

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": url ? `${url}#empresa` : undefined,
    name: empresa.nombre,
    legalName: empresa.razonSocial,
    taxID: empresa.nit,
    slogan: empresa.eslogan,
    description:
      "Transporte terrestre automotor especial para empresas, colegios y familias en Bogotá y Sabana Norte.",
    foundingDate: String(empresa.fundacion),
    url,
    logo: abs("/logo.png"),
    image: abs("/og-image.png"),
    telephone: empresa.telefono.e164,
    email: empresa.correo,
    address: {
      "@type": "PostalAddress",
      streetAddress: empresa.direccion.lugar,
      addressLocality: empresa.direccion.municipio,
      addressRegion: empresa.direccion.departamento,
      addressCountry: "CO",
    },
    areaServed: ["Bogotá", ...empresa.cobertura.municipios].map((name) => ({
      "@type": "City",
      name,
    })),
  };
}
