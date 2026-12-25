import React, { useState, useRef, useEffect } from "react";
import { Hero } from "@sys/react";
import { Card, CardHeader, CardContent, CardFooter } from "@sys/react";
import { Button } from "@sys/react";
import { Input, FormRow } from "@sys/react";
import { Select, EGYPT_GOVERNORATES } from "@sys/react";
import { Notice, Badge, Tag, Chip, ChipGroup } from "@sys/react";
import { useToast } from "@sys/react";
import type { StatItem, FAQItem } from "@sys/react";
import {
  UserPlus, Ticket, Upload, Handshake, Check, ArrowLeft,
  CheckCircle2, XCircle, Ticket as TicketIcon,
} from "lucide-react";
import { medicalStats, medicalFaq, medicalPartners } from "../../data/data";

interface MedicalPageProps {
  onToast: (msg: string, kind: "ok" | "err") => void;
}

export const MedicalPage = ({ onToast }: MedicalPageProps) => {
  const [medName, setMedName] = useState("");
  const [medEmail, setMedEmail] = useState("");
  const [medPhone, setMedPhone] = useState("");
  const [medGovernorate, setMedGovernorate] = useState("");
  const [medJob, setMedJob] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  const handleSubmit = () => {
    if (medName.trim().length < 3) {
      onToast("اكتب اسمك الكامل الأول (3 حروف على الأقل)", "err");
      nameRef.current?.focus();
      return;
    }
    if (!isValidEmail(medEmail)) {
      onToast("يرجى إدخال البريد الإلكتروني بصيغة صحيحة (مثال: name@mail.com)", "err");
      return;
    }
    onToast(`تم استلام تسجيلك يا ${medName.trim().split(" ")[0]} — كود الحضور SMD-0042`, "ok");
  };

  return (
    <>
      <Hero
        title="MEB × {accent}SYS — تسجيل الحضور"
        subtitle="سجل حضورك واستلم تذكرة QR للدخول."
        primaryCta={{ label: "سجل الآن", icon: <ArrowLeft />, onClick: handleSubmit }}
        secondaryCta={{ label: "لدي تذكرة", icon: <TicketIcon />, onClick: () => onToast("عرض التذكرة — تجريبي", "ok") }}
        stats={medicalStats}
      />

      <section className="sys-section">
        <div className="sys-wrap">
          <h2 className="sys-h2" style={{ marginBottom: "var(--space-4)" }}>
            التسجيل وتذكرة الحضور
          </h2>
          <div className="sys-grid sys-grid-2 sys-reveal-group">
            <Card className="sys-reveal">
              <CardHeader
                icon={<UserPlus size={14} />}
                title="نموذج التسجيل"
                subtitle="املأ البيانات أدناه لتسجيل حضورك"
              />
              <CardContent>
                <Input
                  ref={nameRef}
                  label="الاسم"
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  placeholder="اسمك الكامل"
                  required
                />
                <FormRow>
                  <Input
                    label="الإيميل"
                    value={medEmail}
                    onChange={(e) => setMedEmail(e.target.value)}
                    type="email"
                    required
                  />
                  <Input
                    label="رقم واتساب"
                    value={medPhone}
                    onChange={(e) => setMedPhone(e.target.value)}
                    type="tel"
                  />
                </FormRow>
                <FormRow>
                  <Select
                    label="المحافظة"
                    value={medGovernorate}
                    onChange={(v) => setMedGovernorate(v)}
                    placeholder="اختر المحافظة"
                    options={EGYPT_GOVERNORATES.map((g) => ({ value: g.value, label: g.label }))}
                  />
                  <Input
                    label="المسمى الوظيفي"
                    value={medJob}
                    onChange={(e) => setMedJob(e.target.value)}
                    placeholder="طالب / خريج"
                  />
                </FormRow>
                <Button
                  variant="primary"
                  block
                  onClick={handleSubmit}
                  rightIcon={<Check />}
                >
                  أرسل التسجيل
                </Button>
              </CardContent>
            </Card>

            <Card variant="dark" className="sys-reveal" style={{ "--stagger-i": 1 } as React.CSSProperties}>
              <CardHeader
                icon={<TicketIcon size={14} />}
                title="تذكرة الحضور"
                subtitle="التذكرة جاهزة على هاتفك — يمكن مسحها عند بوابة الدخول"
              />
              <CardContent className="sys-center">
                <div style={{
                  width: 160, height: 160, borderRadius: "var(--radius-lg)",
                  background: "rgba(147,197,253,.12)", border: "1px solid rgba(191,219,254,.25)",
                  display: "grid", placeItems: "center", margin: "16px auto"
                }}>
                  <span style={{ color: "var(--brand-300)", fontSize: ".8rem" }}>QR Code</span>
                </div>
                <div className="sys-chip-row" style={{ justifyContent: "center" }}>
                  <Badge variant="primary">SMD-0042</Badge>
                </div>
                <Button
                  variant="outline-light"
                  size="sm"
                  leftIcon={<Upload size={14} />}
                  onClick={() => onToast("رفع صورة التحويل — تجريبي", "ok")}
                  style={{ marginTop: 14 }}
                >
                  ارفع صورة التحويل
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="sys-reveal" style={{ marginTop: "var(--space-5)", "--stagger-i": 2 } as React.CSSProperties}>
            <CardHeader
              icon={<Handshake size={14} />}
              title="الجهات الرسمية والشركاء"
            />
            <CardContent>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", alignItems: "center" }}>
                {medicalPartners.map((p) => (
                  <Chip key={p} variant="default">{p}</Chip>
                ))}
              </div>
            </CardContent>
          </Card>

          <h2 className="sys-h2" style={{ margin: "36px 0 14px" }}>أسئلة متكررة</h2>
          <div className="sys-faq sys-reveal-group">
            {medicalFaq.map((f, i) => (
              <details key={i} open={i === 0} className="sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};