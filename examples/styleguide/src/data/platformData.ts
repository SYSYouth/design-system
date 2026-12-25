export interface Committee {
  id: string;
  name: string;
  tagline: string;
  description: string;
  members: Array<{ name: string; title: string }>;
}

export interface PlatformEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  open: boolean;
  post?: { provider: string; caption: string; url: string };
}

export interface Partner {
  id: string;
  name: string;
  tier: string;
}

export interface TaskItem {
  id: string;
  title: string;
  status: "backlog" | "progress" | "review" | "done";
  assignee: string;
  points: number;
}

export interface Course {
  id: string;
  title: string;
  youtubeId: string;
  level: string;
}

export const committees: Committee[] = [
  { id: "c1", name: "لجنة الميديا", tagline: "التغطية والمحتوى", description: "تغطية الفعاليات وإنتاج المحتوى المرئي والمسموع.", members: [{ name: "Avirina Ayman", title: "قائد اللجنة" }, { name: "Mohammed Saeid", title: "عضو" }] },
  { id: "c2", name: "لجنة الماركتنج", tagline: "الوصول والنمو", description: "خطط الترويج وبناء المجتمع والشراكات الإعلامية.", members: [{ name: "Mayar Abdo", title: "قائد اللجنة" }] },
  { id: "c3", name: "لجنة التقنية", tagline: "البناء والأدوات", description: "تطوير المنصات والأدوات التقنية للفريق.", members: [{ name: "Malak Mostafa", title: "قائد اللجنة" }] },
  { id: "c4", name: "لجنة التطوع", tagline: "إدارة المتطوعين", description: "استقطاب المتطوعين ومتابعتهم.", members: [] },
  { id: "c5", name: "لجنة الفعاليات", tagline: "تنظيم الفعاليات", description: "تخطيط وتنفيذ الفعاليات والمسابقات.", members: [] },
  { id: "c6", name: "لجنة الشراكات", tagline: "بناء الشراكات", description: "التواصل مع الشركاء وإدارة الاتفاقيات.", members: [] },
  { id: "c7", name: "لجنة الموارد البشرية", tagline: "إدارة الفريق", description: "إدارة الأعضاء والنقاط والتقييم.", members: [] },
];

export const platformEvents: PlatformEvent[] = [
  { id: "e1", title: "يوم SYS التدريبي", date: "2026-07-20", location: "القاهرة", summary: "يوم تدريبي يجمع المتطوعين والشركاء في ورش وأنشطة.", open: true, post: { provider: "فيسبوك", caption: "إعلان الفعالية — انضم ليوم SYS التدريبي", url: "https://www.facebook.com/SYSYouth" } },
  { id: "e2", title: "مسابقة الابتكار", date: "2026-08-15", location: "أونلاين", summary: "مسابقة في مساري التقنية والفنون.", open: true },
];

export const partners: Partner[] = [
  { id: "p1", name: "خطوة شباب", tier: "official" },
  { id: "p2", name: "Acoliro", tier: "official" },
  { id: "p3", name: "Alpha Academy", tier: "supporting" },
  { id: "p4", name: "Kerma", tier: "supporting" },
  { id: "p5", name: "Avenix", tier: "media" },
];

export const tasks: TaskItem[] = [
  { id: "t1", title: "تصميم بوست الفعالية", status: "progress", assignee: "Avirina", points: 30 },
  { id: "t2", title: "مراجعة خطة الماركتنج", status: "review", assignee: "Mayar", points: 20 },
  { id: "t3", title: "إعداد منصة التسجيل", status: "backlog", assignee: "—", points: 40 },
  { id: "t4", title: "تحديث بيانات الأعضاء", status: "done", assignee: "Mohammed", points: 15 },
];

export const courses: Course[] = [
  { id: "co1", title: "أساسيات التصميم", youtubeId: "aqz-KE-bpKQ", level: "مبتدئ" },
  { id: "co2", title: "أساسيات التسويق الرقمي", youtubeId: "aqz-KE-bpKQ", level: "متوسط" },
];

export const leaderboard = [
  { rank: 1, name: "Avirina Ayman", points: 400 },
  { rank: 2, name: "Mayar Abdo", points: 200 },
  { rank: 3, name: "Malak Mostafa", points: 110 },
  { rank: 4, name: "Mohammed Saeid", points: 90 },
];