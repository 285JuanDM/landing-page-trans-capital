/**
 * Marquees arrastrables con inercia (logos de clientes y tira de fotos).
 *
 * Sin JS, el marquee usa la animación CSS (`animate-marquee*`). Con JS, se
 * desactiva esa animación y el desplazamiento lo maneja este script:
 *   - Avanza solo, a la misma velocidad que la animación CSS (una vuelta por
 *     `animation-duration`).
 *   - Se puede arrastrar con mouse o dedo. Al soltar con impulso sigue rápido
 *     y frena poco a poco hasta su velocidad normal; si se suelta quieto, no
 *     sale disparado.
 *   - Con el mouse encima, frena suavemente hasta detenerse.
 *   - En pantallas táctiles el scroll vertical sigue funcionando (touch-action: pan-y).
 */

/** Qué tan rápido vuelve a la velocidad normal tras soltarlo (1/s; más alto = frena antes). */
const FRICTION = 1.8;
/** Velocidad máxima de un lanzamiento (px/s). */
const MAX_FLING = 4000;
/** Si pasan más de estos ms quieto antes de soltar, no hay impulso. */
const HOLD_MS = 80;

export function initMarquees() {
  document.querySelectorAll<HTMLElement>(".marquee").forEach(setup);
}

function setup(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>("[data-marquee-track]");
  if (!track || "marqueeReady" in root.dataset) return;
  root.dataset.marqueeReady = "";

  // Misma velocidad que la animación CSS que reemplaza.
  const loopSeconds = parseFloat(getComputedStyle(track).animationDuration) || 40;
  track.style.animation = "none";

  // La pista contiene la lista dos veces: una vuelta = la mitad de su ancho.
  let half = track.scrollWidth / 2;
  new ResizeObserver(() => {
    half = track.scrollWidth / 2;
  }).observe(track);
  const baseVelocity = () => -half / loopSeconds;

  let offset = 0;
  let velocity = baseVelocity();
  let hovering = false;
  let dragging = false;
  let lastX = 0;
  let lastTime = 0;
  let dragVelocity = 0;
  let moved = 0;

  root.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") hovering = true;
  });
  root.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") hovering = false;
  });

  // Con el zoom de laptops (global.css), el puntero se mueve en px de pantalla y la pista en
  // px de la página: se convierte para que el logo siga al dedo/mouse.
  let zoom = 1;

  root.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    dragging = true;
    moved = 0;
    dragVelocity = 0;
    lastX = e.clientX;
    lastTime = e.timeStamp;
    root.setPointerCapture(e.pointerId);
    root.dataset.dragging = "";
  });

  root.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = (e.clientX - lastX) / zoom;
    const dt = (e.timeStamp - lastTime) / 1000;
    offset += dx;
    moved += Math.abs(dx);
    // Promedio móvil: la velocidad del lanzamiento no depende de un solo evento.
    if (dt > 0) dragVelocity = dragVelocity * 0.6 + (dx / dt) * 0.4;
    lastX = e.clientX;
    lastTime = e.timeStamp;
  });

  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    delete root.dataset.dragging;
    const held = e.timeStamp - lastTime > HOLD_MS;
    velocity = held ? 0 : Math.max(-MAX_FLING, Math.min(MAX_FLING, dragVelocity));
  };
  root.addEventListener("pointerup", release);
  root.addEventListener("pointercancel", release);

  // Un arrastre no cuenta como clic, y las imágenes no se arrastran como archivo.
  root.addEventListener(
    "click",
    (e) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  root.addEventListener("dragstart", (e) => e.preventDefault());

  let previous = performance.now();
  const frame = (now: number) => {
    // Tope de 50 ms: al volver a la pestaña no da un salto.
    const dt = Math.min((now - previous) / 1000, 0.05);
    previous = now;

    if (!dragging) {
      const target = hovering ? 0 : baseVelocity();
      velocity += (target - velocity) * (1 - Math.exp(-FRICTION * dt));
      offset += velocity * dt;
    }

    if (half > 0) {
      offset %= half;
      if (offset > 0) offset -= half;
    }
    track.style.transform = `translate3d(${offset}px, 0, 0)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
