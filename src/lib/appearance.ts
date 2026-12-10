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
export const LIGHT_CLASS = "light-mode";

export const isCustomBorder = () =>
  (localStorage.getItem(BORDER_KEY) ?? "custom") === "custom";

export const isLightMode = () => localStorage.getItem(MODE_KEY) === "light";

/* The accent a swatch should read as active, which depends on the mode. */
export const activeTheme = () =>
  resolveTheme(localStorage.getItem("theme"), isLightMode());

export function applyAppearance(body: HTMLElement = document.body) {
  const theme = localStorage.getItem("theme");
  const style = localStorage.getItem("portfolioStyle");
  body.classList.remove(...THEME_CLASSES, ...STYLE_CLASSES, LIGHT_CLASS);
  if (theme && theme !== "default") body.classList.add(theme);
  if (isLightMode()) body.classList.add(LIGHT_CLASS);
  if (!isCustomBorder() && style && style !== "default")
    body.classList.add(style);
}
