import React, { useEffect, useMemo, useRef, useState } from "react";
import { Badge, Button, Card, CardContent, CardHeader, Notice, Checkbox, Radio, RadioGroup, Select, Input, Textarea, EGYPT_GOVERNORATES, isValidPhone } from "@sys/react";

export interface CellTextProps {
  children: React.ReactNode;
  className?: string;
  words?: number;
}

export function CellText({ children, className = "", words = 12 }: CellTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [truncated, setTruncated] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const text =
        typeof children === "string" || typeof children === "number"
          ? String(children)
          : "";
      const wc = text ? text.trim().split(/\s+/).length : 0;
      const over = el.scrollWidth > el.clientWidth + 1;
      if (over || wc > words) setTruncated(true);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener("load", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", check);
    };
  }, [children, words]);

  const cls = `sys-cell-text ${truncated ? "is-truncated" : ""} ${open ? "is-open" : ""} ${className}`.trim();

  if (truncated) {
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type="button"
        className={cls}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {children}
      </button>
    );
  }
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={cls}>
      {children}
    </span>
  );
}

export interface Field {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "textarea" | "select" | "radio" | "checkbox" | "consent";
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: string[];
  dir?: "ltr" | "rtl";
}

function CustomSelect({
  id,
  value,
  options,
  placeholder = "اختر",
  onChange,
}: {
  id: string;
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  return (
    <div className="sys-select-custom" ref={ref}>
      <button
        type="button"
        id={id}
        className="sys-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{value || placeholder}</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="sys-select-menu" role="listbox">
          {options.map((o) => (
            <button
              type="button"
              key={o}
              role="option"
              aria-selected={o === value}
              className={`sys-select-option ${o === value ? "is-active" : ""}`}
              onClick={() => {
                onChange(o);
                setOpen(false);
              }}
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface Template {
  id: string;
  name: string;
  desc: string;
  fields: Field[];
}

type Value = string | boolean | string[];
type Values = Record<string, Value>;
type Errors = Record<string, string>;

const TEMPLATES: Template[] = [
  {
    id: "general",
    name: "تطوع عام",
    desc: "انضم للفريق في أي مجال يناسب مهاراتك.",
    fields: [
      { name: "name", label: "الاسم الكامل", type: "text", required: true, placeholder: "اكتب اسمك" },
      { name: "email", label: "البريد الإلكتروني", type: "email", required: true },
      { name: "phone", label: "رقم الواتساب", type: "tel", required: true },
      { name: "governorate", label: "المحافظة", type: "select", required: true, placeholder: "اختر المحافظة", options: EGYPT_GOVERNORATES.map((g) => g.label) },
      { name: "age", label: "السن", type: "number", required: true, placeholder: "18" },
      { name: "interests", label: "الاهتمامات", type: "checkbox", required: true, help: "اختر أكثر من مجال", options: ["ميديا", "تسويق", "تقنية", "تصميم", "تنظيم فعاليات", "محتوى"] },
      { name: "availability", label: "متاح التطوع", type: "radio", required: true, options: ["أسبوعيًا", "أسبوعيًا جزئيًا", "عند الحاجة"] },
      { name: "motivation", label: "ليه عايز تتطوع؟", type: "textarea", placeholder: "جملة أو اتنين" },
      { name: "consent", label: "أوافق على سياسة الخصوصية", type: "consent", required: true },
    ],
  },
  {
    id: "event",
    name: "تطوع فعالية",
    desc: "سجّل للمساعدة في فعالية قادمة.",
    fields: [
      { name: "name", label: "الاسم", type: "text", required: true },
      { name: "email", label: "البريد", type: "email", required: true },
      { name: "phone", label: "الهاتف", type: "tel", required: true },
      { name: "event", label: "الفعالية", type: "select", required: true, options: ["يوم SYS التدريبي", "مسابقة الابتكار", "حفل الختام"] },
      { name: "role", label: "الدور", type: "radio", required: true, options: ["تنظيم", "تصوير", "تغطية", "دعم"] },
      { name: "notes", label: "ملاحظات", type: "textarea" },
    ],
  },
  {
    id: "lead",
    name: "قيادة لجنة",
    desc: "قدّم نفسك لقيادة لجنة.",
    fields: [
      { name: "name", label: "الاسم", type: "text", required: true },
      { name: "email", label: "البريد", type: "email", required: true },
      { name: "phone", label: "الهاتف", type: "tel", required: true },
      { name: "committee", label: "اللجنة", type: "select", required: true, options: ["الميديا", "الماركتنج", "التقنية", "التطوع", "الفعاليات", "الشراكات", "الموارد البشرية"] },
      { name: "experience", label: "خبرتك", type: "textarea", required: true },
      { name: "portfolio", label: "رابط أعمالك (اختياري)", type: "text", placeholder: "https://" },
      { name: "consent", label: "أوافق على سياسة الخصوصية", type: "consent", required: true },
    ],
  },
];

const isAnswered = (f: Field, v: Value | undefined): boolean => {
  if (v === undefined) return false;
  if (f.type === "checkbox") return Array.isArray(v) && v.length > 0;
  if (f.type === "consent") return v === true;
  return typeof v === "string" && v.trim().length > 0;
};

const validateField = (f: Field, v: Value | undefined): string | undefined => {
  if (f.required && !isAnswered(f, v)) {
    if (f.type === "checkbox") return "اختر مجالًا واحدًا على الأقل";
    if (f.type === "consent") return "لازم توافق على السياسة";
    return "هذا الحقل مطلوب";
  }
  if (f.type === "email" && typeof v === "string" && v && !/^\S+@\S+\.\S+$/.test(v)) return "بريد إلكتروني غير صالح";
  if (f.type === "tel" && typeof v === "string" && v && !isValidPhone(v)) return "رقم هاتف غير صالح";
  if (f.type === "number" && typeof v === "string" && v) {
    const n = Number(v);
    if (Number.isNaN(n)) return "رقم غير صالح";
    if (n < 9 || n > 99) return "السن من 9 إلى 99";
  }
  return undefined;
};

export const VolunteerForm = () => {
  const [tplId, setTplId] = useState(TEMPLATES[0].id);
  const tpl = TEMPLATES.find((t) => t.id === tplId)!;
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const total = tpl.fields.length;
  const answered = useMemo(() => tpl.fields.filter((f) => isAnswered(f, values[f.name])).length, [tpl, values]);
  const pct = Math.round((answered / total) * 100);

  const setValue = (f: Field, v: Value) => {
    setValues((prev) => ({ ...prev, [f.name]: v }));
    setErrors((e) => ({ ...e, [f.name]: validateField(f, v) ?? "" }));
  };

  const switchTpl = (id: string) => {
    setTplId(id);
    setValues({});
    setErrors({});
    setSubmitted(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    tpl.fields.forEach((f) => {
      const err = validateField(f, values[f.name]);
      if (err) next[f.name] = err;
    });
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  const renderField = (f: Field) => {
    const v = values[f.name];
    const err = errors[f.name];
    const id = `vf-${f.name}`;
    return (
      <div key={f.name} className={`sys-field ${err ? "invalid" : ""}`}>
        {(f.type === "radio" || f.type === "checkbox") && (
          <label htmlFor={id}>
            {f.label}
            {f.required && <span className="sys-field-required">*</span>}
          </label>
        )}

        {(f.type === "text" || f.type === "email" || f.type === "tel" || f.type === "number") && (
          <Input
            id={id}
            label={f.label}
            type={f.type}
            placeholder={f.placeholder}
            aria-invalid={!!err}
            aria-describedby={err ? `err-${f.name}` : undefined}
            value={typeof v === "string" ? v : ""}
            onChange={(e) => setValue(f, e.target.value)}
          />
        )}

        {f.type === "textarea" && (
          <Textarea
            id={id}
            label={f.label}
            placeholder={f.placeholder}
            dir={f.dir}
            aria-invalid={!!err}
            aria-describedby={err ? `err-${f.name}` : undefined}
            value={typeof v === "string" ? v : ""}
            onChange={(e) => setValue(f, e.target.value)}
          />
        )}

        {f.type === "select" && (
          <Select
            id={id}
            label={f.label}
            value={typeof v === "string" ? v : ""}
            options={(f.options ?? []).map((o) => ({ value: o, label: o }))}
            placeholder={f.placeholder ?? "اختر المحافظة"}
            onChange={(v) => setValue(f, v)}
          />
        )}

        {f.type === "radio" && (
          <RadioGroup
            name={f.name}
            value={typeof v === "string" ? v : ""}
            onChange={(val) => setValue(f, val)}
            ariaLabel={f.label}
          >
            {f.options?.map((o) => (
              <Radio key={o} value={o} label={o} />
            ))}
          </RadioGroup>
        )}

        {f.type === "checkbox" && (
          <div className="sys-radio-group">
            {f.options?.map((o) => {
              const arr = Array.isArray(v) ? v : [];
              return (
                <Checkbox
                  key={o}
                  label={o}
                  checked={arr.includes(o)}
                  onChange={() => setValue(f, arr.includes(o) ? arr.filter((x) => x !== o) : [...arr, o])}
                />
              );
            })}
          </div>
        )}

        {f.type === "consent" && (
          <Checkbox
            id={id}
            label={f.label}
            checked={v === true}
            onChange={(e) => setValue(f, e.target.checked)}
          />
        )}

        {f.help && <span className="sys-help">{f.help}</span>}
        {err && (
          <span id={`err-${f.name}`} className="sys-err-msg" role="alert">
            <span className="sys-err-icon" aria-hidden="true" />
            {err}
          </span>
        )}
      </div>
    );
  };

  return (
    <Card className="sys-volunteer-form">
      <CardHeader title="طلب التطوع" subtitle="نموذج رسمي — إجابات قوية وأنواع متعددة." />
      <CardContent>
        <div className="sys-chip-row" style={{ marginBottom: "var(--space-6)" }}>
          {TEMPLATES.map((t) => (
            <Button
              key={t.id}
              variant={tplId === t.id ? "primary" : "outline"}
              size="sm"
              aria-pressed={tplId === t.id}
              onClick={() => switchTpl(t.id)}
            >
              {t.name}
            </Button>
          ))}
        </div>

        {submitted ? (
          <div className="sys-form-success">
            <Notice variant="ok" title="تم استلام طلب التطوع">
              سنتواصل معك قريبًا. {tpl.desc}
            </Notice>
            <div className="sys-summary">
              {tpl.fields
                .filter((f) => isAnswered(f, values[f.name]))
                .map((f) => (
                  <div key={f.name} className="sys-summary-row">
                    <strong>{f.label}:</strong>
                    <span>
                      {Array.isArray(values[f.name])
                        ? (values[f.name] as string[]).join("، ")
                        : String(values[f.name])}
                    </span>
                  </div>
                ))}
            </div>
            <Button variant="outline" onClick={() => { setSubmitted(false); setValues({}); setErrors({}); }}>
              تقديم طلب آخر
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="sys-form-progress">
              <div className="sys-progress-track">
                <span className="sys-progress-bar" style={{ width: `${pct}%` }} />
              </div>
              <span className="sys-help">
                {answered} / {total} مكتمل
              </span>
            </div>
            {tpl.fields.map(renderField)}
            <div className="sys-form-actions">
              <Button type="submit" variant="primary" size="lg">
                إرسال الطلب
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
};