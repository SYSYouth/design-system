import { translateDS } from "../../localization";
import React from "react";
import { Icon } from "../../icons";
import { Button } from "../ui/Button";

export interface Task { id: string; title: string; assignee?: string; priority?: "low" | "med" | "high"; points?: number; status: "todo" | "doing" | "done"; }
export interface TaskBoardProps { tasks: Task[]; onChange?: (tasks: Task[]) => void; className?: string; }
const COLS: { key: Task["status"]; label: string }[] = [{ key: "todo", label: "قيد الانتظار" }, { key: "doing", label: "قيد التنفيذ" }, { key: "done", label: "منجزة" }];

export function TaskBoard({ tasks, onChange, className }: TaskBoardProps) {
  const move = (id: string, status: Task["status"]) => onChange?.(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  return (
    <div className={`sys-taskboard ${className ?? ""}`}>
      {COLS.map((col) => (
        <div key={col.key} className="sys-taskboard-col">
          <div className="sys-taskboard-col-title">{col.label} ({tasks.filter((t) => t.status === col.key).length})</div>
          {tasks.filter((t) => t.status === col.key).length === 0 && (
            <div className="sys-task-empty">لا توجد مهام</div>
          )}
          {tasks.filter((t) => t.status === col.key).map((t) => (
            <div key={t.id} className="sys-task-card">
              <div className="sys-task-title">{t.title}</div>
              <div className="sys-task-meta">
                {t.assignee && <span>{t.assignee}</span>}
                {t.points !== undefined && <span className="sys-points-badge">{t.points}pts</span>}
                <span className={`sys-priority is-${t.priority || "med"}`}>{t.priority === "high" ? translateDS("عالية") : t.priority === "low" ? translateDS("منخفضة") : translateDS("متوسطة")}</span>
              </div>
              <div className="sys-task-actions">
                {col.key !== "todo" && <Button type="button" size="xs" variant="outline" onClick={() => move(t.id, col.key === "doing" ? "todo" : "doing")} aria-label="نقل للعمود السابق"><Icon name="arrow-right" size={14} /></Button>}
                {col.key !== "done" && <Button type="button" size="xs" variant="outline" onClick={() => move(t.id, col.key === "todo" ? "doing" : "done")} aria-label="نقل للعمود التالي"><Icon name="arrow-left" size={14} /></Button>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}