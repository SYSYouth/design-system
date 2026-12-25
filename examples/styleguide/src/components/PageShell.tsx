import React from "react";

export interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export const PageShell = ({ children, className = "" }: PageShellProps) => (
  <section className="sys-section">
    <div className={`sys-wrap sys-page-stack ${className}`}>{children}</div>
  </section>
);