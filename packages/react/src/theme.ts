import { createTheme, type MantineThemeOverride } from "@mantine/core";
import { tokens } from "./generated/tokens";

type TokenValue = string | number;
const L = tokens.light as unknown as Record<string, TokenValue>;
const s = (key: string): string => {
  const v = L[key];
  if (v === undefined) throw new Error(`SYS theme: missing token "${key}"`);
  return String(v);
};

/** Map M3 tonal tones (100 → 0) to Mantine's 10-shade arrays (light → dark). */
const SHADE_TONES = [100, 90, 80, 70, 60, 50, 40, 30, 20, 0] as const;
type Shades = [string, string, string, string, string, string, string, string, string, string];
const shades = (palette: string): Shades =>
  SHADE_TONES.map((t) => s(`palette-${palette}-${t}`)) as unknown as Shades;

export const sysTheme: MantineThemeOverride = createTheme({
  primaryColor: "primary",
  colors: {
    primary: shades("primary"),
    secondary: shades("secondary"),
    tertiary: shades("tertiary"),
    error: shades("error"),
    neutral: shades("neutral"),
  },
  primaryShade: 6, // tone 40 = brand #1667e8
  defaultRadius: "md",
  fontFamily: s("typeface-brand"),
  headings: {
    fontFamily: s("typeface-brand"),
    fontWeight: "700",
  },
  radius: {
    xs: s("radius-xs"),
    sm: s("radius-sm"),
    md: s("radius-md"),
    lg: s("radius-lg"),
    xl: s("radius-xl"),
  },
  shadows: {
    xs: s("shadow-level1"),
    sm: s("shadow-level2"),
    md: s("shadow-level3"),
    lg: s("shadow-level4"),
    xl: s("shadow-level5"),
  },
  cursorType: "pointer",
});

/** Brand hex arrays (for charts / direct use). */
export const SYS_BRAND = shades("primary");
export const SYS_INK = shades("neutral");