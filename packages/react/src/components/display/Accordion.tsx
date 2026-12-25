import React, { useState } from "react";
import { Icon } from "../../icons";

export interface AccordionItem { id: string; title: string; content: React.ReactNode; }
export interface AccordionProps { items: AccordionItem[]; multiple?: boolean; defaultOpen?: string[]; className?: string; }

export function Accordion({ items, multiple = false, defaultOpen = [], className }: AccordionProps) {
  const [open, setOpen] = useState<Set<string>>(new Set(defaultOpen));
  const toggle = (id: string) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else { if (!multiple) next.clear(); next.add(id); }
    return next;
  });
  return (
    <div className={`sys-accordion ${className ?? ""}`}>
      {items.map((it) => {
        const isOpen = open.has(it.id);
        return (
          <div key={it.id} className={`sys-accordion-item${isOpen ? " is-open" : ""}`}>
            <button type="button" className="sys-accordion-header" onClick={() => toggle(it.id)} aria-expanded={isOpen}>
              <span>{it.title}</span>
              <span className="sys-accordion-icon"><Icon name={isOpen ? "minus" : "plus"} size={14} /></span>
            </button>
            {isOpen && <div className="sys-accordion-body">{it.content}</div>}
          </div>
        );
      })}
    </div>
  );
}