import React, { useState } from "react";
import { Text } from "@mantine/core";
import { AdvancedTable, SchemaForm, RoleManager, PerformanceChart, AuditLog, ContentImporter, SettingsPage, CoursePlayer, PartnershipCard, PartnershipRequestForm, Card, CardContent, CardHeader, Grid } from "@sys/react";
import { PageHeader } from "../components/docs";

const ROWS = [
  { id: "1", name: "أحمد", role: "admin", score: 92 },
  { id: "2", name: "سارة", role: "editor", score: 78 },
  { id: "3", name: "محمود", role: "viewer", score: 65 },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card variant="default" padding="md">
      <CardHeader title={title} />
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function AdvancedComponentsPage() {
  const [rows, setRows] = useState(ROWS);
  const [imported, setImported] = useState<any[]>([]);
  return (
    <>
      <PageHeader title="مكونات متقدمة" purpose="جدول متقدم، نموذج schema، أدوار، أداء، سجل، استيراد، إعدادات، مشغل كورس، شراكات." category="Patterns" />
      <Grid columns={3} gap="md">
        <Section title="جدول متقدم">
          <AdvancedTable columns={[{ key: "name", label: "الاسم", sortable: true, filterable: true }, { key: "role", label: "الدور", sortable: true, filterable: true }, { key: "score", label: "النقاط", sortable: true }]} rows={rows} selectable pageSize={2} onBulkAction={(_a, ids) => setRows((r) => r.filter((x) => !ids.includes(x.id)))} />
        </Section>
        <Section title="نموذج Schema">
          <SchemaForm fields={[{ type: "text", name: "name", label: "الاسم", required: true }, { type: "email", name: "email", label: "البريد", required: true }, { type: "select", name: "role", label: "الدور", options: [{ value: "admin", label: "مدير" }, { value: "editor", label: "محرر" }] }]} onSubmit={(v) => console.log(v)} />
        </Section>
        <Section title="مصفوفة صلاحيات">
          <RoleManager roles={[{ id: "admin", name: "مدير", permissions: ["read", "write", "delete"] }, { id: "editor", name: "محرر", permissions: ["read", "write"] }]} allPermissions={["read", "write", "delete", "publish"]} />
        </Section>
        <Section title="أداء">
          <PerformanceChart data={[{ label: "التقنية", value: 80 }, { label: "الإعلام", value: 55 }, { label: "HR", value: 40 }]} title="أداء اللجان" />
        </Section>
        <Section title="سجل نشاط">
          <AuditLog entries={[{ id: "1", actor: "أحمد", action: "أضاف", target: "حدث", date: "2026-12-01" }, { id: "2", actor: "سارة", action: "عدّلت", target: "مقال", date: "2026-12-02" }]} />
        </Section>
        <Section title="استيراد محتوى">
          <ContentImporter onImport={setImported} />
          {imported.length > 0 && <Text fz="xs" mt="sm" component="pre" style={{ fontSize: 12, margin: 0, whiteSpace: "pre-wrap" }}>{JSON.stringify(imported.slice(0, 3), null, 2)}</Text>}
        </Section>
        <Section title="إعدادات">
          <SettingsPage initialValues={{ siteName: "SYS", theme: "light" }} onSave={(v) => console.log(v)} />
        </Section>
        <Section title="مشغل كورس">
          <CoursePlayer title="أساسيات التصميم" lessons={[{ id: "l1", title: "مقدمة", content: "<p>محتوى الدرس 1</p>" }, { id: "l2", title: "الألوان", content: "<p>محتوى الدرس 2</p>" }]} />
        </Section>
        <Section title="شراكة">
          <PartnershipCard id="p1" name="TechCo" description="شريك تقني" website="https://example.com" />
          <div style={{ marginTop: 12 }}>
            <PartnershipRequestForm onSubmit={(v) => console.log(v)} />
          </div>
        </Section>
      </Grid>
    </>
  );
}
