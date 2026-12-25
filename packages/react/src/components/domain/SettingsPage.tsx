import React, { useState } from "react";
import { SchemaForm } from "../forms/SchemaForm";

export interface SettingsPageProps { initialValues?: Record<string, any>; onSave?: (v: Record<string, any>) => void; className?: string; }
export function SettingsPage({ initialValues, onSave, className }: SettingsPageProps) {
  return (
    <div className={`sys-settings ${className ?? ""}`}>
      <SchemaForm
        fields={[
          { type: "text", name: "siteName", label: "اسم الموقع", required: true },
          { type: "textarea", name: "description", label: "الوصف" },
          { type: "select", name: "theme", label: "السمة", options: [{ value: "light", label: "فاتح" }, { value: "dark", label: "داكن" }, { value: "auto", label: "تلقائي" }] },
          { type: "text", name: "contactEmail", label: "بريد التواصل" },
        ]}
        initialValues={initialValues}
        onSubmit={onSave || (() => {})}
        submitLabel="حفظ الإعدادات"
      />
    </div>
  );
}