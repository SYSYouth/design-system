import React, { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MantineProvider, DirectionProvider, useMantineColorScheme } from "@mantine/core";
import { sysTheme } from "./theme";
import { ThemeContext, type ThemeContextValue } from "./theme-context";

export type SysMode = "light" | "dark";
export type SysDirection = "rtl" | "ltr";
export type SysSite = "medical" | "youth" | "competition";

export interface SysProviderProps {
  children: React.ReactNode;
  /** Controlled colour scheme. Omit for uncontrolled (persisted). */
  mode?: SysMode;
  /** Text direction. Defaults to rtl (Arabic-first). */
  direction?: SysDirection;
  /** Site identity attribute (context only; palette is shared). */
  site?: SysSite;
}

const MODE_KEY = "sys-mode";

function readStoredMode(): SysMode | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(MODE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}
function systemMode(): SysMode {
  if (typeof window === "undefined") return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ColorSchemeSync({ mode }: { mode: SysMode }) {
  const { setColorScheme } = useMantineColorScheme();
  useEffect(() => {
    setColorScheme(mode);
  }, [mode, setColorScheme]);
  return null;
}

/**
 * SYS provider — the single source of truth for colour scheme, direction and site.
 * Wraps Mantine with the SYS theme, syncs Mantine colour scheme + `.theme-root[data-mode]`
 * + `<html>` color-scheme, and persists the user's choice.
 */
export function SysProvider({
  children,
  mode: controlledMode,
  direction = "rtl",
  site = "youth",
}: SysProviderProps) {
  // اقرأ الاختيار المحفوظ بشكل متزامن قبل أول render — عشان مفيش وميض فاتح
  // ولا الاختيار يضيع مع إعادة التحميل أو double-invoke في StrictMode.
  const [internalMode, setInternalMode] = useState<SysMode>(
    () => controlledMode ?? readStoredMode() ?? systemMode(),
  );
  const [currentDirection, setCurrentDirection] = useState<SysDirection>(direction);
  const [currentSite, setCurrentSite] = useState<SysSite>(site);
  const mode = controlledMode ?? internalMode;
  const userPicked = useRef(controlledMode === undefined && readStoredMode() !== null);

  const setMode = useCallback(
    (next: SysMode) => {
      userPicked.current = true;
      if (controlledMode === undefined) setInternalMode(next);
    },
    [controlledMode],
  );

  const toggleMode = useCallback(
    (e?: React.MouseEvent<HTMLButtonElement>) => {
      const next: SysMode = mode === "light" ? "dark" : "light";
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
      };
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!doc.startViewTransition || reduced) {
        setMode(next);
        return;
      }
      const root = document.querySelector(".theme-root");
      const apply = () => {
        root?.classList.add("sys-vt");
        flushSync(() => setMode(next));
      };
      const r = e?.currentTarget?.getBoundingClientRect();
      const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
      const y = r ? r.top + r.height / 2 : window.innerHeight / 2;
      const endR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const vt = doc.startViewTransition(apply);
      vt.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endR}px at ${x}px ${y}px)`] },
            {
              duration: 420,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
              fill: "both",
            },
          );
        })
        .catch(() => {});
      vt.finished.finally(() => root?.classList.remove("sys-vt"));
    },
    [mode, setMode],
  );

  // Sync <html> + persist.
  useEffect(() => {
    const dark = mode === "dark";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    document.documentElement.dataset.pendingMode = mode;
    /* جعل توكنات --site-* تصل إلى العناصر المُحمّلة في portal (modals, dropdowns, notifications) */
    document.documentElement.dataset.mode = mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#061227" : "#ffffff");
    if (userPicked.current) {
      try {
        window.localStorage.setItem(MODE_KEY, mode);
      } catch {
        /* private mode */
      }
    }
  }, [mode]);

  // Follow system changes until the user picks.
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq || controlledMode !== undefined) return;
    const onChange = (e: MediaQueryListEvent) => {
      if (!userPicked.current) setInternalMode(e.matches ? "dark" : "light");
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, [controlledMode]);

  // Sync direction/site props when they change.
  useEffect(() => {
    setCurrentDirection(direction);
  }, [direction]);
  useEffect(() => {
    setCurrentSite(site);
  }, [site]);

  const value: ThemeContextValue = {
    mode,
    setMode,
    toggleMode,
    direction: currentDirection,
    setDirection: setCurrentDirection,
    site: currentSite,
    setSite: setCurrentSite,
  };

  return (
    <ThemeContext.Provider value={value}>
      <DirectionProvider initialDirection={currentDirection} detectDirection={false}>
        <MantineProvider theme={sysTheme} defaultColorScheme={mode}>
          <ColorSchemeSync mode={mode} />
          <div className="theme-root" data-site={currentSite} data-mode={mode} dir={currentDirection}>
            {children}
          </div>
        </MantineProvider>
      </DirectionProvider>
    </ThemeContext.Provider>
  );
}

SysProvider.displayName = "SysProvider";