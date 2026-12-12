# Trans Capital S.A.S — Landing

Landing corporativa de **Trans Capital S.A.S**, transporte terrestre automotor especial en Bogotá y Sabana Norte. Sitio estático hecho con Astro y Tailwind CSS, publicado en Cloudflare Pages con despliegue automático desde GitHub.

Lo que todavía debe entregar la empresa (resolución, flota real, fotos, FAQ, dominio…) está en [`PENDIENTES.md`](PENDIENTES.md).

---

## 1. Correr el proyecto

### Requisitos

- **Node.js ≥ 22.23.4** (lo exige Astro 7). El repo fija la versión en `.node-version` (26 LTS).
- **pnpm 10** (`npm i -g pnpm@10` o `corepack enable`).

Con [fnm](https://github.com/Schniz/fnm) (Windows, PowerShell):

```powershell
fnm env --use-on-cd | Out-String | Invoke-Expression   # una vez por terminal (o en tu $PROFILE)
fnm use                                                # usa la versión de .node-version
pnpm install
pnpm dev                                               # http://localhost:4321
```

### Comandos

| Comando             | Qué hace                                       |
| ------------------- | ---------------------------------------------- |
| `pnpm dev`          | Servidor local en `http://localhost:4321`      |
| `pnpm build`        | Genera el sitio estático en `dist/`            |
| `pnpm preview`      | Sirve `dist/` para revisarlo antes de publicar |
| `pnpm check`        | Revisión de tipos y plantillas (`astro check`) |
| `pnpm lint`         | ESLint, falla con cualquier advertencia        |
| `pnpm format`       | Formatea todo con Prettier                     |
| `pnpm format:check` | Verifica el formato sin modificar archivos     |

### Variables de entorno

Copia `.env.example` como `.env` para desarrollo. En producción se definen en GitHub (ver [Publicar](#3-publicar)).

| Variable                    | Para qué                                                                                                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                  | Dominio definitivo (`https://…`). Activa URL canónica, Open Graph, sitemap y JSON-LD. **Sin ella el sitio sale con `noindex`** y `robots.txt` bloquea todo. |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Token de Cloudflare Web Analytics. Sin él no se carga el script.                                                                                            |

---

## 2. Editar el contenido

Todo lo que la empresa puede querer cambiar está en **`src/content/*.yaml`**. Cada archivo tiene comentarios que explican sus campos. No hace falta tocar componentes.

| Archivo          | Qué contiene                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `empresa.yaml`   | Razón social, NIT, teléfono, WhatsApp, correo, dirección, cobertura, resolución, misión, visión, fotos de "Quiénes somos" |
| `servicios.yaml` | Tarjetas de servicios                                                                                                     |
| `flota.yaml`     | Tipos de vehículo, unidades y sus fotos                                                                                   |
| `faq.yaml`       | Preguntas frecuentes                                                                                                      |
| `clientes.yaml`  | Logos del carrusel de clientes                                                                                            |
| `seguridad.yaml` | Panel de habilitación, conductores, tarjetas y certificaciones                                                            |

Los datos se **validan al construir**: si algo está mal escrito (un correo inválido, un ícono que no existe, falta un campo), `pnpm build` falla y dice exactamente qué y dónde. Así un error nunca llega a publicarse.

### Flota

En `src/content/flota.yaml` hay un bloque por tipo de vehículo (una pestaña cada uno). Para agregar una unidad, copia una entrada de `unidades` y cambia sus datos:

```yaml
unidades:
  - nombre: Bus 04 · Mercedes-Benz O500
    capacidad: 42 # pasajeros sentados
    modelo: "2023" # entre comillas
    equipamiento: Aire acondicionado y cinturones
    fotos: # opcional; las 4 vistas de la galería
      frente: ../assets/flota/bus-04-frente.jpg
      lado: ../assets/flota/bus-04-lado.jpg
      atras: ../assets/flota/bus-04-atras.jpg
      interior: ../assets/flota/bus-04-interior.jpg
```

Las fotos van en `src/assets/flota/` (JPG o PNG de buena resolución). El sitio genera automáticamente versiones AVIF/WebP en varios tamaños. Mientras una foto no exista, se muestra el espacio reservado con el isotipo.

### Preguntas frecuentes

En `src/content/faq.yaml`, cada pregunta tiene `id` (único, sin espacios), `orden`, `pregunta` y `respuesta`. La de `orden` más bajo aparece abierta.

```yaml
- id: mascotas
  orden: 7
  pregunta: ¿Se pueden llevar mascotas?
  respuesta: Sí, en guacal y avisando al cotizar.
```

### Clientes

1. Guarda el logo (SVG o PNG con fondo transparente) en `src/assets/clientes/`.
2. En `src/content/clientes.yaml`, reemplaza una entrada de relleno:

```yaml
- id: colegio-ejemplo
  orden: 1
  nombre: Colegio Ejemplo # texto alternativo del logo
  logo: ../assets/clientes/colegio-ejemplo.svg
```

Muestra solo logos de clientes que hayan dado su autorización.

### Otras fotos

- **Hero y conductor:** en `src/components/sections/Hero.astro` y `seguridad.yaml` (`conductores.imagen`).
- **Tira de "Quiénes somos":** `empresa.yaml` → `nosotros.fotos[].imagen`.

Todas usan el componente `PhotoPlaceholder`: con `image` muestra la foto optimizada; sin ella, el espacio reservado.

---

## 3. Publicar

> **Estado actual: el despliegue automático está desactivado.** El trabajo `deploy` está comentado al final de `.github/workflows/ci.yml`; el CI solo revisa y construye. Para activarlo, descomenta ese bloque y haz la configuración inicial de abajo.

Con el despliegue activado, **cada push a la rama principal (`master`) que pase todas las revisiones se publica en Cloudflare Pages.** Los pull requests y otras ramas solo se revisan, no se publican.

### Configuración inicial (una sola vez)

**En Cloudflare**

1. **Workers & Pages → Create → Pages → Direct Upload**. Crea el proyecto (p. ej. `trans-capital`) y define como rama de producción `master`.
2. **My Profile → API Tokens → Create Token**, plantilla personalizada con el permiso **Account → Cloudflare Pages → Edit**. Copia el token.
3. Copia el **Account ID** (aparece en la página de inicio de Workers & Pages).
4. Opcional: **Analytics & Logs → Web Analytics → Add a site** para obtener el token de analítica.

**En GitHub** → Settings → Secrets and variables → Actions:

| Tipo     | Nombre                      | Valor                                                 |
| -------- | --------------------------- | ----------------------------------------------------- |
| Secret   | `CLOUDFLARE_API_TOKEN`      | El token del paso 2                                   |
| Secret   | `CLOUDFLARE_ACCOUNT_ID`     | El Account ID del paso 3                              |
| Variable | `CLOUDFLARE_PAGES_PROJECT`  | Nombre del proyecto de Pages (p. ej. `trans-capital`) |
| Variable | `SITE_URL`                  | Dominio definitivo, con `https://` y sin barra final  |
| Variable | `PUBLIC_CF_ANALYTICS_TOKEN` | Token de Web Analytics (opcional)                     |

Mientras `CLOUDFLARE_PAGES_PROJECT` no exista, el workflow revisa todo pero se salta el despliegue.

### Dominio propio

1. En el proyecto de Pages → **Custom domains**, agrega el dominio y su `www`.
2. Actualiza la variable `SITE_URL` en GitHub y vuelve a desplegar (push o **Actions → CI → Run workflow**).
3. **Redirección `www` → sin `www`:** el archivo `_redirects` de Pages no puede redirigir entre dominios. En Cloudflare ve a **Rules → Redirect Rules → Create rule**, plantilla **"Redirect from WWW to root"**: hostname igual a `www.[DOMINIO]` → redirección **301** dinámica a `concat("https://[DOMINIO]", http.request.uri.path)`, conservando la query string.

### Qué revisa el CI (`.github/workflows/ci.yml`)

En cada push y pull request:

1. `pnpm install --frozen-lockfile`
2. Formato (`format:check`), `lint` y `astro check`
3. `pnpm build`
4. **Lighthouse CI** sobre `/` y `/politica-de-privacidad` (3 corridas). Falla si baja de: rendimiento 90, accesibilidad 95, buenas prácticas 95, SEO 95. Los reportes quedan como artefacto `lighthouse` en la ejecución.
5. Si todo pasa y es la rama principal: despliegue a Cloudflare Pages.

**Dependabot** abre cada lunes PRs agrupados con actualizaciones de dependencias y de GitHub Actions. TypeScript se mantiene en 6.0.x hasta que las herramientas soporten la 7.

---

## 4. Referencia técnica

### Estructura

```text
.github/             CI (workflows/ci.yml) y Dependabot
design/              Diseño aprobado (solo referencia, no se publica)
public/              Archivos servidos tal cual (favicon, imágenes OG, _headers, _redirects)
scripts/             Utilidades manuales (generar imágenes de marca)
src/
  assets/            Logos e imágenes procesadas por astro:assets
  components/
    sections/        Las secciones de la landing
    ui/              Piezas reutilizables (Button, Section, PhotoPlaceholder…)
  content/           Datos editables en YAML
  content.config.ts  Esquemas que validan el contenido
  layouts/           Plantilla base (head, nav, footer)
  lib/               Acceso a datos, navegación y JSON-LD
  pages/             Rutas: inicio, política de privacidad, 404, robots.txt
  styles/global.css  Tokens de diseño (@theme) y estilos base
```

### Sistema de diseño

Los tokens están en [`src/styles/global.css`](src/styles/global.css) dentro de `@theme`. Tailwind los convierte en utilidades, así que **no se usan valores sueltos** en los componentes:

- **Colores:** `bg-action`, `text-brand`, `bg-deep`, `bg-tint`, `bg-panel`, `text-muted`, `border-line`…
- **Espaciado:** `px-page` (borde de página), `px-inset` (margen interno), `pt-section` (entre secciones), `py-panel`, `gap-heading`, `p-card`, `gap-gutter`.
- **Ancho máximo:** `max-w-site` (1376 px).
- **Radios:** `rounded-panel`, `rounded-card`, `rounded-pill`…
- **Tipografía:** `font-display` (Manrope) y `font-sans` (Inter), con tamaños `text-display-hero`, `text-display-section`, etc.
- **Breakpoint del nav:** `nav:` (960 px).

Íconos: [Lucide](https://lucide.dev) vía `astro-icon` → `<Icon name="lucide:message-circle" />`. Fuentes alojadas en el sitio con Fontsource.

### SEO y seguridad

- **Metadatos:** title, description, canónica, Open Graph y Twitter en [`src/components/Seo.astro`](src/components/Seo.astro).
- **Datos estructurados:** JSON-LD `LocalBusiness` solo con datos reales, en [`src/lib/schema.ts`](src/lib/schema.ts).
- **Sitemap** (`@astrojs/sitemap`) y **`robots.txt`** generado en [`src/pages/robots.txt.ts`](src/pages/robots.txt.ts).
- **Encabezados** en [`public/_headers`](public/_headers): CSP estricta (sin `unsafe-inline`), `X-Frame-Options`, `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`, HSTS y caché larga para `/_astro/*`. La CSP solo permite el iframe de Google Maps y Cloudflare Web Analytics: **si se agrega otro servicio externo, hay que añadirlo ahí.**
  - No uses `style="…"` en el HTML: la CSP lo bloquea. Pon los valores en CSS (clases, `:nth-child`) o asígnalos desde JS (`el.style.setProperty`, que sí está permitido).
  - El único script inline (tema claro/oscuro y aparición al hacer scroll, en `src/layouts/Base.astro`) se permite por su hash `sha256`. Si lo cambias, recalcula el hash tras `pnpm build` y actualízalo en `_headers`:
    `node -e "const h=require('fs').readFileSync('dist/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];console.log('sha256-'+require('crypto').createHash('sha256').update(h).digest('base64'))"`
- **Imágenes de marca** (`og-image.png`, `logo.png`, `apple-touch-icon.png`): se generan desde `scripts/brand/` con `node scripts/generate-images.mjs` (usa Chrome o Edge instalado).

### Accesibilidad y rendimiento

- Contraste AA verificado en todas las combinaciones de color; foco visible en todos los controles; navegación completa con teclado.
- Pestañas de la flota con patrón WAI-ARIA (flechas, Inicio, Fin); FAQ con `<details>` nativo.
- Carruseles con botón de pausa; con `prefers-reduced-motion` se detienen.
- JavaScript total ≈ 3,5 KB (menú, flota, mapa y pausa de carruseles). El resto es HTML estático.
- Mapa de Google cargado de forma diferida; fuentes del primer pantallazo precargadas.

### Stack

Astro 7 (salida estática) · TypeScript estricto · Tailwind CSS 4 · astro-icon + Lucide · Fontsource · `@astrojs/sitemap` · ESLint · Prettier · Cloudflare Pages · GitHub Actions · Lighthouse CI · Dependabot.
