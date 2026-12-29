import { translateDS } from "../../localization";
import React from "react";
import { Card, CardHeader, CardContent } from "../display/Card";

export interface CommitteeProps { id: string; name: string; description?: string; duties?: string[]; membersCount?: number; onOpen?: () => void; }
export function CommitteeCard({ name, description, duties = [], membersCount, onOpen }: CommitteeProps) {
  return (
    <Card className="sys-committee-card">
      <CardHeader title={name} />
      <CardContent>
        {description && <p className="sys-muted">{description}</p>}
        {duties.length > 0 && <ul className="sys-duty-list">{duties.map((d, i) => <li key={i}>{d}</li>)}</ul>}
        <div className="sys-committee-meta">
          {membersCount !== undefined && <span>الأعضاء: {membersCount}</span>}
          {onOpen && <button type="button" className="sys-btn sys-btn-sm" onClick={onOpen}>{translateDS("عرض")}</button>}
        </div>
      </CardContent>
    </Card>
  );
}