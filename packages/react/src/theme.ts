import {
  Button,
  Input,
  TextInput,
  Select,
  Textarea,
  Checkbox,
  Radio,
  Switch,
  createTheme,
  type MantineThemeOverride,
} from "@mantine/core";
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
  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
  },
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
  headings: {
    fontFamily: s("typeface-brand"),
    fontWeight: "700",
    sizes: {
      h1: { fontSize: "var(--sys-heading-h1)", lineHeight: "1.35" },
      h2: { fontSize: "var(--sys-heading-h2)", lineHeight: "1.35" },
      h3: { fontSize: "var(--sys-heading-h3)", lineHeight: "1.35" },
      h4: { fontSize: "var(--sys-heading-h4)", lineHeight: "1.4" },
      h5: { fontSize: "var(--sys-heading-h5)", lineHeight: "1.5" },
      h6: { fontSize: "var(--sys-heading-h6)", lineHeight: "1.5" },
    },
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

  components: {
    Checkbox: Checkbox.extend({
  defaultProps: {
    size: "md",
  },
}),

Radio: Radio.extend({
  defaultProps: {
    size: "md",
  },
}),

Switch: Switch.extend({
  defaultProps: {
    size: "md",
  },
  styles: {
    root: {
      "--switch-width-md": "48px",
      "--switch-height-md": "28px",
      "--switch-thumb-size-md": "22px",
    },
  },
}),
    Input: Input.extend({
  styles: {
    wrapper: {
      "--input-height-xs": "var(--sys-control-xs)",
      "--input-height-sm": "var(--sys-control-sm)",
      "--input-height-md": "var(--sys-control-md)",
      "--input-height-lg": "var(--sys-control-lg)",
      "--input-height-xl": "var(--sys-control-xl)",
    },
  },
}),

TextInput: TextInput.extend({
  defaultProps: {
    size: "md",
  },
}),

Select: Select.extend({
  defaultProps: {
    size: "md",
  },
}),

Textarea: Textarea.extend({
  defaultProps: {
    size: "md",
  },
}),
    Button: Button.extend({
      defaultProps: {
        size: "md",
      },
      styles: {
        root: {
          "--button-height-xs": "var(--sys-control-xs)",
          "--button-height-sm": "var(--sys-control-sm)",
          "--button-height-md": "var(--sys-control-md)",
          "--button-height-lg": "var(--sys-control-lg)",

          "--button-padding-x-xs": "var(--space-3)",
          "--button-padding-x-sm": "var(--space-4)",
          "--button-padding-x-md": "var(--space-5)",
          "--button-padding-x-lg": "var(--space-6)",
        },
      },
    }),
  },
});

/** Brand hex arrays (for charts / direct use). */
export const SYS_BRAND = shades("primary");
export const SYS_INK = shades("neutral");