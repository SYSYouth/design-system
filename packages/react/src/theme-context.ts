import { createContext, useContext } from "react";
import type React from "react";
import type { SysDirection, SysMode, SysSite } from "./provider";

export interface ThemeContextValue {
  mode: SysMode;
  setMode: (mode: SysMode) => void;
  toggleMode: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  direction: SysDirection;
  setDirection: (direction: SysDirection) => void;
  site: SysSite;
  setSite: (site: SysSite) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Access the single SYS theme source. Must be used inside <SysProvider>. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme/useMode must be used within <SysProvider>.");
  }
  return ctx;
}