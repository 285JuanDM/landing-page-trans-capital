/**
 * Aparición al hacer scroll.
 *
 *   data-reveal           → el elemento aparece (sube y se desvanece hacia visible).
 *   data-reveal-children  → cada hijo directo aparece en cascada, uno tras otro.
 *
 * Los estilos viven en global.css y solo se activan con la clase `reveal-ready`
 * en <html> (la pone un script en línea en el <head>): sin JS, todo se ve normal.
 * Cada bloque se anima una sola vez, la primera vez que entra en pantalla.
 */

/** Retraso entre hijos de un mismo grupo (ms) y tope para grupos largos. */
const STAGGER_MS = 90;
const MAX_DELAY_MS = 540;

export function initReveal() {
  if (!("IntersectionObserver" in window)) return;
  // Avisa al script del <head> que la aparición está activa (si no, muestra todo a los 4 s).
  document.documentElement.dataset.revealInit = "";

  const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-children]");
  if (targets.length === 0) return;

  targets.forEach((target) => {
    if (!target.hasAttribute("data-reveal-children")) return;
    [...target.children].forEach((child, i) => {
      (child as HTMLElement).style.setProperty(
        "--reveal-delay",
        `${Math.min(i * STAGGER_MS, MAX_DELAY_MS)}ms`,
      );
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    // Se activa cuando el bloque ya entró un poco (no apenas asoma por abajo).
    { rootMargin: "0px 0px -12% 0px" },
  );
  targets.forEach((target) => observer.observe(target));
}
