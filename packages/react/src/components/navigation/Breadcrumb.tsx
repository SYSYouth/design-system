import React from "react";

export interface BreadcrumbItem { label: string; to?: string; onClick?: () => void; }
export interface BreadcrumbProps { items: BreadcrumbItem[]; className?: string; LinkComponent?: React.ComponentType<{ to: string; children: React.ReactNode }>; }
export function Breadcrumb({ items, className, LinkComponent }: BreadcrumbProps) {
  return (
    <nav aria-label="breadcrumb" className={`sys-breadcrumb ${className ?? ""}`}>
      <ol>
        {items.map((it, i) => (
          <li key={i} className={i === items.length - 1 ? "is-current" : ""}>
            {it.to && i < items.length - 1 ? (
              LinkComponent ? <LinkComponent to={it.to}>{it.label}</LinkComponent> : <a href={it.to} onClick={it.onClick}>{it.label}</a>
            ) : <span>{it.label}</span>}
            {i < items.length - 1 && <span className="sys-breadcrumb-sep">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}