import React from "react";

export interface AuditEntry { id: string; actor: string; action: string; target?: string; date: string; }
export interface AuditLogProps { entries: AuditEntry[]; className?: string; }
export function AuditLog({ entries, className }: AuditLogProps) {
  return (
    <div className={`sys-audit-log ${className ?? ""}`}>
      <ul className="sys-activity-feed">
        {entries.map((e) => (
          <li key={e.id} className="sys-activity-item">
            <span className="sys-activity-actor">{e.actor}</span>
            <span className="sys-activity-action">{e.action}</span>
            {e.target && <span className="sys-activity-target">{e.target}</span>}
            <span className="sys-activity-date">{e.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}