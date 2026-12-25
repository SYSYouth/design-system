import React from "react";
import { Card, CardHeader, CardContent } from "../display/Card";
import { Icon } from "../../icons";

export interface MemberProps { id: string; name: string; role?: string; bio?: string; email?: string; phone?: string; avatarUrl?: string; committee?: string; points?: number; }
export function MemberProfile({ name, role, bio, email, phone, avatarUrl, committee, points }: MemberProps) {
  return (
    <Card className="sys-member-profile">
      <CardContent>
        <div className="sys-member-header">
          {avatarUrl ? <img src={avatarUrl} alt="" className="sys-avatar-lg" /> : <span className="sys-avatar-lg is-fallback">{name.slice(0,1)}</span>}
          <div>
            <div className="sys-member-name">{name}</div>
            {role && <div className="sys-member-role">{role}</div>}
            {committee && <div className="sys-muted">{committee}</div>}
          </div>
          {points !== undefined && <span className="sys-points-badge">{points} نقطة</span>}
        </div>
        {bio && <p className="sys-member-bio">{bio}</p>}
        <div className="sys-member-contact">
          {email && <div className="sys-member-contact-item"><Icon name="mail" size={14} /> {email}</div>}
          {phone && <div className="sys-member-contact-item"><Icon name="phone" size={14} /> {phone}</div>}
        </div>
      </CardContent>
    </Card>
  );
}