/**
 * Modo claro / oscuro.
 *
 * El tema inicial lo pone el script inline de Base.astro (antes de pintar, sin parpadeo):
 * la elección guardada en localStorage o, si no hay, la preferencia del sistema.
 * Aquí se conectan los botones [data-theme-toggle] (sol/luna del nav):
 *   - al pulsar, alternan el tema y guardan la elección;
 *   - mientras no haya elección guardada, el sitio sigue los cambios del sistema.
 * Los botones usan aria-pressed (true = modo oscuro activo).
 */
const KEY = "theme";
type Theme = "light" | "dark";

const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const current = (): Theme => (root.dataset.theme === "dark" ? "dark" : "light");

const stored = (): Theme | null => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
};

const apply = (theme: Theme, buttons: HTMLElement[]) => {
  root.dataset.theme = theme;
  buttons.forEach((button) => button.setAttribute("aria-pressed", String(theme === "dark")));
};

export function initThemeToggle() {
  const buttons = [...document.querySelectorAll<HTMLElement>("[data-theme-toggle]")];
  apply(current(), buttons);

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      const next: Theme = current() === "dark" ? "light" : "dark";
      apply(next, buttons);
      try {
        localStorage.setItem(KEY, next);
      } catch {
        // Sin almacenamiento (modo privado estricto): el cambio dura solo esta visita.
      }
    }),
  );

  systemDark.addEventListener("change", (event) => {
    if (!stored()) apply(event.matches ? "dark" : "light", buttons);
  });
}
