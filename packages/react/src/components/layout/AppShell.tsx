import React from "react";

export interface AppShellProps {
  header?: React.ReactNode;
  sidebar?: React.ReactNode;
  aside?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}
export function AppShell({ header, sidebar, aside, footer, children, className }: AppShellProps) {
  return (
    <div className={`sys-appshell ${className ?? ""}`}>
      {header && <header className="sys-appshell-header">{header}</header>}
      <div className="sys-appshell-body">
        {sidebar && <aside className="sys-appshell-sidebar">{sidebar}</aside>}
        <main className="sys-appshell-main">{children}</main>
        {aside && <aside className="sys-appshell-aside">{aside}</aside>}
      </div>
      {footer && <footer className="sys-appshell-footer">{footer}</footer>}
    </div>
  );
}