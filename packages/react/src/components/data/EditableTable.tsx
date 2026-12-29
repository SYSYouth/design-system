import { translateDS } from "../../localization";
import React, { useState, useRef, useEffect } from "react";
import { Table as MTable, ScrollArea, Group, Text } from "@mantine/core";
import { Icon } from "../../icons";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { Input, Textarea, Select } from "../forms/Input";
import { Checkbox } from "../forms/Selection";

export type EditableColumn = {
  key: string;
  label: string;
  type?: "text" | "number" | "select" | "date" | "checkbox" | "textarea";
  options?: { value: string; label: string }[];
  readOnly?: boolean;
  required?: boolean;
  width?: number;
};

export type EditableRow = Record<string, any> & { id: string };

export interface EditableTableProps {
  columns: EditableColumn[];
  rows: EditableRow[];
  onChange?: (rows: EditableRow[]) => void;
  onSaveRow?: (row: EditableRow) => void | Promise<void>;
  onDeleteRow?: (id: string) => void | Promise<void>;
  onAddRow?: () => EditableRow;
  permission?: "admin" | "editor" | "viewer";
  className?: string;
  emptyText?: string;
}

const colWidth = (col: EditableColumn) => {
  if (col.width) return col.width;
  switch (col.type) {
    case "checkbox": return 90;
    case "number": return 120;
    case "date": return 160;
    case "select": return 170;
    case "textarea": return 240;
    default: return 180;
  }
};

const colMinWidth = (col: EditableColumn) => {
  switch (col.type) {
    case "checkbox": return 80;
    case "number": return 100;
    case "date": return 140;
    case "select": return 140;
    case "textarea": return 180;
    default: return 140;
  }
};

export function EditableTable({ columns, rows, onChange, onSaveRow, onDeleteRow, onAddRow, permission = "viewer", className, emptyText = "لا توجد بيانات" }: EditableTableProps) {
  const canEdit = permission === "admin" || permission === "editor";
  const canDelete = permission === "admin";
  const canAdd = permission === "admin" || permission === "editor";

  const actionWidth = canDelete ? 224 : 180;
  const actionMinWidth = canDelete ? 200 : 160;

  const [widths, setWidths] = useState<Record<string, number>>(() => {
    const w: Record<string, number> = {};
    columns.forEach((c) => { w[c.key] = colWidth(c); });
    if (canEdit) w["__actions__"] = actionWidth;
    return w;
  });

  // keep widths in sync when columns change (add missing keys, keep user overrides)
  useEffect(() => {
    setWidths((prev) => {
      const next = { ...prev };
      let changed = false;
      columns.forEach((c) => {
        if (next[c.key] == null) { next[c.key] = colWidth(c); changed = true; }
      });
      if (canEdit && next["__actions__"] == null) { next["__actions__"] = actionWidth; changed = true; }
      return changed ? next : prev;
    });
  }, [columns, canEdit, actionWidth]);

  const dragRef = useRef<{ key: string; startX: number; startW: number } | null>(null);

  const startResize = (key: string, clientX: number) => {
    const startW = widths[key] ?? (key === "__actions__" ? actionWidth : colWidth(columns.find((c) => c.key === key)!));
    dragRef.current = { key, startX: clientX, startW };
    const minW = key === "__actions__" ? actionMinWidth : (columns.find((c) => c.key === key) ? colMinWidth(columns.find((c) => c.key === key)!) : 80);

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragRef.current) return;
      const x = "touches" in e ? (e as TouchEvent).touches[0]?.clientX ?? dragRef.current.startX : (e as MouseEvent).clientX;
      const dx = x - dragRef.current.startX;
      const newW = Math.max(minW, dragRef.current.startW + dx);
      const k = dragRef.current.key;
      setWidths((prev) => ({ ...prev, [k]: newW }));
      if (e.cancelable) e.preventDefault();
    };
    const onEnd = () => {
      dragRef.current = null;
      window.removeEventListener("mousemove", onMove as any);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onMove as any);
      window.removeEventListener("touchend", onEnd);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    window.addEventListener("mousemove", onMove as any);
    window.addEventListener("mouseup", onEnd);
    window.addEventListener("touchmove", onMove as any, { passive: false });
    window.addEventListener("touchend", onEnd);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<EditableRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const startEdit = (row: EditableRow) => { setEditingId(row.id); setDraft({ ...row }); setError(null); };
  const cancelEdit = () => { setEditingId(null); setDraft(null); setError(null); };
  const updateField = (key: string, val: any) => setDraft((d) => d ? { ...d, [key]: val } : d);

  const validate = (r: EditableRow) => {
    for (const c of columns) {
      if (c.required && (r[c.key] === "" || r[c.key] === null || r[c.key] === undefined)) return `${c.label} مطلوب`;
    }
    return null;
  };

  const saveEdit = async () => {
    if (!draft) return;
    const v = validate(draft);
    if (v) { setError(v); return; }
    setSaving(true);
    try {
      await onSaveRow?.(draft);
      const next = rows.map((r) => (r.id === draft.id ? draft : r));
      onChange?.(next);
      cancelEdit();
    } catch (e: any) {
      setError(e?.message || "فشل الحفظ");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const id = deleteTarget;
    setDeleteTarget(null);
    try { await onDeleteRow?.(id); onChange?.(rows.filter((r) => r.id !== id)); } catch (e: any) { setError(e?.message || "فشل الحذف"); }
  };

  const handleAdd = () => {
    const r = onAddRow?.() ?? { id: `row-${Date.now()}`, ...Object.fromEntries(columns.map((c) => [c.key, c.type === "checkbox" ? false : ""])) };
    onChange?.([...rows, r]);
    startEdit(r);
  };

  const renderCell = (col: EditableColumn, row: EditableRow, isEditing: boolean) => {
    const value = isEditing ? (draft?.[col.key] ?? "") : row[col.key];
      if (col.readOnly || !isEditing) {
      if (col.type === "checkbox") return <span className="sys-editable-checkbox">{value ? <Icon name="check" size={14} /> : "—"}</span>;
      if (col.type === "select") {
        const opt = col.options?.find((o) => o.value === value);
        return <span className="sys-editable-text">{opt ? opt.label : (value ?? "—")}</span>;
      }
      return <span className="sys-editable-text">{value ?? "—"}</span>;
    }
    switch (col.type) {
      case "number":
        return <Input size="xs" style={{ width: "100%", minWidth: 0 }} type="number" value={value ?? ""} onChange={(e: any) => updateField(col.key, e.target.value === "" ? "" : Number(e.target.value))} />;
      case "checkbox":
        return <Checkbox size="xs" checked={!!value} onChange={(e: any) => updateField(col.key, e.currentTarget.checked)} />;
      case "select":
        return <Select size="xs" style={{ width: "100%", minWidth: 0 }} options={col.options ?? []} value={value ?? ""} onChange={(v) => updateField(col.key, v)} placeholder="— اختر —" />;
      case "date":
        return <Input size="xs" style={{ width: "100%", minWidth: 0 }} type="date" value={value ?? ""} onChange={(e: any) => updateField(col.key, e.target.value)} />;
      case "textarea":
        return <Textarea size="xs" style={{ width: "100%", minWidth: 0 }} rows={2} value={value ?? ""} onChange={(e: any) => updateField(col.key, e.target.value)} />;
      default:
        return <Input size="xs" style={{ width: "100%", minWidth: 0 }} type="text" value={value ?? ""} onChange={(e: any) => updateField(col.key, e.target.value)} />;
    }
  };

  const getW = (key: string) => widths[key] ?? (key === "__actions__" ? actionWidth : colWidth(columns.find((c) => c.key === key)!));

  return (
    <div className={`sys-editable-table ${className ?? ""}`}>
      <Group className="sys-table-toolbar" justify="space-between" p="12px" style={{ borderBottom: "1px solid var(--site-card-border)" }}>
        {canAdd && <Button type="button" size="sm" onClick={handleAdd}>+ إضافة صف</Button>}
        <Text fz="xs" c="dimmed">{permission === "viewer" ? "وضع قراءة فقط" : "وضع تحرير"}</Text>
      </Group>
      {error && <div className="sys-editable-error">{error}</div>}
      <ScrollArea>
        <MTable highlightOnHover withTableBorder withRowBorders className="sys-react-table" fz="14px" style={{ width: "100%", tableLayout: "fixed" }}>
          <MTable.Thead>
            <MTable.Tr>
              {columns.map((c) => (
                <MTable.Th key={c.key} style={{ width: getW(c.key), position: "relative", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                  <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis" }}>{c.label}</span>
                  <div
                    className="sys-col-resizer"
                    onMouseDown={(e) => { e.preventDefault(); startResize(c.key, e.clientX); }}
                    onTouchStart={(e) => { const t = e.touches[0]; if (t) startResize(c.key, t.clientX); }}
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={`تغيير عرض عمود ${c.label}`}
                  />
                </MTable.Th>
              ))}
              {canEdit && (
                <MTable.Th style={{ width: getW("__actions__"), position: "relative", overflow: "hidden", whiteSpace: "nowrap" }}>
                  <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis" }}>إجراءات</span>
                  <div
                    className="sys-col-resizer"
                    onMouseDown={(e) => { e.preventDefault(); startResize("__actions__", e.clientX); }}
                    onTouchStart={(e) => { const t = e.touches[0]; if (t) startResize("__actions__", t.clientX); }}
                    role="separator"
                    aria-orientation="vertical"
                    aria-label="تغيير عرض عمود الإجراءات"
                  />
                </MTable.Th>
              )}
            </MTable.Tr>
          </MTable.Thead>
          <MTable.Tbody>
            {rows.length === 0 && (
              <MTable.Tr>
                <MTable.Td colSpan={columns.length + (canEdit ? 1 : 0)}>
                  <Text c="dimmed" ta="center" py="md">{emptyText}</Text>
                </MTable.Td>
              </MTable.Tr>
            )}
            {rows.map((row) => {
              const isEditing = editingId === row.id;
              return (
                <MTable.Tr key={row.id} style={isEditing ? { background: "color-mix(in srgb, var(--site-accent) 6%, transparent)" } : undefined}>
                  {columns.map((c) => (
                    <MTable.Td key={c.key} style={{ width: getW(c.key), minWidth: 0, overflow: "hidden", verticalAlign: "top" }}>{renderCell(c, row, isEditing)}</MTable.Td>
                  ))}
                  {canEdit && (
                    <MTable.Td style={{ width: getW("__actions__"), minWidth: 0, overflow: "hidden", verticalAlign: "top" }}>
                      {isEditing ? (
                        <Group gap="xs" wrap="nowrap">
                          <Button type="button" size="sm" variant="primary" onClick={saveEdit} loading={saving}>{saving ? "…" : translateDS("حفظ")}</Button>
                          <Button type="button" size="sm" variant="outline" onClick={cancelEdit}>{translateDS("إلغاء")}</Button>
                        </Group>
                      ) : (
                        <Group gap="xs" wrap="nowrap">
                          <Button type="button" size="sm" variant="outline" onClick={() => startEdit(row)}>{translateDS("تعديل")}</Button>
                          {canDelete && <Button type="button" size="sm" variant="outline" danger onClick={() => setDeleteTarget(row.id)}>{translateDS("حذف")}</Button>}
                        </Group>
                      )}
                    </MTable.Td>
                  )}
                </MTable.Tr>
              );
            })}
          </MTable.Tbody>
        </MTable>
      </ScrollArea>
      <Modal open={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="تأكيد الحذف" size="sm">
        <Text>هل تريد حذف هذا الصف؟</Text>
        <Group justify="flex-end" mt="md">
          <Button type="button" size="sm" variant="outline" onClick={() => setDeleteTarget(null)}>{translateDS("إلغاء")}</Button>
          <Button type="button" size="sm" variant="primary" danger onClick={confirmDelete}>{translateDS("حذف")}</Button>
        </Group>
      </Modal>
    </div>
  );
}