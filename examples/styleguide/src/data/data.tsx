import type { SiteConfig, StatItem, FAQItem, NewsItem, LeaderboardItem, ValueItem, CompetitionTrack, CompetitionStat, CompetitionRule, ProofItem, JudgingItem, QAItem, CompetitionFAQ, ArchitectureLayer, Identity, ComponentAPI, IconSize, BrandSwatch, TypeScaleItem, SpacingStep, RadiusItem, ElevationItem, DurationItem, ZIndexItem, NavTab } from "@sys/react";
import { WhatsAppIcon, FacebookIcon } from "@sys/react";

import {
  UserPlus, Ticket, Upload, Handshake, Newspaper as NewspaperIcon, Trophy,
  Users, GraduationCap, MessageCircle, Globe, School, Sparkles,
  Goal, Target, Gem, Code2, PenLine, Lightbulb, Wrench, Megaphone, Rocket,
  Image as ImageIcon, Monitor, AlertTriangle, Moon, Sun, ArrowLeft, Check,
  FileText, CheckCircle2, XCircle, Type, Ruler, Layers, MousePointerClick,
  Table as TableIcon, Bell, CircleDot,
} from "lucide-react";

export const sites: SiteConfig[] = [
  { id: "medical", label: "Medical Day", heading: "MEB × SYS", tagline: "تسجيل الحضور — MEB × SYS" },
  { id: "youth", label: "Youth Hub", heading: "SYS Youth", tagline: "شباب يدعم الشباب" },
  { id: "competition", label: "Competition", heading: "SYS Season 2", tagline: "مسابقة SYS للإبداع والابتكار" },
];

export const navTabs: NavTab[] = [
  { id: "system", label: "النظام", icon: <Sparkles size={14} /> },
  { id: "medical", label: "Medical Day", icon: <Users size={14} /> },
  { id: "youth", label: "Youth Hub", icon: <GraduationCap size={14} /> },
  { id: "competition", label: "Competition", icon: <Trophy size={14} /> },
];

export const medicalStats: StatItem[] = [
  { label: "رسوم الحضور", value: "100 جنيه مصري" },
  { label: "التاريخ", value: "2026-10-29" },
  { label: "المكان", value: "مركز الزمالك" },
];

export const medicalFaq: FAQItem[] = [
  { q: "هل أحتاج حساب Google للتسجيل؟", a: "نعم — التسجيل عبر Google يمنع التسجيلات المزيفة ويكمل بياناتك تلقائيا." },
  { q: "كيف أستلم تذكرة QR؟", a: "تظهر التذكرة مباشرة بعد التسجيل في صفحة «تذكرتي»، ويمكن طباعتها أو الاحتفاظ بها على الهاتف." },
  { q: "هل يمكنني تعديل بياناتي؟", a: "نعم، قبل تسجيل الحضور. بعد أول مسح يتم قفل التعديل." },
  { q: "كم رسوم التسجيل؟", a: "100 جنيه عبر فودافون كاش أو Instapay مع رفع صورة التحويل." },
];

export const medicalPartners = ["MEB Training Center", "SYS Youth", "Ministry of Youth & Sports", "Youth Development Pioneers"];

export const youthStats: StatItem[] = [
  { label: "عضو ومتطوع", value: "+500" },
  { label: "عضو مدرب", value: "+150" },
  { label: "شريك رسمي", value: "15" },
  { label: "محافظة", value: "27" },
];

export const youthNews: NewsItem[] = [
  { id: "1", title: "فتح باب التطوع من جديد", date: "2026-07-15", status: "Published" },
  { id: "2", title: "حدث قريب", date: "2026-07-20", status: "Published" },
  { id: "3", title: "SYS تواصل النمو", date: "2026-07-25", status: "Draft" },
];

export const youthPartners = [
  "خطوة شباب", "Acoliro", "MYOB", "Alpha Academy", "Frame House",
  "Banker's Lounge", "Kerma", "Avenix", "Corevia", "Zentrox",
];

const rankOrdinals = ["أول", "ثاني", "ثالث", "رابع", "خامس", "سادس", "سابع", "ثامن", "تاسع", "عاشر"];

export function rankOrdinal(n: number): string {
  return rankOrdinals[n - 1] ?? `#${n}`;
}

export const youthLeaderboard: LeaderboardItem[] = [
  { rank: 1, name: "Youssef Nabil", points: 950, badge: "Gold" },
  { rank: 2, name: "Nour El-Din", points: 880, badge: "Silver" },
  { rank: 3, name: "Mariam Tarek", points: 820, badge: "Bronze" },
  { rank: 4, name: "Khaled Samir", points: 760, badge: "" },
];

export const youthValues: ValueItem[] = [
  { icon: <Goal />, title: "رؤيتنا", body: "أن نكون الكيان الشبابي الأول في مصر لصناعة الأثر وتمكين جيل قادر على قيادة التغيير." },
  { icon: <Target />, title: "رسالتنا", body: "دعم الشباب عبر التدريب والفعاليات وبناء بيئة تعاون بين المبادرات والشركاء لتحقيق أثر مستدام." },
  { icon: <Gem />, title: "قيمنا", body: "الشغف، الالتزام، العمل الجماعي، والمصداقية — نصنع فرقا حقيقية بأخلاق واحترافية." },
];

export const YOUTH_HERO_IMG = "https://sys-youth-hub.lovable.app/__l5e/assets-v1/e4bf370e-b67c-449b-8c3f-f3dcf1fb3d7d/sys-hero.jpg";

export const compTracks: CompetitionTrack[] = [
  {
    id: "tech",
    tag: "مسار أول",
    icon: <Code2 size={13} />,
    title: "محور التكنولوجيا والابتكار",
    desc: "مشروعات وأفكار تقنية تقدم حلولا لمشكلات واقعية — النموذج الأولي مقبول، ولا يشترط تقديم منتج نهائي.",
    chips: ["الذكاء الاصطناعي", "البرمجة والتطبيقات", "الأمن السيبراني", "IoT", "EdTech", "HealthTech"],
    criteria: ["وضوح المشكلة", "مدى الابتكار", "إمكانية التطبيق", "الأثر المتوقع"],
  },
  {
    id: "arts",
    tag: "مسار ثان",
    icon: <PenLine size={13} />,
    title: "محور الأدب والفنون والإبداع",
    desc: "مواهب تعبر عن الرؤية والموهبة بالكلمة أو الصورة أو المحتوى الرقمي.",
    chips: ["القصة القصيرة", "الشعر", "الرسم", "التصوير", "تصميم جرافيك", "فيديو ومحتوى"],
    criteria: ["الأصالة", "الإبداع", "جودة التنفيذ", "التعبير"],
  },
];

export const compStats: CompetitionStat[] = [
  { label: "الفئة العمرية", value: "9 – 28" },
  { label: "المسارات", value: "2" },
  { label: "مشاركة واحدة", value: "لكل مشارك" },
  { label: "إثبات العمل", value: "إجباري" },
];

export const compRules: CompetitionRule[] = [
  { num: 1, title: "الفئة العمرية", body: "من 9 حتى 28 سنة — النظام يمنع الإرسال تلقائيا خارج النطاق." },
  { num: 2, title: "المجالات", body: "تسمح بمسار واحد فقط لكل مشارك، وبمشاركة واحدة لكل شخص: إما التكنولوجيا والابتكار أو الأدب والفنون والإبداع." },
  { num: 3, title: "إثبات العمل", body: "إرفاق صور لمراحل التنفيذ أو لقطات شاشة تثبت ملكية العمل — بحد أقصى 5 ملفات." },
  { num: 4, title: "التقييم", body: "الفكرة والإبداع · جودة التنفيذ · التأثير والابتكار." },
];

export const compProof: ProofItem[] = [
  { icon: <ImageIcon />, title: "صور مراحل التنفيذ", body: "قدم صورا توضح تطور العمل: المسودة الأولى، النسخ، التعديلات، أو تسلسل البناء." },
  { icon: <Monitor />, title: "لقطات شاشة", body: "للمشروعات التقنية: لقطات من بيئة التطوير أو الكود أو التشغيل أو النموذج الأولي." },
];

export const compJudging: JudgingItem[] = [
  { icon: <Lightbulb />, title: "الفكرة والإبداع" },
  { icon: <Wrench />, title: "جودة التنفيذ" },
  { icon: <Megaphone />, title: "التأثير والابتكار" },
  { icon: <Rocket />, title: "إمكانية التطوير" },
];

export const compQa: QAItem[] = [
  { icon: <Users size={14} />, label: "صديق / زميل" },
  { icon: <GraduationCap size={14} />, label: "عضو في SYS" },
  { icon: <WhatsAppIcon size={14} />, label: "قناة واتساب" },
  { icon: <FacebookIcon size={14} />, label: "فيسبوك" },
  { icon: <School size={14} />, label: "جامعة" },
  { icon: <Sparkles size={14} />, label: "جهة أخرى" },
];

export const compFaq: CompetitionFAQ[] = [
  { q: "من يحق له المشاركة؟", a: "أي شخص تتراوح فئته العمرية بين 9 و28 سنة." },
  { q: "هل يمكن التقديم في المسارين؟", a: "لا، يسمح بمسار واحد فقط وبمشاركة واحدة لكل مشارك." },
  { q: "كيف أتأكد من وصول مشاركتي؟", a: "يظهر لك رمز مشاركة مثل SYS-CMP-0001 بعد الإرسال — يرجى الاحتفاظ به." },
];

export const isValidEmail = (v: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

// Styleguide data
export const architecture: ArchitectureLayer[] = [
  { icon: <Layers />, file: "foundations.css", title: "الأساس", body: "توكنات محايدة للمواقع كلها: مسافات 4pt · سلم خطوط · زوايا · ظلال · حركة · z-index + reset موحد" },
  { icon: <Sparkles />, file: "themes.css", title: "الثيمات", body: "هوية كل موقع عبر data-site + الوضع عبر data-mode — تبدل توكنات الألوان فقط، لا تلمس السلوك أبدا" },
  { icon: <CircleDot />, file: "components.css", title: "المكونات", body: "تسمية موحدة: sys-<name> + <variant> + is-<state> — كل مكون يقرأ التوكن مباشرة، صفر قيم لون ثابتة داخله" },
];

export const identities: Identity[] = [
  { name: "Medical Day", persona: "طبي · رسمي · موثوق", changes: "Competition — أزرق SYS", fixed: "السلوك · الحركة · المقاسات" },
  { name: "Youth Hub", persona: "شبابي · طموح · مجتمعي", changes: "Competition — أزرق SYS", fixed: "السلوك · الحركة · المقاسات" },
  { name: "Competition", persona: "تنافسي · مشوق", changes: "Competition — أزرق SYS", fixed: "السلوك · الحركة · المقاسات" },
];

export const componentApi: ComponentAPI[] = [
  { name: "زر", base: ".sys-btn", variants: "primary · primary-blue · dark · outline · outline-light · ghost · ghost-light · icon", states: "is-active · disabled · lg · sm · block" },
  { name: "سويتش", base: ".sys-switch", variants: "— (role=switch)", states: "aria-checked true/false" },
  { name: "حقل", base: ".sys-field + .sys-input", variants: "—", states: "valid · invalid · disabled" },
  { name: "وسم", base: ".sys-tag", variants: "ok · warn", states: "—" },
  { name: "شيب", base: ".sys-chip", variants: "chip-btn (تفاعلي)", states: "is-on" },
  { name: "تنبيه", base: ".sys-notice", variants: "info · ok · warn", states: "—" },
  { name: "جدول", base: ".sys-table", variants: "zebra · compact · selectable · stack", states: "is-selected" },
  { name: "توست", base: ".sys-toast", variants: "ok · err", states: "is-show" },
  { name: "بطاقة", base: ".sys-card", variants: "dark · alt · track-card", states: "sys-lift" },
  { name: "صفحة", base: ".sys-page", variants: "— (انتقال)", states: "أنيميشن دخول واحد عند التبديل" },
];

export const iconSizes: IconSize[] = [
  { context: "أزرار (default)", size: "16px" },
  { context: "أزرار sm", size: "14px" },
  { context: "أزرار lg", size: "18px" },
  { context: "chips", size: "14px" },
  { context: "tags", size: "12px" },
  { context: "icon bubbles", size: "20px" },
];

export const rulesList: string[] = [
  "RTL أصلا: كل مكون مبني على inset-inline و margin-inline — لا شيء مربوط بيمين أو شمال ثابت",
  "خط Cairo لكل العناوين والنصوص — والوزن هو ما يميز المستويات، لا الديكور",
  "أيقونات lucide فقط — ممنوع الإيموجي في أي مكون",
  "ممنوع letter-spacing على أي نص عربي (يفكك اتصال الحروف) — التمييز بالوزن والحجم واللون",
  "مقاس الأيقونة يأتي من CSS حسب السياق — لا size يدوي لكل instance",
  "تفاعل واحد للأزرار في النظام كله: hover يرتفع 1px · active scale(.97) · focus ring — الألوان تتغير، السلوك لا يتغير أبدا",
  "بداية كل صفحة موحدة: شارة «…مفتوح الآن» + CTA أساسي + CTA ثانوي أيقوني",
];

export const iconSet = [
  UserPlus, Ticket, Upload, Handshake, Trophy, Users, GraduationCap, MessageCircle,
  Globe, School, Sparkles, Goal, Target, Gem, Code2, PenLine, Lightbulb, Wrench,
  Megaphone, Rocket, ImageIcon, Monitor, AlertTriangle, Moon, Sun, ArrowLeft, Check,
  FileText, NewspaperIcon, Bell, MousePointerClick, TableIcon, Ruler, Type, Layers,
  CircleDot, CheckCircle2, XCircle,
];

export const brandSwatches: BrandSwatch[] = [
  { name: "Brand · SYS Blue", sw: ["brand-50", "brand-100", "brand-200", "brand-300", "brand-400", "brand-500", "brand-600", "brand-700", "brand-800", "brand-900", "brand-950"] },
  { name: "Ink · المحايدات", sw: ["ink-50", "ink-100", "ink-200", "ink-300", "ink-400", "ink-500", "ink-600", "ink-700", "ink-800", "ink-900", "ink-950"] },
];

export const typeScale: TypeScaleItem[] = [
  { token: "--text-hero", sample: "شباب يدعم الشباب", note: "عناوين الصفحات · h1" },
  { token: "--text-3xl", sample: "أحدث الأخبار", note: "عناوين الأقسام · h2" },
  { token: "--text-xl", sample: "نموذج التسجيل", note: "عناوين البطاقات" },
  { token: "--text-lg", sample: "رؤيتنا ورسالتنا", note: "عناوين فرعية" },
  { token: "--text-md", sample: "نظام تصميم موحد لكل مواقع SYS", note: "النص الافتراضي · body" },
  { token: "--text-sm", sample: "نصوص المساعدات", note: "نص ثانوي · forms" },
  { token: "--text-xs", sample: "2026 · سجل", note: "وسوم ومساعدات" },
  { token: "--text-2xs", sample: "27 محافظة", note: "eyebrow / code" },
];

export const spacingSteps: SpacingStep[] = [
  { token: "--space-1", value: "4px" }, { token: "--space-2", value: "8px" }, { token: "--space-3", value: "12px" }, { token: "--space-4", value: "16px" },
  { token: "--space-5", value: "20px" }, { token: "--space-6", value: "24px" }, { token: "--space-8", value: "32px" }, { token: "--space-10", value: "40px" },
  { token: "--space-12", value: "48px" }, { token: "--space-16", value: "64px" },
];

export const radiiL: RadiusItem[] = [
  { token: "--radius-xs", value: "8px", usage: "وسوم صغيرة" },
  { token: "--radius-sm", value: "10px", usage: "أزرار + chips" },
  { token: "--radius-md", value: "14px", usage: "حقول · التوست" },
  { token: "--radius-lg", value: "16px", usage: "بطاقات · جداول" },
  { token: "--radius-xl", value: "24px", usage: "أسطح كبيرة" },
  { token: "--radius-full", value: "999px", usage: "عناصر دائرية" },
];

export const elevations: ElevationItem[] = [
  { token: "elev-1", value: "0 1px 2px rgba(6, 18, 39, .05), 0 1px 3px rgba(6, 18, 39, .07)" },
  { token: "elev-2", value: "0 4px 10px -6px rgba(6, 18, 39, .14), 0 2px 6px rgba(6, 18, 39, .06)" },
  { token: "elev-3", value: "0 14px 34px -14px rgba(6, 18, 39, .20)" },
  { token: "elev-4", value: "0 28px 60px -28px rgba(6, 18, 39, .32)" },
  { token: "elev-5", value: "0 34px 70px -34px rgba(6, 18, 39, .45)" },
];

export const durationsL: DurationItem[] = [
  { token: "--dur-1", value: "110ms", usage: "hover / press" },
  { token: "--dur-2", value: "180ms", usage: "الانتقالات القياسية" },
  { token: "--dur-3", value: "260ms", usage: "دخول الأسطح · انتقال الصفحات" },
  { token: "--dur-4", value: "420ms", usage: "دخول الـ hero" },
];

export const zIndexes: ZIndexItem[] = [
  { token: "--z-base", value: "0" }, { token: "--z-raised", value: "10" }, { token: "--z-sticky", value: "50" }, { token: "--z-overlay", value: "100" }, { token: "--z-modal", value: "200" },
];