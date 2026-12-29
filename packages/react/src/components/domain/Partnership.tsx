import { translateDS } from "../../localization";
import React, { useState } from "react";
import { Card, CardHeader, CardContent } from "../display/Card";
import { Button } from "../ui/Button";
import { SchemaForm } from "../forms/SchemaForm";

export interface PartnershipProps { id: string; name: string; description?: string; logoUrl?: string; website?: string; onOpen?: () => void; }
export function PartnershipCard({ name, description, logoUrl, website, onOpen }: PartnershipProps) {
  return (
    <Card className="sys-partnership-card">
      <CardContent>
        <div className="sys-partnership-header">
          {logoUrl && <img src={logoUrl} alt="" className="sys-partner-logo" />}
          <div>
            <div className="sys-partner-name">{name}</div>
            {website && <a href={website} target="_blank" rel="noreferrer" className="sys-muted">{website}</a>}
          </div>
        </div>
        {description && <p className="sys-muted">{description}</p>}
        {onOpen && <Button type="button" variant="outline" size="sm" onClick={onOpen}>{translateDS("التفاصيل")}</Button>}
      </CardContent>
    </Card>
  );
}

export interface PartnershipRequestFormProps { onSubmit: (values: Record<string, any>) => void | Promise<void>; }
export function PartnershipRequestForm({ onSubmit }: PartnershipRequestFormProps) {
  return (
    <SchemaForm
      fields={[
        { type: "text", name: "orgName", label: "اسم الجهة", required: true },
        { type: "text", name: "contactName", label: "اسم المسؤول", required: true },
        { type: "email", name: "email", label: "البريد", required: true },
        { type: "tel", name: "phone", label: "الهاتف", required: true },
        { type: "text", name: "proposal", label: "مقترح الشراكة", required: true },
        { type: "textarea", name: "details", label: "تفاصيل إضافية" },
      ]}
      onSubmit={onSubmit}
      submitLabel="إرسال طلب شراكة"
    />
  );
}