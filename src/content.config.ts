/**
 * Colecciones de contenido editable. Los datos viven en src/content/*.yaml.
 * Si un dato no cumple el esquema, `pnpm build` falla con un mensaje claro.
 */
import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import lucide from "@iconify-json/lucide/icons.json" with { type: "json" };

const orden = z.number().int().positive();

/** Nombre de un ícono existente en Lucide (https://lucide.dev/icons). */
const lucideIcon = z
  .string()
  .refine((name) => name in lucide.icons || name in (lucide.aliases ?? {}), {
    error: (issue) => `"${String(issue.input)}" no es un ícono de Lucide (ver lucide.dev/icons)`,
  });

/** Datos de la empresa. Una sola entrada: `trans-capital`. */
const empresa = defineCollection({
  loader: file("src/content/empresa.yaml"),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      razonSocial: z.string(),
      nit: z.string(),
      fundacion: z.number().int(),
      eslogan: z.string(),
      telefono: z.object({
        visible: z.string(),
        e164: z.string().regex(/^\+\d{8,15}$/),
      }),
      whatsapp: z.object({
        numero: z.string().regex(/^\d{8,15}$/, "Solo dígitos, con indicativo de país"),
        mensaje: z.string(),
      }),
      correo: z.email(),
      direccion: z.object({
        lugar: z.string(),
        municipio: z.string(),
        departamento: z.string(),
      }),
      cobertura: z.object({
        resumen: z.string(),
        municipios: z.array(z.string()).min(1),
      }),
      habilitacion: z.object({
        resolucion: z.string(),
        fecha: z.string(),
        entidad: z.string(),
      }),
      nosotros: z.object({
        parrafo: z.string(),
        mision: z.string(),
        vision: z.string(),
        fotos: z.array(z.object({ etiqueta: z.string(), imagen: image().optional() })).min(1),
      }),
    }),
});

const servicios = defineCollection({
  loader: file("src/content/servicios.yaml"),
  schema: z.object({
    orden,
    titulo: z.string(),
    descripcion: z.string(),
    ilustracion: z.enum(["empresas", "colegios", "turismo", "eventos", "ocasionales"]),
  }),
});

const flota = defineCollection({
  loader: file("src/content/flota.yaml"),
  schema: ({ image }) =>
    z.object({
      orden,
      etiqueta: z.string(),
      singular: z.string(),
      plural: z.string(),
      idealPara: z.string(),
      equipaje: z.string(),
      unidades: z
        .array(
          z.object({
            nombre: z.string(),
            capacidad: z.number().int().positive(),
            modelo: z.string(),
            equipamiento: z.string(),
            /** Foto lateral sin fondo (PNG/WebP con transparencia) para la tarjeta del carrusel. */
            recorte: image().optional(),
            fotos: z
              .object({
                frente: image().optional(),
                lado: image().optional(),
                atras: image().optional(),
                interior: image().optional(),
              })
              .optional(),
          }),
        )
        .min(1),
    }),
});

const faq = defineCollection({
  loader: file("src/content/faq.yaml"),
  schema: z.object({
    orden,
    pregunta: z.string(),
    respuesta: z.string(),
  }),
});

const clientes = defineCollection({
  loader: file("src/content/clientes.yaml"),
  schema: ({ image }) =>
    z.object({
      orden,
      nombre: z.string(),
      logo: image().optional(),
    }),
});

const seguridad = defineCollection({
  loader: file("src/content/seguridad.yaml"),
  schema: ({ image }) =>
    z.discriminatedUnion("tipo", [
      z.object({
        tipo: z.literal("habilitacion"),
        orden,
        titulo: z.string(),
        descripcion: z.string(),
        boton: z.string(),
      }),
      z.object({
        tipo: z.literal("conductores"),
        orden,
        titulo: z.string(),
        descripcion: z.string(),
        imagen: image().optional(),
      }),
      z.object({
        tipo: z.literal("tarjeta"),
        orden,
        icono: lucideIcon,
        titulo: z.string(),
        descripcion: z.string(),
      }),
      z.object({
        tipo: z.literal("certificacion"),
        orden,
        titulo: z.string(),
      }),
    ]),
});

export const collections = { empresa, servicios, flota, faq, clientes, seguridad };
