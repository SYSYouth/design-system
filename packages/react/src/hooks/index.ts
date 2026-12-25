import { useState, useEffect, useCallback } from "react";
import type { ToastMsg } from "../types";
import { useTheme } from "../theme-context";

export function useToast() {
  const [toast, setToast] = useState<ToastMsg | null>(null);

  const showToast = useCallback((msg: string, kind: "ok" | "err") => {
    setToast({ msg, kind });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  return { toast, showToast, hideToast };
}

export function useScrollThreshold(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

/**
 * الوضع الفاتح/الداكن من المصدر الوحيد <SysProvider>.
 * ملاحظة: يجب استخدام useMode داخل SysProvider.
 */
export function useMode() {
  return useTheme();
}

function useRevealOnMount(dependency: unknown) {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".sys-reveal, .sys-reveal-group"));
    els.forEach((el) => el.classList.remove("is-in"));

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const inView = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight - 36 && r.bottom > 0;
    };
    els.forEach((el) => {
      if (inView(el)) el.classList.add("is-in");
    });
    root.dataset.reveal = "on";

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );
    els.forEach((el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    });

    const revealFocused = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest?.(".sys-reveal, .sys-reveal-group") as HTMLElement | null;
      el?.classList.add("is-in");
    };
    document.addEventListener("focusin", revealFocused);

    return () => {
      io.disconnect();
      document.removeEventListener("focusin", revealFocused);
      delete root.dataset.reveal;
    };
  }, [dependency]);
}

export function useReveal() {
  useRevealOnMount(undefined);
}

export function useStaggeredReveal(dependency: unknown) {
  useRevealOnMount(dependency);
}
// ---- Additional hooks (Mantine parity subset) ----
import { useEffect as _ue, useState as _us, useCallback as _uc, useRef as _ur } from "react";

export function useDisclosure(initial = false) {
  const [opened, setOpened] = _us(initial);
  const open = _uc(() => setOpened(true), []);
  const close = _uc(() => setOpened(false), []);
  const toggle = _uc(() => setOpened((v) => !v), []);
  return [opened, { open, close, toggle }] as const;
}

export function useToggle(initial = false) {
  const [v, setV] = _us(initial);
  const toggle = _uc(() => setV((x) => !x), []);
  return [v, toggle] as const;
}

export function useCounter(initial = 0, { min, max }: { min?: number; max?: number } = {}) {
  const [v, setV] = _us(initial);
  const inc = _uc(() => setV((x) => (max !== undefined ? Math.min(max, x + 1) : x + 1)), [max]);
  const dec = _uc(() => setV((x) => (min !== undefined ? Math.max(min, x - 1) : x - 1)), [min]);
  const set = _uc((n: number) => setV(() => (min !== undefined ? Math.max(min, n) : n)), [min]);
  const reset = _uc(() => setV(initial), [initial]);
  return { value: v, increment: inc, decrement: dec, set, reset };
}

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = _us(value);
  _ue(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function useLocalStorage<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void] {
  const [val, setVal] = _us<T>(() => {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : initial; } catch { return initial; }
  });
  const set = _uc((v: T | ((p: T) => T)) => {
    setVal((prev) => {
      const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [val, set];
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = _us(false);
  _ue(() => {
    const mql = window.matchMedia(query);
    const handler = () => setMatches(mql.matches);
    handler();
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

export function useClipboard(timeout = 2000) {
  const [copied, setCopied] = _us(false);
  const copy = _uc(async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), timeout); return true; } catch { setCopied(false); return false; }
  }, [timeout]);
  return { copied, copy };
}

export function useClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
  _ue(() => {
    const listener = (e: MouseEvent) => { if (!ref.current || ref.current.contains(e.target as Node)) return; handler(); };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

export function useInterval(callback: () => void, delay: number | null) {
  const saved = _ur(callback);
  _ue(() => { saved.current = callback; }, [callback]);
  _ue(() => {
    if (delay === null) return;
    const id = setInterval(() => saved.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

