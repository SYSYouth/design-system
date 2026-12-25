import React, { useState } from "react";
import { Card, CardContent, CardHeader } from "@sys/react";
import { PageHeader } from "../components/docs";
import { EditableTable, type EditableRow } from "@sys/react";

const INIT: EditableRow[] = [
  { id: "1", name: "أحمد علي", role: "محرر", active: true, score: 92 },
  { id: "2", name: "سارة محمد", role: "مشاهد", active: false, score: 78 },
];

export function EditableTablePage() {
  const [rows, setRows] = useState<EditableRow[]>(INIT);
  return (
    <>
      <PageHeader title="جدول قابل للتعديل" purpose="تحرير inline مع صلاحيات (admin/editor/viewer)." category="Patterns" />
      <Card variant="default" padding="md">
        <CardHeader title="البيانات" subtitle="انقر «تعديل» لتحرير صف inline." />
        <CardContent>
          <EditableTable
            permission="admin"
            columns={[
              { key: "name", label: "الاسم", type: "text", required: true },
              { key: "role", label: "الدور", type: "select", options: [{ value: "admin", label: "مدير" }, { value: "editor", label: "محرر" }, { value: "viewer", label: "مشاهد" }] },
              { key: "active", label: "نشط", type: "checkbox" },
              { key: "score", label: "النقاط", type: "number" },
            ]}
            rows={rows}
            onChange={setRows}
          />
        </CardContent>
      </Card>
    </>
  );
}