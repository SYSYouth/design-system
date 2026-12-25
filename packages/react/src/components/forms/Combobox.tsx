import React, { useState, useMemo, useRef, useCallback, useEffect } from "react";
import { useClickOutside } from "../../hooks";

export interface ComboboxOption { value: string; label: string; }
export interface ComboboxProps { options: ComboboxOption[]; value?: string; onChange?: (v: string) => void; placeholder?: string; className?: string; }
export function Combobox({ options, value, onChange, placeholder = "ابحث…", className }: ComboboxProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())), [options, query]);
  const selected = options.find((o) => o.value === value);
  const activeItem = highlightedIndex >= 0 && highlightedIndex < filtered.length ? filtered[highlightedIndex] : null;

  const handleOpen = useCallback(() => {
    setOpen(true);
    setHighlightedIndex(filtered.findIndex((o) => o.value === value) >= 0 ? filtered.findIndex((o) => o.value === value) : 0);
  }, [filtered, value]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setHighlightedIndex(-1);
    setQuery("");
  }, []);

  // Close when clicking outside
  useClickOutside(containerRef as React.RefObject<HTMLElement>, handleClose);

  // Focus management: focus search input when opened, return to trigger when closed
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else {
      triggerRef.current?.focus();
    }
  }, [open]);

  const handleSelect = useCallback((opt: ComboboxOption) => {
    setQuery(opt.label);
    setOpen(false);
    setHighlightedIndex(-1);
    onChange?.(opt.value);
  }, [onChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleOpen();
      }
      return;
    }
    switch (e.key) {
      case "Escape":
        e.preventDefault();
        handleClose();
        break;
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        e.preventDefault();
        setHighlightedIndex(filtered.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (activeItem) handleSelect(activeItem);
        break;
    }
  }, [open, filtered, value, activeItem, handleClose, handleOpen, handleSelect]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (open && highlightedIndex >= 0) {
      const item = containerRef.current?.querySelectorAll(`[role="option"]`)[highlightedIndex];
      item?.scrollIntoView({ block: "nearest" });
    }
  }, [open, highlightedIndex]);

  return (
    <div ref={containerRef} className={`sys-combobox ${className ?? ""}`} role="combobox" aria-expanded={open} aria-haspopup="listbox" aria-controls="sys-combobox-listbox" aria-label={placeholder}>
      <button
        ref={triggerRef}
        type="button"
        className="sys-combobox-trigger"
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        aria-expanded={open}
        aria-controls="sys-combobox-listbox"
        aria-activedescendant={open && activeItem ? `sys-combobox-option-${activeItem.value}` : undefined}
      >
        {selected ? selected.label : placeholder}
      </button>
      {open && (
        <div className="sys-combobox-popover" role="listbox" id="sys-combobox-listbox" aria-label="خيارات القائمة">
          <input
            ref={inputRef}
            className="sys-combobox-search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setHighlightedIndex(0); }}
            placeholder={placeholder}
            autoFocus
            onKeyDown={handleKeyDown}
          />
          <ul className="sys-combobox-list">
            {filtered.length === 0 && (
              <li role="option" className="sys-combobox-empty" aria-disabled="true">لا نتائج</li>
            )}
            {filtered.map((o, i) => (
              <li
                key={o.value}
                role="option"
                id={`sys-combobox-option-${o.value}`}
                aria-selected={o.value === value}
                className={`sys-combobox-item${o.value === value ? " is-active" : ""}${i === highlightedIndex ? " is-highlighted" : ""}`}
                onClick={() => handleSelect(o)}
                onMouseEnter={() => setHighlightedIndex(i)}
              >
                {o.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
