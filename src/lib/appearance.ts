import { AVATAR_THEMES, resolveTheme } from "./avatar-sprite.mjs";

export const STYLES = [
  { id: "default", label: "Default" },
  { id: "style-glass", label: "Glass" },
  { id: "style-sharp", label: "Sharp" },
  { id: "style-neon", label: "Neon" },
];

const named = (ids: string[]) => ids.filter((id) => id !== "default");

const THEME_CLASSES = named(
  AVATAR_THEMES.map((t: { theme: string }) => t.theme),
);
const STYLE_CLASSES = named(STYLES.map((s) => s.id));

export const BORDER_KEY = "cardBorder";
export const MODE_KEY = "colorMode";
export const STYLE_KEY = "portfolioStyle";
export const THEME_KEY = "theme";
export const LIGHT_CLASS = "light-mode";

export const DEFAULT_STYLE = "style-glass";
export const DEFAULT_BORDER = "normal";

export const isCustomBorder = () =>
  (localStorage.getItem(BORDER_KEY) ?? DEFAULT_BORDER) === "custom";

export const isLightMode = () => localStorage.getItem(MODE_KEY) === "light";

/* The accent a swatch should read as active. */
export const activeTheme = () => resolveTheme(localStorage.getItem(THEME_KEY));

export const activeStyle = () => {
  const saved = localStorage.getItem(STYLE_KEY);
  return STYLES.some((s) => s.id === saved) ? (saved as string) : DEFAULT_STYLE;
};

export function applyAppearance(body: HTMLElement = document.body) {
  const style = activeStyle();
  body.classList.remove(...THEME_CLASSES, ...STYLE_CLASSES, LIGHT_CLASS);
  body.classList.add(activeTheme());
  if (isLightMode()) body.classList.add(LIGHT_CLASS);
  if (!isCustomBorder() && style !== "default") body.classList.add(style);
}

export function applyBorderMode(doc: Document = document) {
  doc.documentElement.classList.toggle("cards-custom", isCustomBorder());
  applyAppearance(doc.body);
}
