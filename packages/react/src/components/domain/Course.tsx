import React from "react";
import { Card, CardHeader, CardContent } from "../display/Card";
import { Icon } from "../../icons";

export interface CourseProps { id: string; title: string; instructor?: string; date?: string; duration?: string; description?: string; imageUrl?: string; onOpen?: () => void; }
export function CourseCard({ title, instructor, date, duration, description, imageUrl, onOpen }: CourseProps) {
  return (
    <Card className="sys-course-card">
      {imageUrl && <img src={imageUrl} alt="" className="sys-course-image" />}
      <CardHeader title={title} />
      <CardContent>
        <div className="sys-course-meta">
          {instructor && <span className="sys-course-meta-item"><Icon name="user" size={14} /> {instructor}</span>}
          {date && <span className="sys-course-meta-item"><Icon name="calendar" size={14} /> {date}</span>}
          {duration && <span className="sys-course-meta-item"><Icon name="clock" size={14} /> {duration}</span>}
        </div>
        {description && <p className="sys-muted">{description}</p>}
        {onOpen && <button type="button" className="sys-btn sys-btn-sm sys-btn-primary" onClick={onOpen}>الدخول</button>}
      </CardContent>
    </Card>
  );
}