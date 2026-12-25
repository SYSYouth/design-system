import React, { useState } from "react";
import { Hero } from "@sys/react";
import { Card, CardHeader, CardContent, CardFooter } from "@sys/react";
import { Button } from "@sys/react";
import { Table } from "@sys/react";
import { Notice, Badge, Chip, ChipGroup } from "@sys/react";
import type { CompetitionTrack, CompetitionStat, CompetitionRule, ProofItem, JudgingItem, QAItem, CompetitionFAQ } from "@sys/react";
import {
  ArrowLeft, FileText, Upload, Monitor, Lightbulb, Wrench,
  Megaphone, Rocket, Users, GraduationCap, MessageCircle, Globe, School, Sparkles,
} from "lucide-react";
import { compTracks, compStats, compRules, compProof, compJudging, compQa, compFaq } from "../../data/data";

interface CompetitionPageProps {
  onToast: (msg: string, kind: "ok" | "err") => void;
}

export const CompetitionPage = ({ onToast }: CompetitionPageProps) => {
  const [qaSel, setQaSel] = useState("صديق / زميل");

  return (
    <>
      <Hero
        title="مسابقة {accent}SYS للإبداع والابتكار"
        subtitle={<>مساران: <b>التكنولوجيا والابتكار</b> و<b>الأدب والفنون والإبداع</b>. اختر مسارا واحدا وأرفق إثبات ملكية العمل.</>}
        primaryCta={{ label: "قدم مشاركتك الآن", icon: <ArrowLeft />, onClick: () => onToast("نموذج التقديم — تجريبي", "ok") }}
        secondaryCta={{ label: "اقرأ الشروط الأول", icon: <FileText />, onClick: () => onToast("الشروط والأحكام — تجريبي", "ok") }}
        stats={compStats}
      />

      <section className="sys-section">
        <div className="sys-wrap">
          <h2 className="sys-h2" style={{ marginBottom: "var(--space-4)" }}>المسارات</h2>
          <div className="sys-grid sys-grid-2 sys-reveal-group">
            {compTracks.map((t, i) => (
              <Card key={t.id} variant="track" className="sys-lift sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                <CardHeader
                  icon={t.icon}
                  title={t.title}
                  subtitle={t.tag}
                />
                <CardContent>
                  <p>{t.desc}</p>
                  <div className="sys-chip-row">
                    {t.chips.map((c) => <Chip key={c} variant="default" size="sm">{c}</Chip>)}
                  </div>
                  <h4 style={{ marginTop: 18, fontSize: ".95rem" }}>التركيز في التحكيم</h4>
                  <ul className="sys-tick-list">
                    {t.criteria.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="primary"
                    block
                    onClick={() => onToast(`نموذج التقديم في ${t.id === "tech" ? "مسار التكنولوجيا" : "مسار الأدب والفنون"} — تجريبي`, "ok")}
                  >
                    قدم في {t.id === "tech" ? "مسار التكنولوجيا" : "مسار الأدب والفنون"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <h2 className="sys-h2" style={{ margin: "var(--space-8) 0 var(--space-4)" }}>شروط وأحكام المسابقة</h2>
          <div className="sys-grid sys-grid-4 sys-reveal-group">
            {compRules.map((r, i) => (
              <Card key={r.num} className="sys-lift sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                <CardHeader number={r.num} title={r.title} />
                <CardContent>
                  <p>{r.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="sys-reveal" style={{ marginTop: "var(--space-8)" }}>
            <CardHeader
              icon={<Upload size={14} />}
              title="إثبات ملكية العمل — شرط أساسي"
            />
            <CardContent>
              <p>مع كل مشاركة مطلوب دليل واضح يثبت ملكية العمل — بحد أقصى 5 ملفات، وحجم 10 ميجابايت لكل ملف.</p>
              <div className="sys-grid sys-grid-2" style={{ marginTop: 16 }}>
                {compProof.map((p) => (
                  <Card key={p.title} variant="alt" style={{ boxShadow: "none" }}>
                    <CardHeader icon={p.icon} title={p.title} />
                    <CardContent>
                      <p>{p.body}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Notice variant="warn" style={{ gridColumn: "1 / -1", marginTop: 16 }}>
                <strong>تنبيه مهم:</strong> عدم تقديم إثبات واضح للعمل من أسباب الاستبعاد المباشر من المسابقة.
              </Notice>
            </CardContent>
          </Card>

          <h2 className="sys-h2" style={{ margin: "var(--space-8) 0 var(--space-4)" }}>كيف يقيم العمل؟</h2>
          <div className="sys-grid sys-grid-4 sys-reveal-group">
            {compJudging.map((j, i) => (
              <Card key={j.title} className="sys-lift sys-center sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                <CardHeader icon={j.icon} title={j.title} />
              </Card>
            ))}
          </div>

          <Card className="sys-reveal" style={{ marginTop: "var(--space-8)" }}>
            <CardHeader title="كيف عرفت عن المسابقة؟" subtitle={<span style={{ color: "var(--danger)" }}>*</span>} />
            <CardContent>
              <ChipGroup ariaLabel="كيف عرفت عن المسابقة">
                {compQa.map((q) => (
                  <Chip
                    key={q.label}
                    variant="default"
                    icon={q.icon}
                    selected={qaSel === q.label}
                    onClick={() => setQaSel(q.label)}
                  >
                    {q.label}
                  </Chip>
                ))}
              </ChipGroup>
            </CardContent>
          </Card>

          <Card variant="default" className="sys-reveal sys-center">
            <CardHeader title="جاهز تقدم مشاركتك؟" />
            <CardContent>
              <p>الفورم 5 خطوات ومن 10 لـ 15 دقيقة، وفيه حفظ تلقائي للمسودة.</p>
            </CardContent>
            <CardFooter align="center">
              <Button variant="primary" onClick={() => onToast("نموذج المشاركة — تجريبي", "ok")}>
                افتح فورم المشاركة
              </Button>
            </CardFooter>
          </Card>

          <h2 className="sys-h2" style={{ margin: "40px 0 14px" }}>الأسئلة الشائعة</h2>
          <div className="sys-faq sys-reveal-group">
            {compFaq.map((f, i) => (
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