/**
 * Botones magnéticos (`<Button magnetic>`): se inclinan hacia el cursor cuando
 * este se acerca, y el contenido (texto e ícono) se mueve un poco más que el
 * fondo, para dar profundidad. Al alejarse, vuelven a su sitio con suavidad.
 *
 * Solo con mouse/trackpad (hover + puntero fino); en táctil no hace nada.
 */

/** Distancia (px) alrededor del botón desde la que empieza a atraer. */
const RADIUS = 70;
/** Fracción de la distancia al centro que se mueve el botón. */
const STRENGTH = 0.3;
/** Cuánto se mueve el contenido además del botón (fracción del desplazamiento). */
const INNER = 0.45;
/** Suavizado por cuadro (0–1): más alto = sigue al cursor más rápido. */
const EASE = 0.16;

interface Item {
  el: HTMLElement;
  inner: HTMLElement | null;
  x: number;
  y: number;
}

export function initMagnetic() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const items: Item[] = [...document.querySelectorAll<HTMLElement>("[data-magnetic]")].map(
    (el) => ({ el, inner: el.querySelector<HTMLElement>("[data-magnetic-inner]"), x: 0, y: 0 }),
  );
  if (items.length === 0) return;

  let pointerX = -1e5;
  let pointerY = -1e5;
  let running = false;

  const tick = () => {
    let moving = false;

    for (const item of items) {
      const rect = item.el.getBoundingClientRect();
      // Centro en reposo (el rect ya incluye el desplazamiento actual).
      const cx = rect.left + rect.width / 2 - item.x;
      const cy = rect.top + rect.height / 2 - item.y;
      const dx = pointerX - cx;
      const dy = pointerY - cy;

      // Fuerza: 1 sobre el botón, baja a 0 en el borde del radio (sin saltos).
      const outX = Math.max(0, Math.abs(dx) - rect.width / 2);
      const outY = Math.max(0, Math.abs(dy) - rect.height / 2);
      const pull = Math.max(0, 1 - Math.hypot(outX, outY) / RADIUS);

      const targetX = dx * STRENGTH * pull;
      const targetY = dy * STRENGTH * pull;
      item.x += (targetX - item.x) * EASE;
      item.y += (targetY - item.y) * EASE;

      if (Math.abs(targetX - item.x) > 0.05 || Math.abs(targetY - item.y) > 0.05) {
        moving = true;
      } else {
        item.x = targetX;
        item.y = targetY;
      }

      item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
      if (item.inner) {
        item.inner.style.transform = `translate3d(${item.x * INNER}px, ${item.y * INNER}px, 0)`;
      }
    }

    // Solo anima mientras algo se mueve.
    running = moving;
    if (running) requestAnimationFrame(tick);
  };

  const wake = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      wake();
    },
    { passive: true },
  );
  // Cursor fuera de la ventana o scroll (el botón se mueve bajo el cursor).
  document.documentElement.addEventListener("pointerleave", () => {
    pointerX = pointerY = -1e5;
    wake();
  });
  window.addEventListener("scroll", wake, { passive: true });
}
