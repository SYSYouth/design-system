import React, { useState } from "react";
import parse from "html-react-parser";
import { Button } from "../ui/Button";
import { sanitizeHtml } from "../../utils/sanitizeHtml";

export interface Lesson { id: string; title: string; duration?: string; content?: string; }
export interface CoursePlayerProps { title: string; lessons: Lesson[]; className?: string; }
export function CoursePlayer({ title, lessons, className }: CoursePlayerProps) {
  const [active, setActive] = useState(0);
  const lesson = lessons[active];
  return (
    <div className={`sys-course-player ${className ?? ""}`}>
      <h3 className="sys-article-title">{title}</h3>
      <div className="sys-course-player-body">
        <aside className="sys-lesson-list">
          {lessons.map((l, i) => (
            <Button key={l.id} type="button" variant={i === active ? "primary" : "outline"} size="sm" onClick={() => setActive(i)} style={{ justifyContent: "flex-start", width: "100%" }}>
              <span style={{ marginInlineEnd: "var(--space-2)" }}>{i + 1}</span>
              <span>{l.title}</span>
              {l.duration && <span style={{ marginInlineStart: "auto", fontSize: "var(--text-2xs)", opacity: 0.8 }}>{l.duration}</span>}
            </Button>
          ))}
        </aside>
        <main className="sys-lesson-content">
          <h4>{lesson?.title}</h4>
          <div>{parse(sanitizeHtml(lesson?.content || "<p>لا يوجد محتوى</p>"))}</div>
        </main>
      </div>
    </div>
  );
}