export interface NavLink {
  label: string;
  /** Rutas absolutas (`/#seccion`) para que funcionen también desde otras páginas. */
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Flota", href: "/#flota" },
  { label: "Seguridad", href: "/#seguridad" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Ubicación", href: "/#ubicacion" },
  { label: "Preguntas", href: "/#faq" },
];

/** El pie de página del diseño enlaza solo estas cuatro. */
export const footerNav: NavLink[] = mainNav.filter(
  (link) => link.href !== "/#ubicacion" && link.href !== "/#faq",
);
