import { getUIDirection, translateDSNode } from "../../localization";
import { translateDS } from "../../localization";
import React, { useState } from "react";
import { Group, Stack, Box, Text, Title } from "@mantine/core";
import { useForm } from "../../form";
import { Card, CardContent, CardHeader } from "../display/Card";
import { Steps } from "../navigation/Steps";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { Input, Select, Textarea } from "./Input";
import { Radio, RadioGroup } from "./Selection";
import { Icon, type IconName } from "../../icons";
import { EGYPT_GOVERNORATES } from "../../data/governorates";
import { isValidEmail, isValidPhone, isShortEgyptianMobile, normalizePhone, isValidArabicName } from "../../data/validation";
import { parseEgyptianNationalId, isValidEgyptianNationalId } from "../../data/nationalId";

/** مسودة محلية: لا تفقد بيانات المتقدم لو خرج من الصفحة أو انقطع النت. */
const DRAFT_KEY = "sys_volunteer_draft_v1";

function readDraft(): Partial<Record<string, string>> | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    // مسودات قديمة كانت تحفظ الرقم القومي — يُحذف عند القراءة ولا يُعبّأ أبدًا.
    delete parsed.nationalId;
    return parsed;
  } catch {
    return null;
  }
}

export type VolunteerMode = "general" | "competition";

export interface VolunteerValues {
  fullName: string;
  bornInEgypt: "yes" | "no";
  gender: "male" | "female" | "";
  nationalId: string;
  email: string;
  phone: string;
  dob: string;
  guardianPhone: string;
  personalPhoto: File | null;
  idType: "none" | "birth" | "id";
  birthCertificate: File | null;
  idFront: File | null;
  idBack: File | null;
  governorate: string;
  city: string;
  studentYear: string;
  educationTrack: "school" | "university" | "other";
  schoolName: string;
  universityName: string;
  collegeName: string;
  otherText: string;
  committee: string;
  whySys: string;
  whyCommittee: string;
}

export interface VolunteerCommittee {
  value: string;
  label: string;
}

export const VOLUNTEER_COMMITTEES: VolunteerCommittee[] = [
  { value: "hr", label: "الموارد البشرية (HR)" },
  { value: "pr", label: "العلاقات العامة (PR)" },
  { value: "marketing", label: "التسويق (Marketing)" },
  { value: "social-media", label: "السوشيال ميديا (Social Media)" },
  { value: "technology", label: "التكنولوجيا (Technology)" },
  { value: "oc", label: "التنظيم (OC)" },
];

export interface VolunteerFormProps {
  mode?: VolunteerMode;
  committees?: VolunteerCommittee[];
  onSubmit?: (values: VolunteerValues) => void | Promise<void>;
  className?: string;
  initialValues?: Partial<VolunteerValues>;
  submitLabel?: string;
  /** قفل زري الإرسال/التنقل أثناء إرسال الصفحة الأب للسيرفر. */
  submitting?: boolean;
  /** عرض البريد كقيمة مقروءة فقط (الجلسة هي المصدر) بدل حقل قابل للتعديل. */
  emailReadOnly?: boolean;
  /** في وضع التعديل: الصور الحالية محفوظة في السيرفر ولا يلزم إعادة رفعها. */
  hasExistingMedia?: boolean;
  /** وضع التعديل لطلب قائم: المسودة المحلية لا تُقرأ ولا تُحفظ هنا (تُبقي القيم المحررة على الصفحة حتى الريفرش ثم تضيع — القيم المحفوظة في السيرفر هي المصدر)، ويُمسح أي مسودة قديمة من الجهاز. */
  editMode?: boolean;
  /** في وضع التعديل: الرقم القومي محفوظ في السيرفر ولا يُعاد عرضه (خصوصية) — عدم إدخاله يبقيه. */
  nationalIdOnFile?: boolean;
  /** روابط الصور المخزنة في السيرفر (وضع التعديل) — تُعرض كمعاينات فقط، لا تدخل قيم النموذج. */
  existingMediaUrls?: { personalPhoto?: string; birthCertificate?: string; idFront?: string; idBack?: string };
  /** في وضع التعديل لطلبات رابط اللجنة: الدوافع (whySys/whyCommittee) غير مطلوبة أصلًا عند الإنشاء، فلا تُفرض في التعديل. */
  skipMotivationValidation?: boolean;
  /** اسم لجنة معروف مسبقًا (رابط دعوة): تُخفى خطوة اللجنة/الدوافع وتُبقي القيم من initialValues. */
  lockedCommitteeName?: string;
}

const EMPTY: VolunteerValues = {
  fullName: "",
  bornInEgypt: "yes",
  gender: "",
  nationalId: "",
  email: "",
  phone: "",
  dob: "",
  guardianPhone: "",
  personalPhoto: null,
  idType: "none",
  birthCertificate: null,
  idFront: null,
  idBack: null,
  governorate: "",
  city: "",
  studentYear: "",
  educationTrack: "school",
  schoolName: "",
  universityName: "",
  collegeName: "",
  otherText: "",
  committee: "",
  whySys: "",
  whyCommittee: "",
};

const hideCommitteeStep = (locked: boolean) => locked;

/** أسماء الحقول العربية — تُعرض في تنبيه «التالي» عشان يعرف بالظبط إيه الناقص. */
const FIELD_LABELS: Partial<Record<keyof VolunteerValues, string>> = {
  fullName: "الاسم الكامل",
  nationalId: "الرقم القومي",
  dob: "تاريخ الميلاد",
  gender: "النوع",
  phone: "رقم الهاتف",
  guardianPhone: "رقم ولي الأمر",
  personalPhoto: "الصورة الشخصية",
  birthCertificate: "شهادة الميلاد",
  idFront: "وجه البطاقة",
  idBack: "ظهر البطاقة",
  idType: "نوع الهوية (شهادة ميلاد أو بطاقة)",
  governorate: "المحافظة",
  city: "المدينة أو المنطقة",
  studentYear: "السنة الدراسية",
  schoolName: "اسم المدرسة",
  universityName: "اسم الجامعة",
  collegeName: "الكلية",
  committee: "اللجنة",
  whySys: "سبب التطوع في SYS",
  whyCommittee: "سبب اختيار اللجنة",
};

const fieldListLabel = (fields: Array<keyof VolunteerValues>) =>
  fields.map((field) => translateDS(FIELD_LABELS[field] ?? field)).join(getUIDirection() === "ltr" ? ", " : "، ");

function OptionCard({
  icon,
  label,
  selected,
  onClick,
}: {
  icon: IconName;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={`sys-option-card${selected ? " is-selected" : ""}`}
      onClick={onClick}
    >
      <span className="sys-option-icon">
        <Icon name={icon} />
      </span>
      <span>{label}</span>
    </button>
  );
}

function FileField({
  label,
  fieldId,
  file,
  onChange,
  existingPreviewUrl,
  required = true,
  error,
  fieldName,
}: {
  label: string;
  /** معرّف ثابت بسيط (إنجليزي) بدل label العربي — HTML id لازم يكون صالحًا. */
  fieldId: string;
  file: File | null;
  onChange: (f: File | null) => void;
  /** صورة محفوظة حاليًا (وضع التعديل): تُعرض كمعاينة ولا تُرسل من جديد. */
  existingPreviewUrl?: string;
  required?: boolean;
  /** رسالة الخطأ — بدونها كان الزر «التالي» يرفض الانتقال من غير أي تفسير. */
  error?: React.ReactNode;
  /** اسم الحقل في الفورم — يُستخدم للتمرير إلى الحقل عند الخطأ. */
  fieldName: string;
}) {
  const inputId = `volunteer-file-${fieldId}`;
  const errorId = `${inputId}-error`;
  const [preview, setPreview] = React.useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const isHeic = Boolean(file && (/heic|heif/i.test(file.type) || /\.hei[cf]$/i.test(file.name)));
  const shownPreview = previewFailed ? null : (preview ?? existingPreviewUrl ?? null);
  const displayName = file ? `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)` : existingPreviewUrl ? "صورة محفوظة — اختر بديلًا لاستبدالها" : null;

  React.useEffect(() => {
    setPreviewFailed(false);
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(null);
    return undefined;
  }, [file]);

  return (
    <div className="sys-file-field" data-path={fieldName}>
      <Text fz="sm" fw={600} mb={4}>
        {label}
      </Text>
      {/* مربع رفع كبير (مش زر صغير) — الزر الصغير كان سهل يتخطاه الناس
          فيسيبوا الصورة الشخصية فاضية. */}
      <div className="sys-file-uploader">
        <button
          type="button"
          className={`sys-file-drop${shownPreview ? " is-filled" : ""}${error ? " is-invalid" : ""}`}
          onClick={() => document.getElementById(inputId)?.click()}
          aria-label={shownPreview ? `${label} — تغيير الصورة` : `${label} — رفع صورة`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        >
          {shownPreview ? (
            <img src={shownPreview} alt={displayName ?? label} className="sys-file-drop-img" onError={() => setPreviewFailed(true)} />
          ) : (
            <span className="sys-file-drop-empty">
              <Icon name="upload" size={26} />
              <strong>{translateDS("ارفع صورة")}</strong>
              <span className="sys-file-drop-hint">{translateDS("اضغط هنا لاختيار صورة من جهازك أو كاميرا الموبايل")}</span>
            </span>
          )}
        </button>
        {shownPreview && (
          <div className="sys-file-actions">
            <Button variant="outline" size="xs" onClick={() => document.getElementById(inputId)?.click()}>{translateDS("تغيير الصورة")}</Button>
            {shownPreview && (
              <Button variant="ghost" size="xs" onClick={() => setOpen(true)}>{translateDS("عرض الصورة")}</Button>
            )}
            {file && (
              <Button variant="ghost" size="xs" onClick={() => onChange(null)}>{translateDS("إزالة")}</Button>
            )}
          </div>
        )}
      </div>
      <input
        id={inputId}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      {shownPreview && displayName && (
        <span className="sys-file-name">{displayName}</span>
      )}
      {file && (isHeic || previewFailed) && (
        <Text fz="xs" c="dimmed" role="note">
          {isHeic
            ? translateDS("صورة HEIC من آيفون — المعاينة قد لا تظهر في متصفحك الحالي، لكن جرّب الإرسال؛ لو رُفضت حوّلها إلى JPG من تطبيق الصور.")
            : translateDS("تعذّرت معاينة الصورة في متصفحك — جرّب الإرسال؛ لو رُفضت اختر صورة أخرى من الكاميرا أو الاستوديو.")}
        </Text>
      )}
      {error && (
        <Text fz="xs" c="red" id={errorId} role="alert">
          {translateDSNode(error)}
        </Text>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title={label} size="sm">
        {shownPreview && (
          <img
            src={shownPreview}
            alt={label}
            className="sys-modal-img"
          />
        )}
      </Modal>
    </div>
  );
}

export function VolunteerForm({ mode = "general", committees = VOLUNTEER_COMMITTEES, onSubmit, className, initialValues, submitLabel, lockedCommitteeName, submitting = false, emailReadOnly = false, hasExistingMedia = false, editMode = false, nationalIdOnFile = false, existingMediaUrls, skipMotivationValidation = false }: VolunteerFormProps) {
  const existingPhotoUrl = existingMediaUrls?.personalPhoto;
  const existingBirthUrl = existingMediaUrls?.birthCertificate;
  const existingIdFrontUrl = existingMediaUrls?.idFront;
  const existingIdBackUrl = existingMediaUrls?.idBack;
  const [step, setStep] = useState(0);
  const isCompetition = mode === "competition";
  const hideCommittee = hideCommitteeStep(Boolean(lockedCommitteeName));
  const autoGovRef = React.useRef<string | null>(null);

  // المسودة تبقى لأي طلب جديد — حتى لو جاء من رابط لجنة (preselected) أو
  // دعوة (Join): initialValues تهيئة فقط فوق المسودة، فلا يمسح الريفرش أي شيء.
  // وضع التعديل وحده هو ما يعطّل المسودة (القيم المحفوظة في السيرفر هي المصدر).
  const draft = editMode ? null : readDraft();
  const formInitial: VolunteerValues = {
    ...EMPTY,
    ...(draft ?? {}),
    ...initialValues,
    // الصور الحالية (روابط السيرفر) ليست File — تُعرض كمعاينات فقط ولا تدخل القيم.
    personalPhoto: (initialValues?.personalPhoto as unknown) instanceof File ? (initialValues!.personalPhoto as File) : null,
    birthCertificate: (initialValues?.birthCertificate as unknown) instanceof File ? (initialValues!.birthCertificate as File) : null,
    idFront: (initialValues?.idFront as unknown) instanceof File ? (initialValues!.idFront as File) : null,
    idBack: (initialValues?.idBack as unknown) instanceof File ? (initialValues!.idBack as File) : null,
  };

  const form = useForm<VolunteerValues>({
    initialValues: formInitial,
    validate: (v) => {
      const e: Record<string, string> = {};
      if (!v.fullName.trim()) e.fullName = "الاسم الكامل مطلوب";
      else if (!isValidArabicName(v.fullName)) e.fullName = "الاسم يجب أن يكون بالعربية (3 أحرف فأكثر)";
      if (v.bornInEgypt === "yes") {
        if (!v.nationalId) {
          if (!nationalIdOnFile) e.nationalId = "الرقم القومي مطلوب";
        } else if (!isValidEgyptianNationalId(v.nationalId)) e.nationalId = "رقم قومي غير صالح";
        else {
          const p = parseEgyptianNationalId(v.nationalId);
          if (p.age !== null && p.age < 10) e.nationalId = "التسجيل غير مسموح لمن هم دون 10 سنوات";
        }
      }
      if (v.bornInEgypt === "no") {
        if (!v.dob) e.dob = "تاريخ الميلاد مطلوب";
        else {
          const birth = new Date(`${v.dob}T12:00:00`);
          const now = new Date();
          let age = now.getFullYear() - birth.getFullYear();
          if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age -= 1;
          if (!Number.isNaN(age) && age < 10) e.dob = "التسجيل غير مسموح لمن هم دون 10 سنوات";
        }
        if (!v.gender) e.gender = "الرجاء تحديد النوع";
      }
      if (v.email && !isValidEmail(v.email)) e.email = "بريد إلكتروني غير صالح";
      if (!v.phone) e.phone = "رقم الهاتف مطلوب";
      else if (!isValidPhone(normalizePhone(v.phone))) e.phone = isShortEgyptianMobile(v.phone) ? "رقم الهاتف ناقص خانة — رقم الموبايل المصري 11 خانة (010/011/012/015)، راجع الرقم وكمّل الخانة الأخيرة." : "رقم هاتف غير صالح (موبايل 010/011/012/015 أو أرضي مصري أو رقم دولي يبدأ بـ +)";
      if (!v.guardianPhone) e.guardianPhone = "رقم ولي الأمر للطوارئ مطلوب";
      else if (!isValidPhone(normalizePhone(v.guardianPhone))) e.guardianPhone = isShortEgyptianMobile(v.guardianPhone) ? "رقم ولي الأمر ناقص خانة — رقم الموبايل المصري 11 خانة (010/011/012/015)، راجع الرقم وكمّل الخانة الأخيرة." : "رقم ولي الأمر غير صالح";
      if (!isCompetition) {
        // نوع الهوية إلزامي: شهادة ميلاد أو بطاقة (وش وظهر). «none» = بلا مستند
        // إطلاقًا — كان يسمح بالتقديم بصورة شخصية فقط (السيرفر بيرفضه كمان).
        if (!hasExistingMedia) {
          if (v.idType !== "birth" && v.idType !== "id") {
            e.idType = "اختر نوع الهوية: شهادة ميلاد أو بطاقة هوية (وش وظهر)";
          }
          if (!v.personalPhoto) e.personalPhoto = "الصورة الشخصية مطلوبة — ارفع صورة واضحة لوجهك";
          if (v.idType === "birth" && !v.birthCertificate) e.birthCertificate = "شهادة الميلاد مطلوبة";
          if (v.idType === "id") {
            if (!v.idFront) e.idFront = "صورة وجه البطاقة مطلوبة";
            if (!v.idBack) e.idBack = "صورة ظهر البطاقة مطلوبة";
          }
        } else if (v.idType !== "birth" && v.idType !== "id") {
          // في وضع التعديل: لو مفيش نوع مخزن أصلًا ولا مستندات في السيرفر،
          // لازم يختار ويكمّل — من غير ما نفرض إعادة رفع مستند موجود.
          if (!existingBirthUrl && !existingIdFrontUrl && !existingIdBackUrl) {
            e.idType = "اختر نوع الهوية: شهادة ميلاد أو بطاقة هوية (وش وظهر)";
          }
        } else if (v.idType === "birth" && !v.birthCertificate && !existingBirthUrl) {
          e.birthCertificate = "شهادة الميلاد مطلوبة";
        } else if (v.idType === "id" && !v.idFront && !existingIdFrontUrl) {
          e.idFront = "صورة وجه البطاقة مطلوبة";
        } else if (v.idType === "id" && !v.idBack && !existingIdBackUrl) {
          e.idBack = "صورة ظهر البطاقة مطلوبة";
        }
      }
      if (!v.governorate) e.governorate = "اختر المحافظة";
      if (!v.city) e.city = "المدينة/المنطقة مطلوبة";
      if (!v.studentYear) e.studentYear = "السنة الدراسية مطلوبة";
      if (v.educationTrack === "school" && !v.schoolName) e.schoolName = "اسم المدرسة مطلوب";
      if (v.educationTrack === "university") {
        if (!v.universityName) e.universityName = "اسم الجامعة مطلوب";
        if (!v.collegeName) e.collegeName = "الكلية مطلوبة";
      }
      if (!hideCommittee) {
        if (!v.committee) e.committee = "يجب اختيار اللجنة التي ترغب في الانضمام إليها";
        if (!skipMotivationValidation) {
          if (!v.whySys.trim()) e.whySys = "هذا الحقل مطلوب";
          else if (v.whySys.trim().length < 10) e.whySys = "اكتب سببًا واضحًا (10 أحرف على الأقل)";
          if (!v.whyCommittee.trim()) e.whyCommittee = "هذا الحقل مطلوب";
          else if (v.whyCommittee.trim().length < 10) e.whyCommittee = "اكتب سببًا واضحًا (10 أحرف على الأقل)";
        }
      }
      return e;
    },
  });

  React.useEffect(() => {
    if (form.values.bornInEgypt !== "yes") return;
    const p = parseEgyptianNationalId(form.values.nationalId);
    if (!p.valid || !p.governorate) return;
    const current = form.values.governorate;
    if (current === "" || current === autoGovRef.current) {
      form.setFieldValue("governorate", p.governorate);
      autoGovRef.current = p.governorate;
    }
  }, [form.values.nationalId, form.values.bornInEgypt]);

  const STEPS = hideCommittee
    ? ["البيانات الأساسية", "البيانات الخاصة", "التعليم والعمل"]
    : ["البيانات الأساسية", "البيانات الخاصة", "التعليم والعمل", "اللجنة والدوافع"];

  const STEP_FIELDS: Array<Array<keyof VolunteerValues>> = [
    ["fullName", "bornInEgypt", "nationalId", "phone", "dob", "gender"],
    ["guardianPhone", "personalPhoto", "idType", "birthCertificate", "idFront", "idBack", "governorate", "city"],
    ["studentYear", "schoolName", "universityName", "collegeName", "otherText"],
    ...(hideCommittee ? [] : [["committee", "whySys", "whyCommittee"]] as Array<Array<keyof VolunteerValues>>),
  ];

  const [submitGuard, setSubmitGuard] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeRef = React.useRef<HTMLDivElement | null>(null);
  const [focusTarget, setFocusTarget] = useState<keyof VolunteerValues | null>(null);
  const busy = submitting || submitGuard;

  // عند فشل التحقق: نروح للحقل الأول الناقص ونركّز عليه مباشرة (توجيه W3C/WCAG)،
  // بدل رسالة عامة فوق الفورم ممكن تفضل بره شاشة الموبايل.
  React.useEffect(() => {
    if (!focusTarget) return;
    const el = document.querySelector<HTMLElement>(`[data-path="${focusTarget}"]`);
    if (el) {
      el.scrollIntoView?.({ block: "center" });
      const field =
        el.matches("input,select,textarea")
          ? (el as HTMLElement)
          : el.querySelector<HTMLElement>("input,select,textarea,button");
      field?.focus?.({ preventScroll: true });
    }
    setFocusTarget(null);
  }, [focusTarget, step]);

  const next = () => {
    const result = form.validate();
    const missing = STEP_FIELDS[step].filter((field) => result.errors[field]);
    if (missing.length === 0) {
      setNotice(null);
      setStep((s) => Math.min(STEPS.length - 1, s + 1));
      return;
    }
    setFocusTarget(missing[0]);
    setNotice(
      getUIDirection() === "ltr" ? `Complete the missing fields: ${fieldListLabel(missing)}.` : missing.length === 1
        ? `الحقل الناقص: ${fieldListLabel(missing)} — الرسالة ظاهرة تحته، كمّله وكمّل.`
        : `الحقل الناقص: ${fieldListLabel(missing)} (${missing.length} حقول) — الرسائل ظاهرة تحت كل حقل، كمّلها وكمّل.`,
    );
  };

  // حفظ تلقائي للنصوص في المتصفح (الصور لا تُحفظ — سعة التخزين). يُعطَّل
  // في وضع التعديل فقط — لا بمجرد تمرير initialValues (رابط لجنة/دعوة).
  React.useEffect(() => {
    if (isCompetition || editMode) return;
    try {
      const { personalPhoto, birthCertificate, idFront, idBack, nationalId, ...text } = form.values;
      void personalPhoto;
      void birthCertificate;
      void idFront;
      void idBack;
      void nationalId;
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(text));
    } catch {
      // التخزين ممتلىء أو محجب — الإرسال يبقى شغّال عادي.
    }
  }, [form.values, isCompetition, editMode]);

  // أثر متبقٍّ من مسودة قديمة بجهاز مستخدم يفتح وضع التعديل: امسحها حتى لا
  // تظهر لاحقًا فوق طلب جديد خالٍ بقيم ليست له (لا تلمس القيم الحالية).
  React.useEffect(() => {
    if (!editMode) return;
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
  }, [editMode]);

  const handleSubmit = async (v: VolunteerValues) => {
    if (busy) return;
    let dob = v.dob;
    let gender = v.gender;
    if (v.bornInEgypt === "yes") {
      const parsed = parseEgyptianNationalId(v.nationalId);
      if (parsed.valid) {
        dob = parsed.dob ?? dob;
        gender = parsed.gender ?? gender;
      }
    }
    setNotice(null);
    setSubmitGuard(true);
    try {
      await onSubmit?.({ ...v, dob, gender });
      // بعد الإرسال الناجح فقط نمسح المسودة.
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
    } finally {
      setSubmitGuard(false);
    }
  };

  // عند فشل الإرسال بسبب أخطاء في خطوات سابقة مخفية: ارجع لأول خطوة فيها خطأ واعرض ملخصًا ظاهرًا.
  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const result = form.validate();
    if (result.hasErrors) {
      const firstBadStep = STEP_FIELDS.findIndex((fields) => fields.some((f) => result.errors[f]));
      const names = STEP_FIELDS.flat().filter((f) => result.errors[f]);
      const shown = names.slice(0, 5);
      const extra = names.length > shown.length ? ` و${names.length - shown.length} غيرها` : "";
      setNotice(
        getUIDirection() === "ltr" ? `Complete the missing fields: ${fieldListLabel(shown)}. Review the first step with an error.` : `الحقول الناقصة: ${fieldListLabel(shown)}${extra} — رجّعناك لأول خطوة فيها مشكلة. راجعها وكمّل.`,
      );
      if (firstBadStep >= 0) setStep(firstBadStep);
      setFocusTarget(names[0] ?? null);
      return;
    }
    void handleSubmit(form.values);
  };

  const selectedCommittee = committees.find((c) => c.value === form.values.committee);

  return (
    <Card variant="default" lift padding="md" className={className} style={{ width: "100%", maxWidth: 760, margin: "0 auto" }}>
      <CardHeader
        title={isCompetition ? translateDS("تسجيل المسابقة") : translateDS("تسجيل متطوع")}
        subtitle={hideCommittee ? (getUIDirection() === "ltr" ? `Your committee: ${translateDSNode(lockedCommitteeName)} — complete the three steps, then submit.` : `لجنتك: ${lockedCommitteeName} — أكمل بياناتك على ثلاث خطوات، ثم أرسلها.`) : (isCompetition ? translateDS("الرقم القومي مطلوب.") : translateDS("أكمل بياناتك على أربع خطوات، ثم أرسل الطلب للمراجعة."))}
      />
      <CardContent>
        {!isCompetition && (
          <Text fz="xs" c="dimmed" mb="sm" style={{ lineHeight: 1.8 }}>{translateDS("بياناتك ومستنداتك تُستخدم لمراجعة طلبك فقط ومش بتنشر. النصوص بتتحفظ تلقائيًا في المتصفح — لو قفلت الصفحة ارجع تكمّل من نفس المكان، وتقدر تمسح بياناتك نهائيًا من صفحة الحساب في أي وقت.")}</Text>
        )}
        <Steps
          className="volunteer-steps"
          steps={STEPS.map((label) => ({ title: translateDS(label) }))}
          current={step}
          size="sm"
          onChange={(i) => {
            if (i <= step) setStep(i);
          }}
        />

        <form onSubmit={onFormSubmit} noValidate>
          {notice && (
            <div role="alert" ref={noticeRef} style={{ marginBottom: "1rem" }}>
              <Text fz="sm" c="red">
                {notice}
              </Text>
              <Text fz="xs" c="dimmed">{translateDS("لو المشكلة مستمرة، كلّمنا واتساب:")}{" "}
                <a
                  href="https://wa.me/gaballahtech"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  @gaballahtech
                </a>
              </Text>
            </div>
          )}
          {step === 0 && (
            <Stack gap="md">
              <Title order={3}>{translateDS("البيانات الأساسية")}</Title>
              <Input
                label={translateDS("الاسم الكامل")}
                required
                placeholder={translateDS("مثال: أحمد علي")}
                autoComplete="name"
                enterKeyHint="next"
                {...(form.getInputProps as any)("fullName")}
              />

              <Box>
                <Text fz="sm" fw={600} mb={4}>{translateDS("هل ولدت في مصر؟")}</Text>
                <div className="sys-option-row">
                  <OptionCard icon={"map-pin" as IconName} label={translateDS("نعم")} selected={form.values.bornInEgypt === "yes"} onClick={() => form.setFieldValue("bornInEgypt", "yes")} />
                  <OptionCard icon={"globe" as IconName} label={translateDS("لا")} selected={form.values.bornInEgypt === "no"} onClick={() => form.setFieldValue("bornInEgypt", "no")} />
                </div>
              </Box>

              {nationalIdOnFile ? (
                <Text fz="sm" c="dimmed" role="status">{translateDS("الرقم القومي محفوظ لدينا من طلبك السابق — اترك الحقل كما هو للإبقاء عليه، أو اكتب رقمًا جديدًا لاستبداله.")}</Text>
              ) : null}
              <Input
                label={translateDS("الرقم القومي")}
                inputDir="ltr"
                inputMode="numeric"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="done"
                required={form.values.bornInEgypt === "yes" && !nationalIdOnFile}
                placeholder={translateDS("14 رقمًا")}
                {...(form.getInputProps as any)("nationalId")}
              />

              {form.values.bornInEgypt === "yes" && (() => {
                const p = parseEgyptianNationalId(form.values.nationalId);
                return p.valid ? (
                  <Text fz="sm" c="dimmed">{translateDS("الميلاد:")} {p.dob} {translateDS("· الجنس:")} {p.gender === "male" ? translateDS("ذكر") : translateDS("أنثى")}
                  </Text>
                ) : null;
              })()}

              {form.values.bornInEgypt === "no" && (
                <>
                  <Input label={translateDS("تاريخ الميلاد")} type="date" required {...(form.getInputProps as any)("dob")} />
                  <Box>
                    <Text fz="sm" fw={600} mb={4}>{translateDS("النوع")}</Text>
                    <RadioGroup
                      name="gender"
                      value={form.values.gender}
                      onChange={(v) => form.setFieldValue("gender", v as VolunteerValues["gender"])}
                      aria-label={translateDS("النوع")}
                    >
                      <Group>
                        <Radio value="male" label={translateDS("ذكر")} />
                        <Radio value="female" label={translateDS("أنثى")} />
                      </Group>
                    </RadioGroup>
                  </Box>
                </>
              )}

              {/* البريد يُؤخذ من جلسة Google تلقائيًا ولا يُطلب من المتقدم. */}
              <Input
                label={translateDS("رقم الهاتف")}
                type="tel"
                required
                placeholder="01012345678"
                hint={translateDS("مطلوب للتواصل")}
                autoComplete="tel"
                inputMode="tel"
                enterKeyHint="next"
                {...(form.getInputProps as any)("phone")}
                onBlur={(e: any) => form.setFieldValue("phone", normalizePhone(e.currentTarget.value))}
              />
            </Stack>
          )}

          {step === 1 && (
            <Stack gap="md">
              <Title order={3}>{translateDS("البيانات الخاصة والمهمة")}</Title>
              <Input
                label={translateDS("رقم ولي الأمر للطوارئ")}
                type="tel"
                required
                placeholder="01012345678"
                autoComplete="tel"
                inputMode="tel"
                enterKeyHint="next"
                {...(form.getInputProps as any)("guardianPhone")}
                onBlur={(e: any) => form.setFieldValue("guardianPhone", normalizePhone(e.currentTarget.value))}
              />
              {!isCompetition && (
                <>
                  <FileField label={translateDS("الصورة الشخصية (مطلوبة)")} fieldId="personal-photo" fieldName="personalPhoto" file={form.values.personalPhoto} onChange={(f) => {
                      form.setFieldValue("personalPhoto", f);
                      if (f) form.clearFieldError("personalPhoto");
                    }} existingPreviewUrl={existingPhotoUrl} error={form.errors.personalPhoto as string | undefined} />
                  <Box>
                    <Text fz="sm" fw={600} mb={4}>{translateDS("شهادة الميلاد أو بطاقة الهوية (مطلوب — اختر واحدًا)")}</Text>
                    {form.errors.idType && (
                      <Text fz="xs" c="red" role="alert">{translateDSNode(form.errors.idType)}</Text>
                    )}
                    <div className="sys-option-row">
                      <OptionCard icon={"file-text" as IconName} label={translateDS("شهادة ميلاد")} selected={form.values.idType === "birth"} onClick={() => { form.setFieldValue("idType", "birth"); form.setFieldValue("idFront", null); form.setFieldValue("idBack", null); }} />
                      <OptionCard icon={"id-card" as IconName} label={translateDS("بطاقة هوية")} selected={form.values.idType === "id"} onClick={() => { form.setFieldValue("idType", "id"); form.setFieldValue("birthCertificate", null); }} />
                    </div>
                  </Box>
                  {form.values.idType === "birth" && (
                    <FileField label={translateDS("شهادة الميلاد")} fieldId="birth-certificate" fieldName="birthCertificate" file={form.values.birthCertificate} onChange={(f) => {
                        form.setFieldValue("birthCertificate", f);
                        if (f) form.clearFieldError("birthCertificate");
                      }} existingPreviewUrl={existingBirthUrl} error={form.errors.birthCertificate as string | undefined} />
                  )}
                  {form.values.idType === "id" && (
                    <>
                      <FileField label={translateDS("وجه البطاقة (مطلوبة)")} fieldId="id-front" fieldName="idFront" file={form.values.idFront} onChange={(f) => {
                          form.setFieldValue("idFront", f);
                          if (f) form.clearFieldError("idFront");
                        }} existingPreviewUrl={existingIdFrontUrl} error={form.errors.idFront as string | undefined} />
                      <FileField label={translateDS("ظهر البطاقة (مطلوبة)")} fieldId="id-back" fieldName="idBack" file={form.values.idBack} onChange={(f) => {
                          form.setFieldValue("idBack", f);
                          if (f) form.clearFieldError("idBack");
                        }} existingPreviewUrl={existingIdBackUrl} error={form.errors.idBack as string | undefined} />
                    </>
                  )}
                </>
              )}
              <Select
                label={translateDS("المحافظة")}
                required
                placeholder={translateDS("اختر المحافظة")}
                options={EGYPT_GOVERNORATES.map((g) => ({ value: g.value, label: g.label }))}
                value={form.values.governorate}
                hint={autoGovRef.current ? translateDS("تم التعبئة تلقائيًا من الرقم القومي — يمكن تغييره") : undefined}
                error={form.errors.governorate as string | undefined}
                onChange={(v) => {
                  autoGovRef.current = null;
                  form.setFieldValue("governorate", v);
                }}
              />
              <Input
                label={translateDS("المدينة أو المنطقة")}
                required
                placeholder={translateDS("القاهرة الجديدة")}
                autoComplete="address-level2"
                {...(form.getInputProps as any)("city")}
              />
            </Stack>
          )}

          {step === 2 && (
            <Stack gap="md">
              <Title order={3}>{translateDS("الجزء الدراسي / المهني")}</Title>
              <Input label={translateDS("السنة الدراسية")} placeholder={translateDS("السنة الثالثة")} {...(form.getInputProps as any)("studentYear")} />
              <Box>
                <Text fz="sm" fw={600} mb={4}>{translateDS("المسار")}</Text>
                <div className="sys-option-row">
                  <OptionCard icon={"school" as IconName} label={translateDS("مدرسة")} selected={form.values.educationTrack === "school"} onClick={() => form.setFieldValue("educationTrack", "school")} />
                  <OptionCard icon={"building" as IconName} label={translateDS("جامعة")} selected={form.values.educationTrack === "university"} onClick={() => form.setFieldValue("educationTrack", "university")} />
                  <OptionCard icon={"briefcase" as IconName} label={translateDS("غير ذلك")} selected={form.values.educationTrack === "other"} onClick={() => form.setFieldValue("educationTrack", "other")} />
                </div>
              </Box>
              {form.values.educationTrack === "school" && <Input label={translateDS("اسم المدرسة")} {...(form.getInputProps as any)("schoolName")} />}
              {form.values.educationTrack === "university" && (
                <>
                  <Input label={translateDS("اسم الجامعة")} {...(form.getInputProps as any)("universityName")} />
                  <Input label={translateDS("الكلية")} {...(form.getInputProps as any)("collegeName")} />
                </>
              )}
              {form.values.educationTrack === "other" && <Textarea label={translateDS("وصف المسار")} rows={3} {...(form.getInputProps as any)("otherText")} />}
            </Stack>
          )}

          {step === 3 && !hideCommittee && (
            <Stack gap="md">
              <Title order={3}>{translateDS("اللجنة والدوافع")}</Title>
              <Text fz="sm" c="dimmed">{translateDS("اختر اللجنة التي ترغب في الانضمام إليها، ثم اكتب دوافعك بوضوح. هذه الإجابات تُقرأ بعناية أثناء مراجعة الطلب.")}</Text>
              <Select
                label={translateDS("اللجنة التي ترغب في الانضمام إليها")}
                required
                placeholder={translateDS("اختر اللجنة")}
                options={committees}
                value={form.values.committee}
                error={form.errors.committee as string | undefined}
                onChange={(v) => form.setFieldValue("committee", v)}
              />
              <Textarea
                label={translateDS("لماذا ترغب في التطوع في مبادرة SYS؟")}
                required
                rows={4}
                placeholder={translateDS("اشرح دافعك ورؤيتك للمشاركة في المبادرة.")}
                {...(form.getInputProps as any)("whySys")}
              />
              <Textarea
                label={
                  selectedCommittee
                    ? (getUIDirection() === "ltr" ? `Why did you choose ${translateDS(selectedCommittee.label)}?` : `لماذا اخترت لجنة ${selectedCommittee.label}؟`)
                    : translateDS("لماذا اخترت هذه اللجنة؟")
                }
                required
                rows={4}
                placeholder={translateDS("اشرح سبب اختيارك للجنة والمهارات التي تؤهلك للعمل فيها.")}
                {...(form.getInputProps as any)("whyCommittee")}
              />
            </Stack>
          )}

          <Group justify="space-between" mt="xl">
            <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0 || busy}>{translateDS("السابق")}</Button>
            {step < STEPS.length - 1 ? <Button onClick={next} disabled={busy}>{translateDS("التالي")}</Button> : <Button type="submit" disabled={busy} loading={busy}>{busy ? translateDS("جاري الإرسال…") : (submitLabel || translateDS("إرسال الطلب"))}</Button>}
          </Group>
        </form>
      </CardContent>
    </Card>
  );
}