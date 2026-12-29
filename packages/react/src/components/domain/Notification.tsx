import { translateDS } from "../../localization";
import React, { useState } from "react";
import { Icon } from "../../icons";
import { Button } from "../ui/Button";

export interface Notification { id: string; title: string; body?: string; read?: boolean; date?: string; }
export interface NotificationBellProps { notifications: Notification[]; onRead?: (id: string) => void; className?: string; }
export function NotificationBell({ notifications, onRead, className }: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <div className={`sys-notif ${className ?? ""}`}>
      <Button type="button" variant="ghost" size="sm" onClick={() => setOpen((v) => !v)} aria-label={translateDS("الإشعارات")} style={{ position: "relative" }}>
        <Icon name="bell" size={18} />{unread > 0 && <span className="sys-notif-badge">{unread}</span>}
      </Button>
      {open && (
        <div className="sys-notif-panel">
          {notifications.length === 0 && <div className="sys-muted">{translateDS("لا إشعارات")}</div>}
          {notifications.map((n) => (
            <div key={n.id} className={`sys-notif-item${n.read ? "" : " is-unread"}`} onClick={() => onRead?.(n.id)}>
              <div className="sys-notif-title">{n.title}</div>
              {n.body && <div className="sys-notif-body">{n.body}</div>}
              {n.date && <div className="sys-notif-date">{n.date}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}