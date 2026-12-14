const COLS = 6;
const ROWS = 4;

export const SPRITE = {
  COLS,
  ROWS,
  FRAMES: COLS * ROWS,
  CELL_W: 414,
  CELL_H: 390,
};

export const AVATAR_THEMES = [
  { theme: "red-theme", name: "red" },
  { theme: "yellow-theme", name: "yellow" },
  { theme: "blue-theme", name: "blue" },
  { theme: "purple-theme", name: "purple" },
  { theme: "green-theme", name: "green" },
].map((t) => ({ ...t, sheet: `/avatar-spin-${t.name}.webp` }));

export const UNDITHERED_SHEET = "/avatar-spin.webp";

export const SHEET_BY_THEME = Object.fromEntries([
  /* Stored before red got its own class; still the dark-mode default. */
  ["default", "/avatar-spin-red.webp"],
  ...AVATAR_THEMES.map((t) => [t.theme, t.sheet]),
]);

export const SHEET_BY_NAME = Object.fromEntries(
  AVATAR_THEMES.map((t) => [t.name, t.sheet]),
);

export const DEFAULT_SHEET = SHEET_BY_THEME.default;

/* No accent picked: blue. */
export const DEFAULT_THEME = "blue-theme";

export function resolveTheme(theme) {
  return theme && theme !== "default" ? theme : DEFAULT_THEME;
}

export function cellPosition(index) {
  const col = index % SPRITE.COLS;
  const row = Math.floor(index / SPRITE.COLS);
  return `${(col * 100) / (SPRITE.COLS - 1)}% ${(row * 100) / (SPRITE.ROWS - 1)}%`;
}
