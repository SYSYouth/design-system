import { translateDS } from "../../localization";
import React from "react";
import { Card, CardHeader, CardContent } from "../display/Card";
import { Icon } from "../../icons";

export interface EventProps { id: string; title: string; date?: string; location?: string; description?: string; imageUrl?: string; status?: "upcoming" | "ongoing" | "done"; onOpen?: () => void; }
export function EventCard({ title, date, location, description, imageUrl, status = "upcoming", onOpen }: EventProps) {
  return (
    <Card className="sys-event-card">
      {imageUrl && <img src={imageUrl} alt="" className="sys-event-image" />}
      <CardHeader title={title} />
      <CardContent>
        <div className="sys-event-meta">
          {date && <span className="sys-event-meta-item"><Icon name="calendar" size={14} /> {date}</span>}
          {location && <span className="sys-event-meta-item"><Icon name="map-pin" size={14} /> {location}</span>}
          <span className={`sys-status-pill is-${status === "done" ? "archived" : status === "ongoing" ? "published" : "draft"}`}>{status === "upcoming" ? "قادم" : status === "ongoing" ? "جارٍ" : "منتهٍ"}</span>
        </div>
        {description && <p className="sys-muted">{description}</p>}
        {onOpen && <button type="button" className="sys-btn sys-btn-sm" onClick={onOpen}>{translateDS("التفاصيل")}</button>}
      </CardContent>
    </Card>
  );
}