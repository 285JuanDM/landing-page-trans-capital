# Pendientes — información que falta de Trans Capital

Todo lo que está en esta lista aparece en la página como un texto entre `[CORCHETES]` o como un espacio reservado. Cuando la empresa entregue un dato, se cambia en el archivo indicado y se marca aquí como hecho.

## Legal y habilitación

- [ ] **Número de la resolución de habilitación** → `src/content/empresa.yaml` (`habilitacion.resolucion`). Se ve en el panel de Seguridad y en el footer.
- [ ] **Fecha de la resolución** → `empresa.yaml` (`habilitacion.fecha`).
- [ ] **Entidad que otorgó la habilitación** (p. ej. Ministerio de Transporte / Superintendencia) → `empresa.yaml` (`habilitacion.entidad`).
- [ ] **Política de privacidad y tratamiento de datos** (Ley 1581 de 2012) → `src/pages/politica-de-privacidad.astro`. La estructura legal ya está; falta que la empresa complete:
  - Fecha de publicación y fecha de entrada en vigencia.
  - Datos que recolecta (clientes, pasajeros, conductores, empleados, proveedores) y **finalidades** del tratamiento.
  - Cómo se tratan los datos de **menores** (rutas escolares) y cómo se obtiene la autorización de sus representantes.
  - Medios para obtener y conservar la **autorización**.
  - **Área o persona responsable** de consultas y reclamos.
  - Si comparte datos con terceros o fuera de Colombia (transferencia / transmisión).
  - Vigencia de las bases de datos.
  - Herramienta de analítica del sitio y si usa cookies.
  - **Revisión por un abogado** antes de publicar (y quitar el aviso de `[BORRADOR]`).

## Quiénes somos

- [ ] **Misión** (una o dos frases) → `empresa.yaml` (`nosotros.mision`).
- [ ] **Visión** (una o dos frases) → `empresa.yaml` (`nosotros.vision`).
- [ ] Confirmar el párrafo de presentación → `empresa.yaml` (`nosotros.parrafo`). Viene del diseño aprobado.

## Flota (todo es dato de prueba)

- [ ] **Tipos de vehículo reales** y cuántas unidades hay de cada uno → `src/content/flota.yaml`.
- [ ] Por unidad: **marca/modelo**, **capacidad** (pasajeros sentados), **año del modelo** y **equipamiento**.
- [ ] Por tipo: "Ideal para" y tipo de **equipaje** (bodega, maletero, portaequipaje).
- [ ] Revisar las etiquetas por tamaño. Hoy: microbús de 19 pasajeros = "grupos pequeños", buseta de 28 = "grupos medianos" (se corrigieron frente al diseño, que las tenía invertidas).

## Seguridad y respaldo (textos de prueba)

- [ ] Confirmar **proceso de selección y capacitación de conductores** → `src/content/seguridad.yaml` (`conductores`).
- [ ] Confirmar **frecuencia de mantenimiento** ("cada 5.000 km y antes de viajes largos") → `seguridad.yaml` (`mantenimiento`).
- [ ] Confirmar **documentación** (SOAT, técnico-mecánica, tarjeta de operación) → `seguridad.yaml` (`documentacion`).
- [ ] Confirmar **pólizas** (RC contractual y extracontractual) → `seguridad.yaml` (`seguros`).
- [ ] **Certificaciones y políticas** reales (hoy: `[CERTIFICACIÓN 1]`, `[POLÍTICA DE SEGURIDAD VIAL]`, `[CERTIFICACIÓN 3]`) → `seguridad.yaml`. Si son menos de tres, se borran las sobrantes.

## Clientes

- [ ] **Logos de clientes** (SVG o PNG con fondo transparente) → `src/assets/clientes/` y `src/content/clientes.yaml`.
- [ ] **Autorización escrita** de cada cliente para mostrar su logo.

## Preguntas frecuentes

- [ ] **Respuestas** de las 6 preguntas → `src/content/faq.yaml`:
  1. Contratar como persona natural por un día.
  2. Qué pasa si el vehículo falla en el recorrido.
  3. Capacidad de cada vehículo.
  4. Documentos legales que se entregan al contratar.
  5. Cómo se calcula la cotización y anticipación para reservar.
  6. Si las rutas escolares tienen monitora.

## Fotos

Todas van en `src/assets/` (JPG o PNG de buena resolución; el sitio genera AVIF/WebP automáticamente).

- [ ] **Hero**: foto o video de la flota en ruta por la Sabana (formato panorámico 16:7).
- [ ] **Flota**: 4 fotos por unidad (frente, lado, atrás, interior · pasillo) → `src/assets/flota/` y `flota.yaml`.
- [ ] **Flota (tarjetas)**: 1 foto lateral **sin fondo** por unidad (PNG/WebP con transparencia, mirando a la derecha) → `recorte` en `flota.yaml`.
- [ ] **Conductor** para la sección Seguridad → `seguridad.yaml` (`conductores.imagen`).
- [ ] **Tira de "Quiénes somos"** (6 fotos): equipo de trabajo, conductores, oficina, flota en patio, mantenimiento, servicio en evento → `empresa.yaml` (`nosotros.fotos`).

## Publicación

- [ ] **Dominio definitivo** (`[DOMINIO]`): se configura como variable `SITE_URL`. **Mientras no exista, el sitio se genera con `noindex`** y `robots.txt` bloquea todo (para no indexar una versión de prueba). También hace falta para la redirección de `www` (ver README).
- [ ] Cuenta de **Cloudflare** (ID de cuenta y token de API para GitHub Actions) y token de **Cloudflare Web Analytics**.
- [ ] Ubicación exacta de la oficina en Google Maps (para que el mapa embebido y "Cómo llegar" apunten al punto correcto y no a una búsqueda).
