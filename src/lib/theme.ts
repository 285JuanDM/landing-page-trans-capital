/**
 * Modo claro / oscuro.
 *
 * El tema inicial lo pone el script inline de Base.astro (antes de pintar, sin parpadeo):
 * claro por defecto (sin importar la preferencia del sistema); oscuro solo si el visitante
 * lo eligió antes y quedó guardado en localStorage.
 * Aquí se conectan los botones [data-theme-toggle] (sol/luna del nav): al pulsar,
 * alternan el tema y guardan la elección. Usan aria-pressed (true = modo oscuro activo).
 */
const KEY = "theme";
type Theme = "light" | "dark";

const root = document.documentElement;

const current = (): Theme => (root.dataset.theme === "dark" ? "dark" : "light");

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
}
