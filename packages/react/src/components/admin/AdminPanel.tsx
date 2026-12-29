import { translateDS } from "../../localization";
import React, { useState } from "react";
import { EditableTable, type EditableColumn, type EditableRow } from "../data/EditableTable";
import { Button } from "../ui/Button";
import { Combobox } from "../forms/Combobox";
import { toast } from "../../notifications";

type Tab = "tasks" | "bonuses" | "warnings" | "users" | "mentions";

export interface AdminUser { id: string; name: string; role: "admin" | "editor" | "viewer"; avatarUrl?: string; }

export interface AdminPanelProps {
  permission?: "admin" | "editor" | "viewer";
  users?: AdminUser[];
  initialTasks?: EditableRow[];
  initialBonuses?: EditableRow[];
  initialWarnings?: EditableRow[];
  onTaskChange?: (rows: EditableRow[]) => void;
  onBonusChange?: (rows: EditableRow[]) => void;
  onWarningChange?: (rows: EditableRow[]) => void;
  className?: string;
}

const TASK_COLS: EditableColumn[] = [
  { key: "title", label: "المهمة", type: "text", required: true },
  { key: "assignee", label: "المسؤول", type: "select", options: [] },
  { key: "priority", label: "الأولوية", type: "select", options: [{value:"low",label:"منخفضة"},{value:"med",label:"متوسطة"},{value:"high",label:"عالية"}] },
  { key: "status", label: "الحالة", type: "select", options: [{value:"todo",label:"قيد الانتظار"},{value:"doing",label:"قيد التنفيذ"},{value:"done",label:"منجزة"}] },
  { key: "due", label: "الاستحقاق", type: "date" },
];

const BONUS_COLS: EditableColumn[] = [
  { key: "recipient", label: "المستفيد", type: "select", options: [], required: true },
  { key: "amount", label: "المبلغ/النقاط", type: "number", required: true },
  { key: "reason", label: "السبب", type: "text", required: true },
  { key: "date", label: "التاريخ", type: "date" },
];

const WARN_COLS: EditableColumn[] = [
  { key: "target", label: "المستهدف", type: "text", required: true },
  { key: "level", label: "المستوى", type: "select", options: [{value:"info",label:"معلومة"},{value:"warn",label:"تحذير"},{value:"block",label:"حظر"}] },
  { key: "message", label: "الرسالة", type: "textarea", required: true },
  { key: "active", label: "نشط", type: "checkbox" },
];

export function AdminPanel({ permission = "viewer", users = [], initialTasks = [], initialBonuses = [], initialWarnings = [], onTaskChange, onBonusChange, onWarningChange, className }: AdminPanelProps) {
  const [tab, setTab] = useState<Tab>("tasks");
  const [tasks, setTasks] = useState<EditableRow[]>(initialTasks);
  const [bonuses, setBonuses] = useState<EditableRow[]>(initialBonuses);
  const [warnings, setWarnings] = useState<EditableRow[]>(initialWarnings);
  const [mentions, setMentions] = useState<{ id: string; name: string; createdAt: string }[]>([]);

  const isAdmin = permission === "admin";
  const userOptions = users.map((u) => ({ value: u.id, label: u.name }));
  const taskCols = TASK_COLS.map((c) => c.key === "assignee" ? { ...c, options: userOptions } : c);
  const bonusCols = BONUS_COLS.map((c) => c.key === "recipient" ? { ...c, options: userOptions } : c);

  const tabs: { id: Tab; label: string }[] = [
    { id: "tasks", label: "المهام" },
    { id: "bonuses", label: "البونص" },
    { id: "warnings", label: "التحذيرات" },
    { id: "users", label: "المستخدمون" },
    { id: "mentions", label: "المنشن" },
  ];

  return (
    <div className={`sys-admin-panel ${className ?? ""}`}>
      <div className="sys-admin-tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            className={`sys-admin-tab${tab === t.id ? " is-active" : ""}`}
            onClick={() => setTab(t.id)}
            aria-selected={tab === t.id}
            aria-controls={`sys-admin-panel-${t.id}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="sys-admin-body">
        {tab === "tasks" && (
          <div role="tabpanel" id="sys-admin-panel-tasks" aria-label={translateDS("المهام")}>
            <EditableTable
              columns={taskCols}
              rows={tasks}
              permission={permission}
              onChange={(r) => { setTasks(r); onTaskChange?.(r); }}
              onAddRow={() => ({ id: `task-${Date.now()}`, title: "", assignee: "", priority: "med", status: "todo", due: "" })}
              onSaveRow={async (row) => { toast.success({ message: "تم حفظ المهمة" }); }}
              onDeleteRow={async (id) => { toast.success({ message: "تم حذف المهمة" }); }}
            />
          </div>
        )}
        {tab === "bonuses" && (
          <div role="tabpanel" id="sys-admin-panel-bonuses" aria-label={translateDS("البونص")}>
            <EditableTable
              columns={bonusCols}
              rows={bonuses}
              permission={permission}
              onChange={(r) => { setBonuses(r); onBonusChange?.(r); }}
              onAddRow={() => ({ id: `bonus-${Date.now()}`, recipient: "", amount: 0, reason: "", date: "" })}
              onSaveRow={async () => { toast.success({ message: "تم حفظ البونص" }); }}
              onDeleteRow={async () => { toast.success({ message: "تم حذف البونص" }); }}
            />
          </div>
        )}
        {tab === "warnings" && (
          <div role="tabpanel" id="sys-admin-panel-warnings" aria-label={translateDS("التحذيرات")}>
            <EditableTable
              columns={WARN_COLS}
              rows={warnings}
              permission={permission}
              onChange={(r) => { setWarnings(r); onWarningChange?.(r); }}
              onAddRow={() => ({ id: `warn-${Date.now()}`, target: "", level: "warn", message: "", active: true })}
              onSaveRow={async () => { toast.success({ message: "تم حفظ التحذير" }); }}
              onDeleteRow={async () => { toast.success({ message: "تم حذف التحذير" }); }}
            />
          </div>
        )}
        {tab === "users" && (
          <div role="tabpanel" id="sys-admin-panel-users" aria-label={translateDS("المستخدمون")}>
            <div className="sys-admin-users">
              {users.length === 0 && <div className="sys-muted">لا مستخدمون</div>}
              {users.map((u) => (
                <div key={u.id} className="sys-admin-user-row">
                  {u.avatarUrl ? <img src={u.avatarUrl} alt="" className="sys-avatar" /> : <span className="sys-avatar is-fallback">{u.name.slice(0,1)}</span>}
                  <span className="sys-admin-user-name">{u.name}</span>
                  <span className={`sys-role-pill is-${u.role}`}>{u.role === "admin" ? "مدير" : u.role === "editor" ? "محرر" : "مشاهد"}</span>
                  {isAdmin && <Button type="button" size="sm" variant="outline">تغيير دور</Button>}
                </div>
              ))}
              {isAdmin && <Button type="button" size="sm" variant="primary" style={{ marginTop: "var(--space-2)" }}>+ إضافة مستخدم / منشن</Button>}
            </div>
          </div>
        )}
        {tab === "mentions" && (
          <div role="tabpanel" id="sys-admin-panel-mentions" aria-label="المنشن">
            <div className="sys-admin-mentions">
              <p className="sys-muted">منشن (ghost) accounts — تُنشأ من محرر المقال (@اسم). تظهر هنا للإدارة.</p>
              {mentions.length === 0 && <p className="sys-muted">لا توجد منشنات بعد.</p>}
              <ul className="sys-mentions-list">
                {mentions.map((m) => (
                  <li key={m.id} className="sys-mentions-item">
                    <span className="sys-mentions-name">{m.name}</span>
                    <span className="sys-mentions-id">@{m.id}</span>
                    <span className="sys-muted" style={{ fontSize: "var(--text-xs)" }}>{m.createdAt}</span>
                  </li>
                ))}
              </ul>
              {isAdmin && (
                <div className="sys-footer-actions" style={{ marginTop: "var(--space-3)" }}>
                  <Combobox
                    options={userOptions}
                    placeholder="ابحث عن مستخدم للمنشن…"
                    onChange={(v) => { if (v) { setMentions(prev => [...prev, { id: v, name: users.find(u => u.id === v)!.name, createdAt: new Date().toISOString().slice(0, 10) }]); } }}
                  />
                  <Button type="button" size="sm" variant="outline">+ إنشاء منشن يدويًا</Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {/* Bottom navigation bar for mobile */}
      <nav className="sys-admin-bottom-nav" role="tablist" aria-label="التنقل السفلي">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            className={`sys-admin-bottom-tab${tab === t.id ? " is-active" : ""}`}
            onClick={() => setTab(t.id)}
            aria-selected={tab === t.id}
            aria-controls={`sys-admin-panel-${t.id}`}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}