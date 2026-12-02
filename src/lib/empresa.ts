import { getEntry } from "astro:content";

/** Devuelve los datos de la empresa y enlaces derivados (WhatsApp, teléfono, correo). */
export async function getEmpresa() {
  const entry = await getEntry("empresa", "trans-capital");
  if (!entry) throw new Error("Falta la entrada `trans-capital` en src/content/empresa.json");

  const data = entry.data;
  return {
    ...data,
    links: {
      whatsapp: `https://wa.me/${data.whatsapp.numero}?text=${encodeURIComponent(data.whatsapp.mensaje)}`,
      tel: `tel:${data.telefono.e164}`,
      mailto: `mailto:${data.correo}`,
    },
  };
}

export type Empresa = Awaited<ReturnType<typeof getEmpresa>>;
