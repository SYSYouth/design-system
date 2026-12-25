import React, { useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@sys/react";
import { Button } from "@sys/react";
import { Table } from "@sys/react";
import { Badge, Tag, Chip, ChipGroup, Notice, Toast } from "@sys/react";
import { Grid, Section, Container } from "@sys/react";
import { Input, FormRow } from "@sys/react";
import { useToast } from "@sys/react";
import ShowcasePage from "../ShowcasePage";
import type { ArchitectureLayer, ComponentAPI, IconSize, BrandSwatch, TypeScaleItem, SpacingStep, RadiusItem, ElevationItem, DurationItem, ZIndexItem } from "@sys/react";
import {
  Layers, Sparkles, CircleDot, MousePointerClick, Gem, Type, Ruler,
  Table as TableIcon, Check, AlertTriangle, Moon, Sun, ArrowLeft,
  FileText, CheckCircle2, XCircle, Code2, PenLine, Lightbulb, Wrench,
  Megaphone, Rocket, Image as ImageIcon, Monitor, Bell,
  Users, GraduationCap, MessageCircle, Globe, School, Goal, Target,
  Upload, Handshake, Newspaper, Trophy,
} from "lucide-react";
import {
  architecture, componentApi, iconSizes, rulesList,
  brandSwatches, typeScale, spacingSteps, radiiL, elevations, durationsL, zIndexes, iconSet,
} from "../../data/data";

export const SystemPage = () => {
  const { toast, showToast, hideToast } = useToast();
  const [qaSel, setQaSel] = useState("صديق / زميل");

  const copyTok = (t: string) => {
    try {
      navigator.clipboard?.writeText(t);
      showToast(`تم نسخ ${t}`, "ok");
    } catch { }
  };

  return (
    <main className="sys-page">
      <Section background="accent">
        <Container>
          <div className="sys-hero-head">
            <h1 className="sys-h1">
              SYS <span style={{ color: "var(--site-eyebrow-fg)" }}>Design System</span>
            </h1>
            <p className="sys-lead">
              الديزاين سيستم هو المنتج. طبقة واحدة، هوية لونية واحدة.
            </p>
            <div className="sys-chip-row">
              {["foundations.css", "themes.css", "components.css"].map((f) => (
                <Tag key={f} variant="default" style={{ direction: "ltr" }}>{f}</Tag>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Layers /></div>
              <div>
                <h2 className="sys-h2">المعمار · 3 طبقات</h2>
                <p className="sys-help" style={{ margin: 0 }}>الأساس يغذي الثيمات، والثيمات تغذي المكونات — لا مكون يعرف لونا نهائيا</p>
              </div>
            </div>
            <Grid columns={3} gap="md" style={{ marginTop: 16 }}>
              {architecture.map((a, i) => (
                <Card key={a.file} className="sys-lift sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                  <CardHeader icon={a.icon} title={a.title} subtitle={a.file} />
                  <CardContent>
                    <p>{a.body}</p>
                  </CardContent>
                </Card>
              ))}
            </Grid>
            <Notice variant="info" style={{ marginTop: 14 }}>
              <AlertTriangle />
              <div><strong>القاعدة الذهبية:</strong> الثابت عبر السياقات الثلاثة = الألوان، السلوك، الحركة، الزوايا، الظلال، المسافات، الخط. اللي بيتغير هو المحتوى والشخصية فقط. لو تعديل صفحة اضطرك تغير توكن أو سلوك مكون — الخطأ في الطبقة مش في الصفحة.</div>
            </Notice>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><MousePointerClick /></div>
              <div>
                <h2 className="sys-h2">قاعدة التفاعل الواحدة · One interaction spec</h2>
                <p className="sys-help" style={{ margin: 0 }}>كل عنصر تفاعلي في النظام يتحرك بنفس المواصفات بالضبط — اللون وحده ما يفرق</p>
              </div>
            </div>
            <Grid columns={2} gap="md" style={{ marginTop: 16 }}>
              <Card>
                <ul className="sys-tick-list">
                  <li>hover: translateY(-1px)</li>
                  <li>press: scale(.97)</li>
                  <li>focus-visible: ring بلون الـ accent وحده</li>
                  <li>توقيت واحد: var(--dur-2) 180ms · var(--ease-standard)</li>
                  <li>الأيقونة جوه الزر تتحرك معاه ككتلة واحدة</li>
                </ul>
              </Card>
              <Card variant="alt">
                <p className="sys-help" style={{ marginTop: 0 }}>جربها — نفس المواصفات للجميع:</p>
                <div className="sys-chip-row">
                  <Button variant="primary">أساسي</Button>
                  <Button variant="outline">محدد بحدود</Button>
                  <Button variant="ghost">شفاف</Button>
                </div>
                <div className="sys-code-box" style={{ marginTop: 14, fontSize: ".78rem", padding: "10px 14px" }}>
                  hover translateY(-1px) · active scale(.97) · transition 180ms cubic-bezier(.4, 0, .2, 1)
                </div>
              </Card>
            </Grid>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Layers /></div>
              <div>
                <h2 className="sys-h2">الأساس · الألوان</h2>
                <p className="sys-help" style={{ margin: 0 }}>اضغط أي توكن لنسخه — السلم كله محايد ويعاد تلوينه في themes.css</p>
              </div>
            </div>
            {brandSwatches.map((s) => (
              <div key={s.name} style={{ marginBlock: "14px" }}>
                <p style={{ fontWeight: 700, marginBottom: 8 }}>{s.name}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(92px, 1fr))", gap: 8 }}>
                  {s.sw.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => copyTok(`--${n}`)}
                      title={`اضغط لنسخ --${n}`}
                      style={{
                        padding: 0, overflow: "hidden", boxShadow: "var(--elev-1)", cursor: "pointer",
                        border: "1px solid var(--site-card-border)", borderRadius: "var(--radius-md)",
                        background: "var(--site-card)", font: "inherit",
                      }}
                    >
                      <span style={{ display: "block", height: 54, background: `var(--${n})`, borderBottom: "1px solid var(--site-card-border)" }} />
                      <span style={{ display: "block", padding: "6px 10px", fontSize: "var(--text-2xs)", fontWeight: 700, direction: "ltr", color: "var(--site-ink, inherit)" }}>{`--${n}`}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <Card style={{ marginTop: 10 }}>
              <div className="sys-chip-row">
                {[
                  ["--ok", "نجاح #009767"],
                  ["--warn", "تحذير #b75000"],
                  ["--danger", "خطأ #dc2626"],
                ].map(([tok, label]) => (
                  <Chip key={tok} variant="default" icon={<span style={{ width: 10, height: 10, borderRadius: "var(--radius-full)", background: `var(${tok})`, display: "inline-block" }} />}>
                    {label}
                  </Chip>
                ))}
              </div>
            </Card>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Type /></div>
              <div>
                <h2 className="sys-h2">الأساس · الخط والمسافات</h2>
                <p className="sys-help" style={{ margin: 0 }}>Cairo · سلم أنواع واحد · شبكة 4pt — وبدون letter-spacing على نص عربي</p>
              </div>
            </div>
            <Card style={{ marginTop: 16 }}>
              {typeScale.map(({ token: tok, sample, note }) => (
                <div key={tok} style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "baseline", paddingBlock: 8, borderBottom: "1px dashed var(--site-card-border)" }}>
                  <button
                    type="button"
                    onClick={() => copyTok(`var(${tok})`)}
                    title={`اضغط لنسخ var(${tok})`}
                    style={{ minWidth: 120, background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit", textAlign: "start" }}
                  >
                    <code style={{ fontSize: "var(--text-2xs)", color: "var(--site-muted)", direction: "ltr" }}>{`var(${tok})`}</code>
                  </button>
                  <strong style={{ fontSize: `var(${tok})` }}>{sample}</strong>
                  <Chip variant="default" size="sm">{note}</Chip>
                </div>
              ))}
            </Card>
            <Card style={{ marginTop: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "8px 20px" }}>
                {spacingSteps.map(({ token: s, value: val }) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <code style={{ fontSize: "var(--text-2xs)", color: "var(--site-muted)", direction: "ltr", minWidth: 78 }}>{s}</code>
                    <span style={{ width: `var(${s})`, height: 10, borderRadius: "var(--radius-full)", background: "var(--site-accent)", opacity: .85, display: "inline-block" }} />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Ruler /></div>
              <div>
                <h2 className="sys-h2">الأساس · زوايا · ظلال · حركة · z-index</h2>
                <p className="sys-help" style={{ margin: 0 }}>كلها توكنات — لا قيم عينية داخل المكونات</p>
              </div>
            </div>
            <Grid columns={4} gap="md" style={{ marginTop: 16 }}>
              {radiiL.map(({ token: tok, value: val, usage }) => (
                <Card key={tok} variant="alt" style={{ borderRadius: val }}>
                  <code style={{ fontSize: "var(--text-2xs)", direction: "ltr" }}>{tok} · {val}</code>
                  <p className="sys-help" style={{ margin: 0 }}>{usage}</p>
                </Card>
              ))}
            </Grid>
            <Grid columns={4} gap="md" style={{ marginTop: 12 }}>
              {elevations.map(({ token: tok, value: val }) => (
                <Card key={tok} className="sys-center" style={{ boxShadow: val }}>
                  <code style={{ fontSize: "var(--text-2xs)", direction: "ltr" }}>{`--${tok}`}</code>
                </Card>
              ))}
            </Grid>
            <Grid columns={2} gap="md" style={{ marginTop: 12 }}>
              <Card>
                <p style={{ fontWeight: 700, margin: 0 }}>الحركة · Motion</p>
                <div className="sys-chip-row" style={{ marginTop: 8 }}>
                  {durationsL.map(({ token: tok, value: val }) => (
                    <Chip key={tok} variant="default" size="sm">{tok} · {val}</Chip>
                  ))}
                </div>
                <div className="sys-chip-row" style={{ marginTop: 8 }}>
                  {["--ease-standard", "--ease-decel", "--ease-spring"].map((e) => (
                    <Chip key={e} variant="default" size="sm" style={{ direction: "ltr" }}>{e}</Chip>
                  ))}
                </div>
                <p className="sys-help">ندعم prefers-reduced-motion: الأنيميشن يتراجع لحالة ثابتة من غير حركة زائدة.</p>
              </Card>
              <Card>
                <p style={{ fontWeight: 700, margin: 0 }}>سلم z-index</p>
                <div className="sys-chip-row" style={{ marginTop: 8 }}>
                  {zIndexes.map(({ token: tok, value: val }) => (
                    <Chip key={tok} variant="default" size="sm" style={{ direction: "ltr" }}>{tok} · {val}</Chip>
                  ))}
                </div>
                <p className="sys-help">كل طبقة تعرف مكانها بالتوكن — لا سباق قيم بين الطبقات.</p>
              </Card>
            </Grid>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><CircleDot /></div>
              <div>
                <h2 className="sys-h2">المكونات · API موحدة</h2>
                <p className="sys-help" style={{ margin: 0 }}>{"sys-<name> + <variant> + is-<state> — نفس العقد لكل المكونات"}</p>
              </div>
            </div>
            <div className="sys-table-wrap sys-reveal" style={{ marginTop: 16 }}>
              <Table
                columns={[
                  { key: "name", header: "المكون", render: (row: ComponentAPI) => <strong>{row.name}</strong> },
                  { key: "base", header: "الصنف الأساسي", render: (row) => <code style={{ fontSize: "var(--text-2xs)", direction: "ltr" }}>{row.base}</code> },
                  { key: "variants", header: "variants", render: (row) => <code style={{ fontSize: "var(--text-2xs)", direction: "ltr", color: "var(--site-eyebrow-fg)" }}>{row.variants}</code> },
                  { key: "states", header: "states", render: (row) => <code style={{ fontSize: "var(--text-2xs)", direction: "ltr", color: "var(--site-muted)" }}>{row.states}</code> },
                ]}
                data={componentApi}
                keyExtractor={(row) => row.name}
                variant="stack"
              />
            </div>
            <Card style={{ marginTop: 12 }}>
              <p className="sys-help" style={{ marginTop: 0 }}>التركيب النمطي — الصنف الأساسي + شكل واحد + حالة لما يلزم:</p>
              <div className="sys-chip-row">
                <code className="sys-code-box" style={{ fontSize: ".82rem", padding: "10px 16px" }}>class="sys-btn sys-btn-primary sys-btn-lg"</code>
                <code className="sys-code-box" style={{ fontSize: ".82rem", padding: "10px 16px" }}>class="sys-chip sys-chip-btn is-on"</code>
                <code className="sys-code-box" style={{ fontSize: ".82rem", padding: "10px 16px" }}>class="sys-field invalid"</code>
              </div>
            </Card>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Sparkles /></div>
              <div>
                <h2 className="sys-h2">مكونات حية · Live components</h2>
                <p className="sys-help" style={{ margin: 0 }}>كل معاينة تعمل فعليا — التفاعل الواحد محسوس بالتجربة</p>
              </div>
            </div>
            <Card style={{ marginTop: 16 }}>
              <p style={{ fontWeight: 700 }}>أزرار · الأشكال والمقاسات</p>
              <div className="sys-chip-row">
                <Button variant="primary" rightIcon={<ArrowLeft />}>primary</Button>
                <Button variant="primary-blue" rightIcon={<ArrowLeft />}>primary-blue</Button>
                <Button variant="dark">dark</Button>
                <Button variant="outline">outline</Button>
                <Button variant="ghost">ghost</Button>
                <Button variant="primary" disabled>disabled</Button>
                <Button variant="icon" aria-label="رفع ملف" title="رفع ملف"><Upload /></Button>
              </div>
              <div className="sys-chip-row">
                <Button variant="primary" size="lg">lg · أيقونات 18</Button>
                <Button variant="primary" size="md">md · أيقونات 16</Button>
                <Button variant="primary" size="sm">sm · أيقونات 14</Button>
                <Button variant="primary" block style={{ maxWidth: 320 }}>block · عرض كامل</Button>
              </div>
            </Card>

            <Grid columns="auto" gap="md" style={{ marginTop: 12 }}>
              <Card variant="alt">
                <Input label="حقل · default" placeholder="اكتب هنا…" />
              </Card>
              <Card variant="alt">
                <Input label="حقل · valid" value="sys@sys.example" readOnly dir="ltr" success="تمام" />
              </Card>
              <Card variant="alt">
                <Input label="حقل · invalid" value="قيمة غير صحيحة" readOnly error="الحقل مطلوب — تأكد من القيمة" />
              </Card>
              <Card variant="alt">
                <Input label="حقل · disabled" value="غير متاح" disabled />
              </Card>
            </Grid>

            <Card style={{ marginTop: 12 }}>
              <div className="sys-chip-row">
                <Tag icon={<Code2 size={12} />} variant="default">tag default</Tag>
                <Tag icon={<CheckCircle2 size={12} />} variant="ok">tag ok</Tag>
                <Tag icon={<AlertTriangle size={12} />} variant="warn">tag warn</Tag>
                <Chip variant="default" icon={<Users size={14} />}>chip</Chip>
              </div>
              <p className="sys-help" style={{ marginTop: 10 }}>شرائح انتقائية (radiogroup) — المختار ياخد is-on:</p>
              <ChipGroup ariaLabel="اختيار تجريبي">
                {[
                  { icon: <Users size={14} />, label: "صديق / زميل" },
                  { icon: <GraduationCap size={14} />, label: "عضو في SYS" },
                  { icon: <MessageCircle size={14} />, label: "قناة واتساب" },
                  { icon: <Globe size={14} />, label: "فيسبوك" },
                  { icon: <School size={14} />, label: "جامعة" },
                  { icon: <Sparkles size={14} />, label: "جهة أخرى" },
                ].map((q) => (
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
              <div className="sys-faq" style={{ marginTop: 8 }}>
                <Notice variant="info"><Bell /> notice info · معلومة</Notice>
                <Notice variant="ok"><CheckCircle2 /> notice ok · نجاح</Notice>
                <Notice variant="warn"><AlertTriangle /> notice warn · تحذير</Notice>
              </div>
            </Card>

            <div className="sys-table-wrap sys-reveal" style={{ marginTop: 12 }}>
              <Table
                columns={[
                  { key: "title", header: "العنوان", render: (row) => <strong>{row.title}</strong> },
                  { key: "status", header: "الحالة", render: (row) => <Badge variant={row.status === "selected" ? "ok" : "default"} size="sm">{row.status}</Badge> },
                  { key: "points", header: "النقاط", numeric: true },
                ]}
                data={[
                  { title: "صف محدد · is-selected", status: "selected" as const, points: 950 },
                  { title: "صف عادي · zebra + hover", status: "default" as const, points: 820 },
                ]}
                keyExtractor={(row) => row.title}
                variant="zebra"
              />
            </div>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><TableIcon /></div>
              <div>
                <h2 className="sys-h2">الأيقونات · lucide فقط</h2>
                <p className="sys-help" style={{ margin: 0 }}>المقاس يأتي من CSS حسب السياق — مفيش size يدوي لكل instance</p>
              </div>
            </div>
            <Grid columns={2} gap="md" style={{ marginTop: 16, alignItems: "start" }}>
              <Card>
                <Table
                  columns={[
                    { key: "context", header: "السياق" },
                    { key: "size", header: "المقاس", render: (row: IconSize) => <code style={{ direction: "ltr" }}>{row.size}</code> },
                  ]}
                  data={iconSizes}
                  keyExtractor={(row) => row.context}
                />
              </Card>
              <Card>
                <p style={{ fontWeight: 700, marginTop: 0 }}>المجموعة الحالية بالمشروع:</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(64px, 1fr))", gap: 8, marginTop: 8 }}>
                  {iconSet.map((I, i) => (
                    <Card key={i} variant="alt" className="sys-lift" style={{ padding: 12, display: "grid", placeItems: "center", color: "var(--site-accent-strong)" }}>
                      <I />
                    </Card>
                  ))}
                </div>
              </Card>
            </Grid>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Check /></div>
              <div>
                <h2 className="sys-h2">قواعد النظام · Non-negotiables</h2>
                <p className="sys-help" style={{ margin: 0 }}>لو مكون خالف قاعدة هنا — الرجوع للبنية لا للمكون</p>
              </div>
            </div>
            <Card style={{ marginTop: 16 }}>
              <ul className="sys-tick-list">
                {rulesList.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </Card>
          </div>

          <div className="sys-block">
            <div className="sys-section-header">
              <div className="sys-icon-bubble" style={{ margin: 0 }}><Gem /></div>
              <div>
                <h2 className="sys-h2">العلامة · Brand mark</h2>
                <p className="sys-help" style={{ margin: 0 }}>SVG واحد للهيدر والفافيكون — لا إصدارات متعددة</p>
              </div>
            </div>
            <Card style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
              <img src="/assets/logo-cutout.png" alt="شعار SYS" width={56} height={56} />
              <div>
                <strong>SYS Design System v1.0</strong>
                <p style={{ margin: 0 }}>Foundations ← Themes ← Components · Cairo · RTL-native · light/dark</p>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
      {toast && <Toast message={toast.msg} type={toast.kind} onClose={hideToast} />}
      <ShowcasePage />
    </main>
  );
};

export default SystemPage;