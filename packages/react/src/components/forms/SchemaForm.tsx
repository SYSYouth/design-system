import React, { useState } from "react";
import { Input, Select, Textarea } from "./Input";
import { Button } from "../ui/Button";
import { Checkbox, Radio, RadioGroup } from "./Selection";
import { Text } from "@mantine/core";

export type FieldSchema =
  | { type: "text" | "number" | "email" | "tel" | "date" | "textarea"; name: string; label: string; required?: boolean; placeholder?: string; }
  | { type: "select"; name: string; label: string; options: { value: string; label: string }[]; required?: boolean; }
  | { type: "checkbox"; name: string; label: string; }
  | { type: "radio"; name: string; label: string; options: { value: string; label: string }[]; };

export interface SchemaFormProps { fields: FieldSchema[]; initialValues?: Record<string, any>; onSubmit: (values: Record<string, any>) => void | Promise<void>; submitLabel?: string; permission?: "admin" | "editor" | "viewer"; className?: string; }

export function SchemaForm({ fields, initialValues = {}, onSubmit, submitLabel = "حفظ", permission = "editor", className }: SchemaFormProps) {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const readOnly = permission === "viewer";

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      if ("required" in f && f.required) {
        const v = values[f.name];
        if (v === undefined || v === null || v === "" ) e[f.name] = `${f.label} مطلوب`;
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const set = (name: string, v: any) => setValues((prev) => ({ ...prev, [name]: v }));

  return (
    <form className={`sys-schema-form ${className ?? ""}`} onSubmit={async (ev) => { ev.preventDefault(); if (!validate()) return; setSaving(true); try { await onSubmit(values); } finally { setSaving(false); } }}>
      {fields.map((f) => (
        <div key={f.name} className="sys-form-row">
          {f.type === "textarea" && (
            <Textarea label={f.label} value={values[f.name] ?? ""} placeholder={f.placeholder} readOnly={readOnly} error={errors[f.name]} onChange={(e: any) => set(f.name, e.currentTarget.value)} />
          )}
          {(f.type === "text" || f.type === "email" || f.type === "tel" || f.type === "number" || f.type === "date") && (
            <Input label={f.label} type={f.type === "number" ? "number" : f.type} value={values[f.name] ?? ""} placeholder={f.placeholder} readOnly={readOnly} error={errors[f.name]} required={"required" in f && f.required} onChange={(e: any) => set(f.name, f.type === "number" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value)} />
          )}
          {f.type === "select" && (
            <Select label={f.label} options={f.options} value={values[f.name] ?? ""} disabled={readOnly} placeholder="— اختر —" error={errors[f.name]} onChange={(v) => set(f.name, v)} />
          )}
          {f.type === "checkbox" && (
            <Checkbox label={f.label} checked={!!values[f.name]} disabled={readOnly} onChange={(e) => set(f.name, e.currentTarget.checked)} />
          )}
          {f.type === "radio" && (
            <div className="sys-radio-group">
              <Text fz="sm" fw={600} mb={4}>{f.label}</Text>
              <RadioGroup name={f.name} value={values[f.name] ?? ""} onChange={(v) => set(f.name, v)} orientation="horizontal">
                {f.options.map((o) => (
                  <Radio key={o.value} value={o.value} label={o.label} disabled={readOnly} />
                ))}
              </RadioGroup>
            </div>
          )}
        </div>
      ))}
      {!readOnly && (
        <div className="sys-form-footer">
          <Button type="submit" variant="primary" loading={saving}>{saving ? "…" : submitLabel}</Button>
        </div>
      )}
    </form>
  );
}