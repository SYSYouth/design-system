import React from "react";
import { PageHeader } from "../components/docs";
import { AdminPanel, Card, CardContent, CardHeader } from "@sys/react";

export function AdminPanelPage() {
  return (
    <>
      <PageHeader title="لوحة الإدارة" purpose="مهام، بونص، تحذيرات، مستخدمون، منشن." category="Patterns" />
      <Card variant="default" padding="md">
        <CardHeader title="لوحة الإدارة" subtitle="تبويبات: المهام، البونص، التحذيرات، المستخدمون، المنشن." />
        <CardContent>
          <AdminPanel
            permission="admin"
            users={[
              { id: "u1", name: "أحمد علي", role: "admin" },
              { id: "u2", name: "سارة محمد", role: "editor" },
              { id: "u3", name: "محمود حسن", role: "viewer" },
            ]}
            initialTasks={[{ id: "t1", title: "مراجعة المقال", assignee: "u2", priority: "high", status: "todo", due: "2026-12-10" }]}
            initialBonuses={[{ id: "b1", recipient: "أحمد علي", amount: 100, reason: "إنجاز", date: "2026-12-01" }]}
            initialWarnings={[{ id: "w1", target: "محمود حسن", level: "warn", message: "تأخر في التسليم", active: true }]}
          />
        </CardContent>
      </Card>
    </>
  );
}