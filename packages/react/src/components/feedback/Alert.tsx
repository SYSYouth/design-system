import { translateDS } from "../../localization";
import React from "react";
import { Icon } from "../../icons";

export interface AlertProps { type?: "info" | "success" | "warning" | "error"; title?: string; children: React.ReactNode; closable?: boolean; onClose?: () => void; className?: string; }
export function Alert({ type = "info", title, children, closable, onClose, className }: AlertProps) {
  return (
    <div className={`sys-alert is-${type} ${className ?? ""}`} role="alert">
      <div className="sys-alert-body">
        {title && <div className="sys-alert-title">{title}</div>}
        <div>{children}</div>
      </div>
      {closable && <button type="button" className="sys-alert-close" onClick={onClose} aria-label={translateDS("إغلاق")}><Icon name="x" size={16} /></button>}
    </div>
  );
}

export interface ResultProps { status?: "success" | "error" | "warning" | "info" | "404" | "403" | "500"; title: string; subTitle?: string; extra?: React.ReactNode; className?: string; }
export function Result({ status = "info", title, subTitle, extra, className }: ResultProps) {
  const iconName = status === "success" ? "check-circle-2" : status === "error" || status === "403" || status === "404" || status === "500" ? "x-circle" : status === "warning" ? "alert-triangle" : "info";
  return (
    <div className={`sys-result is-${status} ${className ?? ""}`}>
      <div className="sys-result-icon"><Icon name={iconName as any} size={40} /></div>
      <h1 className="sys-result-title">{title}</h1>
      {subTitle && <div className="sys-result-sub">{subTitle}</div>}
      {extra && <div className="sys-result-extra">{extra}</div>}
    </div>
  );
}