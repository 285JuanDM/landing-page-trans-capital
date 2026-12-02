/**
 * Accesos tipados a las colecciones, ya ordenados por `orden`.
 * Los componentes leen el contenido desde aquí, nunca lo escriben a mano.
 */
import { getCollection, type CollectionEntry } from "astro:content";

const byOrden = <T extends { data: { orden: number } }>(a: T, b: T) => a.data.orden - b.data.orden;

export async function getServicios() {
  return (await getCollection("servicios")).sort(byOrden);
}

export async function getFlota() {
  return (await getCollection("flota")).sort(byOrden);
}

export async function getFaq() {
  return (await getCollection("faq")).sort(byOrden);
}

export async function getClientes() {
  return (await getCollection("clientes")).sort(byOrden);
}

type Seguridad = CollectionEntry<"seguridad">["data"];
type SeguridadDe<T extends Seguridad["tipo"]> = Extract<Seguridad, { tipo: T }>;

/** Agrupa los elementos de seguridad por tipo para el bento de la sección. */
export async function getSeguridad() {
  const items = (await getCollection("seguridad")).sort(byOrden).map((entry) => entry.data);
  const one = <T extends Seguridad["tipo"]>(tipo: T) => {
    const item = items.find((i): i is SeguridadDe<T> => i.tipo === tipo);
    if (!item) throw new Error(`Falta un elemento de tipo "${tipo}" en src/content/seguridad.yaml`);
    return item;
  };
  const many = <T extends Seguridad["tipo"]>(tipo: T) =>
    items.filter((i): i is SeguridadDe<T> => i.tipo === tipo);

  return {
    habilitacion: one("habilitacion"),
    conductores: one("conductores"),
    tarjetas: many("tarjeta"),
    certificaciones: many("certificacion"),
  };
}

/** Las 4 vistas de cada unidad de la flota, en el orden de la galería. */
export const vistasFlota = [
  { key: "frente", label: "Frente" },
  { key: "lado", label: "Lado" },
  { key: "atras", label: "Atrás" },
  { key: "interior", label: "Interior · pasillo" },
] as const;
