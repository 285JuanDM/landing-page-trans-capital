import { getEntry } from "astro:content";

/** Devuelve los datos de la empresa y enlaces derivados (WhatsApp, teléfono, correo). */
export async function getEmpresa() {
  const entry = await getEntry("empresa", "trans-capital");
  if (!entry) throw new Error("Falta la entrada `trans-capital` en src/content/empresa.json");

  const data = entry.data;
  const { lugar, municipio, departamento } = data.direccion;
  const query = `${lugar}, ${municipio}, ${departamento}`;

  return {
    ...data,
    links: {
      whatsapp: `https://wa.me/${data.whatsapp.numero}?text=${encodeURIComponent(data.whatsapp.mensaje)}`,
      tel: `tel:${data.telefono.e164}`,
      mailto: `mailto:${data.correo}`,
      /** Mapa embebido de Google Maps (sin API key). */
      mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`,
      mapsDirections: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
      waze: `https://waze.com/ul?q=${encodeURIComponent(`${lugar} ${municipio}`)}`,
    },
  };
}

export type Empresa = Awaited<ReturnType<typeof getEmpresa>>;
