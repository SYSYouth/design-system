import React from "react";
import { Group, Text, Stack } from "@mantine/core";
import {
  Button,
  ButtonGroup,
  Input,
  Textarea,
  Select,
  FormRow,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  StatCard,
  Table,
  SimpleTable,
  CellText,
  Toast,
  ToastContainer,
  Notice,
  Badge,
  Tag,
  Chip,
  ChipGroup,
  Header,
  Footer,
  Section,
  Container,
  Grid,
  Hero,
  StatGrid,
  BadgeOpen,
  Modal,
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  Tabs,
  Menu,
  Pagination,
  Skeleton,
  Progress,
  EmptyState,
  ErrorState,
  VolunteerForm,
  Tooltip,
  Drawer,
  ErrorBoundary,
  Divider,
  Avatar,
  Search,
  DataTable,
  AreaChart,
  BarChart,
  ChartFrame,
  DonutChart,
  LineChart,
  PieChart,
  ScatterChart,
  Sparkline,
  Icon,
  iconMap,
  type IconName,
  iconSizes,
  WhatsAppIcon,
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  LinkedinIcon,
  XIcon,
  EGYPT_GOVERNORATES,
  normalizeNationalId,
  parseEgyptianNationalId,
  isValidEgyptianNationalId,
  EGYPT_MOBILE_PREFIXES,
  VALIDATION_RULES,
  FIELD_PRESETS,
  Accordion,
  AdminPanel,
  AdvancedTable,
  Alert,
  AppShell,
  ArticleEditor,
  ArticleView,
  AuditLog,
  Breadcrumb,
  Combobox,
  CommitteeCard,
  ContentImporter,
  CourseCard,
  CoursePlayer,
  EditableTable,
  EventCard,
  MediaLibrary,
  MemberProfile,
  NotificationBell,
  PartnershipCard,
  PartnershipRequestForm,
  PerformanceChart,
  PointsBadge,
  PointsLedger,
  RichEditor,
  RoleManager,
  SchemaForm,
  SettingsPage,
  Steps,
  TaskBoard,
  Upload,
  extractMentions,
  sanitizeHtml,
  useClickOutside,
  useClipboard,
  useCounter,
  useDebouncedValue,
  useDisclosure,
  useInterval,
  useLocalStorage,
  useMediaQuery,
  useToggle,
} from "@sys/react";
import type { DocPage, DocItem, Status } from "./types";

const v = (name: string, node: React.ReactNode) => ({ name, node });

/* الأمثلة التفاعلية (Modal/Drawer) تبدأ مغلقة: فتحها مباشرة في الصفحة كان يغطي
   التوثيق كله ويمنع أي تفاعل. */
function ModalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>فتح النافذة</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="نافذة تجريبية">
        <Text fz="sm">محتوى النافذة. الإغلاق بـEscape أو بالزر أو بالنقر على الخلفية.</Text>
        <Group mt="md" justify="flex-end">
          <Button size="sm" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
          <Button size="sm" onClick={() => setOpen(false)}>تأكيد</Button>
        </Group>
      </Modal>
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>فتح اللوحة</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="لوحة جانبية">
        <Text fz="sm">تُفتح من جهة البداية (اليمين في RTL) وتُغلق بـEscape.</Text>
      </Drawer>
    </>
  );
}

const tableRows = [
  { id: "1", name: "أحمد علي", track: "تقنية", points: 920 },
  { id: "2", name: "سارة محمد", track: "فنون", points: 870 },
  { id: "3", name: "محمود حسن", track: "تقنية", points: 810 },
];

const chartSeries = [
  { date: "سبتمبر", a: 120, b: 80 },
  { date: "أكتوبر", a: 200, b: 140 },
  { date: "نوفمبر", a: 300, b: 210 },
];

const donutData = [
  { name: "تقنية", value: 400, color: "primary.6" },
  { name: "فنون", value: 300, color: "primary.4" },
  { name: "كتابة", value: 200, color: "primary.2" },
];

const page = (
  id: string,
  title: string,
  category: string,
  status: Status,
  purpose: string,
  items: DocItem[],
): DocPage => ({ id, title, category, status, purpose, items });

export const categories = [
  "إجراءات",
  "إدخال نص",
  "اختيار",
  "احتواء",
  "تنقل",
  "تواصل",
  "تصور بيانات",
  "خطافات وأدوات",
  "بيانات",
  "أيقونات",
] as const;

export const registry: DocPage[] = [
  page("button", "Button", "إجراءات", "stable", "أزرار للإجراءات الأساسية والثانوية بأحجام وحالات مختلفة.", [
    {
      name: "Button",
      purpose: "زر.performable لتنفيذ إجراء. يدعم variants وأحجام وحالات تحميل.",
      whenUse: ["إجراء رئيسي واحد لكل شاشة", "تأكيد أو إرسال نموذج"],
      whenNot: ["التنقل بين الصفحات (استخدم رابط)", "إجراءات متعددة متساوية (استخدم ButtonGroup)"],
      props: [
        { name: "variant", type: "primary | dark | outline | ghost | …", def: "primary", desc: "نمط الزر البصري." },
        { name: "size", type: "xs | sm | md | lg", def: "md", desc: "حجم الزر." },
        { name: "block", type: "boolean", def: "false", desc: "عرض كامل." },
        { name: "loading", type: "boolean", def: "false", desc: "حالة التحميل." },
        { name: "leftIcon / rightIcon", type: "ReactNode", desc: "أيقونة بداية/نهاية." },
      ],
      variants: [
        v("primary", <Button variant="primary">أساسي</Button>),
        v("dark", <Button variant="dark">داكن</Button>),
        v("outline", <Button variant="outline">محدّد</Button>),
        v("ghost", <Button variant="ghost">شفّاف</Button>),
        v("loading", <Button loading>تحميل</Button>),
        v("disabled", <Button disabled>معطّل</Button>),
      ],
      code: `<Button variant="primary" size="md">أساسي</Button>`,
      a11y: ["زر HTML أصلي: Enter/Space", "حالة loading تُعلن aria-busy", "focus ring 2px"],
      doDont: { do: "إجراء رئيسي واحد لكل قسم", dont: "زرّان أساسيان في نفس النافذة" },
    },
    {
      name: "ButtonGroup",
      purpose: "تجميع أزرار متساوية في صف واحد.",
      props: [{ name: "ariaLabel", type: "string", desc: "تسمية المجموعة لقارئ الشاشة." }],
      variants: [
        v(
          "group",
          <ButtonGroup ariaLabel="مجموعة">
            <Button variant="outline" size="sm">يسار</Button>
            <Button variant="outline" size="sm">وسط</Button>
            <Button variant="outline" size="sm">يمين</Button>
          </ButtonGroup>,
        ),
      ],
      code: `<ButtonGroup ariaLabel="مجموعة"><Button>…</Button></ButtonGroup>`,
      a11y: ["role=group مع aria-label"],
    },
  ]),

  page("input", "Inputs", "إدخال نص", "stable", "حقول إدخال النصوص والاختيار مع التحقق والأيقونات.", [
    {
      name: "Input",
      purpose: "حقل نص مع label وhint وerror وأيقونات.",
      props: [
        { name: "label", type: "string", required: true, desc: "التسمية." },
        { name: "hint", type: "string", desc: "نص مساعد." },
        { name: "error", type: "string", desc: "رسالة خطأ." },
        { name: "type", type: "text | email | tel | url | number", def: "text", desc: "نوع الحقل (يضبط dir تلقائيًا)." },
        { name: "leftIcon / rightIcon", type: "ReactNode", desc: "أيقونات." },
      ],
      variants: [
        v("default", <Input label="الاسم" placeholder="أدخل اسمك" />),
        v("error", <Input label="البريد" type="email" error="بريد غير صالح" />),
        v("with icon", <Input label="البريد الإلكتروني" type="email" placeholder="name@example.com" />),
      ],
      code: `<Input label="الاسم" placeholder="أدخل اسمك" />`,
      a11y: ["label مرتبط بـ id", "aria-invalid عند الخطأ", "dir=ltr للبريد/الهاتف"],
      doDont: { do: "label ظاهر دائمًا", dont: "placeholder بديل عن label" },
    },
    {
      name: "Textarea",
      purpose: "حقل نص متعدد الأسطر.",
      props: [
        { name: "label", type: "string", required: true, desc: "التسمية." },
        { name: "error", type: "string", desc: "رسالة خطأ." },
      ],
      variants: [v("default", <Textarea label="ملاحظات" placeholder="اكتب…" rows={3} />)],
      code: `<Textarea label="ملاحظات" />`,
      a11y: ["label مرتبط", "resize vertical"],
    },
    {
      name: "Select",
      purpose: "قائمة اختيار من خيارات محددة.",
      props: [
        { name: "label", type: "string", required: true, desc: "التسمية." },
        { name: "options", type: "{value,label}[]", required: true, desc: "الخيارات." },
        { name: "error", type: "string", desc: "رسالة خطأ." },
      ],
      variants: [
        v(
          "default",
          <Select
            label="المحافظة"
            placeholder="اختر المحافظة"
            options={EGYPT_GOVERNORATES.slice(0, 4).map((g) => ({ value: g.value, label: g.label }))}
          />,
        ),
      ],
      code: `<Select label="المحافظة" options={options} />`,
      a11y: ["قائمة SYS بـ combobox", "RTL أصلي"],
    },
    {
      name: "Search",
      purpose: "حقل بحث مع مسح.",
      props: [
        { name: "onClear", type: "() => void", desc: "تنفيذ عند المسح." },
        { name: "value / onChange", type: "string / (e) => void", desc: "قيمة/تغيير." },
      ],
      variants: [v("default", <Search value="" onChange={() => {}} onClear={() => {}} />)],
      code: `<Search value={q} onChange={setQ} onClear={() => setQ("")} />`,
      a11y: ["type=search", "زر مسح مسمّى"],
    },
    {
      name: "FormRow",
      purpose: "توزيع الحقول في صف/أعمدة.",
      props: [{ name: "columns", type: "1 | 2 | 3 | 4", def: "2", desc: "عدد الأعمدة." }],
      variants: [
        v(
          "2 cols",
          <FormRow columns={2}>
            <Input label="الاسم" />
            <Input label="الهاتف" type="tel" />
          </FormRow>,
        ),
      ],
      code: `<FormRow columns={2}><Input …/><Input …/></FormRow>`,
      a11y: ["شبكة CSS فقط"],
    },
  ]),

  page("selection", "اختيار", "اختيار", "stable", "عناصر الاختيار: صح/خطأ، راديو، مفتاح، وشرائح.", [
    {
      name: "Checkbox",
      purpose: "مربع اختيار.",
      props: [
        { name: "label", type: "ReactNode", desc: "التسمية." },
        { name: "indeterminate", type: "boolean", desc: "حالة جزئية." },
      ],
      variants: [v("default", <Checkbox label="أوافق" checked readOnly />), v("indeterminate", <Checkbox label="جزئي" indeterminate readOnly />)],
      code: `<Checkbox label="أوافق" />`,
      a11y: ["input checkbox أصلي", "indeterminate عبر property"],
    },
    {
      name: "Radio",
      purpose: "زر اختيار مفرد.",
      props: [{ name: "label", type: "ReactNode", desc: "التسمية." }],
      variants: [v("default", <Radio value="a" label="خيار أ" readOnly checked />)],
      code: `<Radio value="a" label="خيار أ" />`,
      a11y: ["input radio أصلي"],
    },
    {
      name: "RadioGroup",
      purpose: "مجموعة راديو بحصر اختيار واحد.",
      props: [
        { name: "name", type: "string", required: true, desc: "اسم المجموعة." },
        { name: "value / onChange", type: "string / (v) => void", desc: "القيمة/التغيير." },
        { name: "orientation", type: "horizontal | vertical", def: "horizontal", desc: "الاتجاه." },
      ],
      variants: [
        v(
          "group",
          <RadioGroup name="t" value="a" onChange={() => {}} ariaLabel="اختيار">
            <Radio value="a" label="أ" />
            <Radio value="b" label="ب" />
          </RadioGroup>,
        ),
      ],
      code: `<RadioGroup name="t" value={v} onChange={setV}>…</RadioGroup>`,
      a11y: ["role=radiogroup", "تنقل بالأسهم"],
    },
    {
      name: "Switch",
      purpose: "مفتاح تبديل.",
      props: [
        { name: "checked", type: "boolean", required: true, desc: "الحالة." },
        { name: "onChange", type: "(b) => void", required: true, desc: "التغيير." },
        { name: "label", type: "ReactNode", desc: "التسمية." },
      ],
      variants: [v("default", <Switch checked={false} onChange={() => {}} label="تفعيل" />)],
      code: `<Switch checked={v} onChange={setV} label="تفعيل" />`,
      a11y: ["role=switch", "aria-checked"],
    },
    {
      name: "Chip",
      purpose: "شريحة اختيار/تصفية.",
      props: [
        { name: "selected", type: "boolean", desc: "محددة." },
        { name: "onClick", type: "() => void", desc: "النقر." },
      ],
      variants: [v("default", <Chip selected onClick={() => {}}>تقنية</Chip>), v("outline", <Chip variant="outline">فنون</Chip>)],
      code: `<Chip selected onClick={…}>تقنية</Chip>`,
      a11y: ["زر قابل للتركيز", "aria-pressed"],
    },
    {
      name: "ChipGroup",
      purpose: "تجميع شرائح.",
      props: [{ name: "ariaLabel", type: "string", desc: "تسمية المجموعة." }],
      variants: [v("group", <ChipGroup ariaLabel="خيارات"><Chip>أ</Chip><Chip>ب</Chip></ChipGroup>)],
      code: `<ChipGroup ariaLabel="خيارات">…</ChipGroup>`,
      a11y: ["role=group"],
    },
  ]),

  page("card", "Card & surfaces", "احتواء", "stable", "بطاقات وأسطح لعرض المحتوى والإحصائيات.", [
    {
      name: "Card",
      purpose: "سطح ورقة مع عنوان ومحتوى وتذييل.",
      props: [
        { name: "variant", type: "default | alt | dark | track", def: "default", desc: "نمط السطح." },
        { name: "lift", type: "boolean", def: "false", desc: "ظل مرتفع." },
        { name: "padding", type: "none | sm | md | lg", def: "md", desc: "الحشو." },
      ],
      variants: [
        v("default", <Card style={{ minWidth: 280 }}><CardHeader title="عنوان" /><CardContent>محتوى البطاقة.</CardContent></Card>),
        v("dark", <Card variant="dark" style={{ minWidth: 280 }}><CardHeader title="داكن" /><CardContent>محتوى.</CardContent></Card>),
      ],
      code: `<Card><CardHeader title="عنوان" /><CardContent>…</CardContent></Card>`,
      a11y: ["بنية دلالية بسيطة"],
      doDont: { do: "عنوان واضح لكل بطاقة", dont: "بطاقات بلا عنوان" },
    },
    {
      name: "CardHeader",
      purpose: "رأس البطاقة: عنوان/أيقونة/إجراء.",
      props: [
        { name: "title", type: "string", required: true, desc: "العنوان." },
        { name: "subtitle", type: "ReactNode", desc: "وصف." },
        { name: "number", type: "number", desc: "رقم خطوة." },
        { name: "action", type: "ReactNode", desc: "عنصر تحكم." },
      ],
      variants: [v("header", <CardHeader title="عنوان" subtitle="وصف" number={1} />)],
      code: `<CardHeader title="عنوان" subtitle="وصف" />`,
      a11y: ["عنوان قابل للقراءة"],
    },
    {
      name: "CardContent",
      purpose: "جسم البطاقة.",
      props: [],
      variants: [v("content", <CardContent>محتوى.</CardContent>)],
      code: `<CardContent>…</CardContent>`,
      a11y: ["—"],
    },
    {
      name: "CardFooter",
      purpose: "تذييل البطاقة مع محاذاة.",
      props: [{ name: "align", type: "start | center | end | between", def: "start", desc: "المحاذاة." }],
      variants: [v("footer", <CardFooter align="between"><Text fz="sm">إجمالي</Text><Button size="sm">تفاصيل</Button></CardFooter>)],
      code: `<CardFooter align="between">…</CardFooter>`,
      a11y: ["—"],
    },
    {
      name: "StatCard",
      purpose: "بطاقة رقم/إحصائية مع اتجاه.",
      props: [
        { name: "value", type: "string | number", required: true, desc: "القيمة." },
        { name: "label", type: "string", required: true, desc: "الوصف." },
        { name: "trend", type: "{value,positive}", desc: "اتجاه." },
      ],
      variants: [
        v("default", <StatCard value="1,240" label="مشارك" />),
        v("trend", <StatCard value="320" label="مقبول" trend={{ value: "+12%", positive: true }} />),
      ],
      code: `<StatCard value="320" label="مقبول" trend={{ value: "+12%", positive: true }} />`,
      a11y: ["نص واضح التباين"],
    },
    {
      name: "Modal",
      purpose: "نافذة منبثقة تحبس التركيز.",
      props: [
        { name: "open", type: "boolean", required: true, desc: "مفتوحة." },
        { name: "onClose", type: "() => void", required: true, desc: "الإغلاق." },
        { name: "title", type: "ReactNode", desc: "العنوان." },
      ],
      variants: [v("modal (مغلق افتراضيًا)", <ModalDemo />)],
      code: `<Modal open={open} onClose={close} title="نافذة">…</Modal>`,
      a11y: ["focus trap", "Escape للإغلاق", "aria-modal"],
    },
    {
      name: "Drawer",
      purpose: "لوحة جانبية منزلقة.",
      props: [
        { name: "open", type: "boolean", required: true, desc: "مفتوحة." },
        { name: "onClose", type: "() => void", required: true, desc: "الإغلاق." },
        { name: "side", type: "start | end | top | bottom", def: "start", desc: "الجهة." },
      ],
      variants: [v("drawer (مغلق افتراضيًا)", <DrawerDemo />)],
      code: `<Drawer open={open} onClose={close} title="لوحة" side="start">…</Drawer>`,
      a11y: ["focus trap", "Escape"],
    },
    {
      name: "Divider",
      purpose: "فاصل أفقي/رأسي.",
      props: [{ name: "vertical", type: "boolean", def: "false", desc: "رأسي." }],
      variants: [v("divider", <Divider />)],
      code: `<Divider />`,
      a11y: ["role=separator"],
    },
    {
      name: "Avatar",
      purpose: "صورة رمزية بالأحرف الأولى.",
      props: [
        { name: "src", type: "string", desc: "الصورة." },
        { name: "name", type: "string", desc: "الاسم (للأحرف الأولى)." },
        { name: "size", type: "sm | md | lg", def: "md", desc: "الحجم." },
      ],
      variants: [v("avatar", <Avatar name="أحمد علي" />), v("lg", <Avatar name="سارة" size="lg" />)],
      code: `<Avatar name="أحمد علي" size="md" />`,
      a11y: ["alt/name بديل"],
    },
    {
      name: "Table",
      purpose: "جدول بيانات مع تحديد وفرز اختياري.",
      props: [
        { name: "columns", type: "TableColumn[]", required: true, desc: "الأعمدة." },
        { name: "data", type: "T[]", required: true, desc: "الصفوف." },
        { name: "keyExtractor", type: "(row) => string", required: true, desc: "مفتاح الصف." },
        { name: "selectedKeys / onSelectionChange", type: "Set / (s) => void", desc: "التحديد." },
      ],
      variants: [
        v(
          "table",
          <Table
            columns={[
              { key: "name", header: "الاسم", sortable: true },
              { key: "points", header: "النقاط", numeric: true, sortable: true },
            ]}
            data={tableRows}
            keyExtractor={(r) => r.id}
          />,
        ),
      ],
      code: `<Table columns={columns} data={rows} keyExtractor={(r) => r.id} />`,
      a11y: ["<table> دلالي", "aria-sort عند الفرز"],
    },
    {
      name: "SimpleTable",
      purpose: "جدول ثابت من رؤوس وصفوف.",
      props: [
        { name: "headers", type: "ReactNode[]", required: true, desc: "الرؤوس." },
        { name: "rows", type: "ReactNode[][]", required: true, desc: "الصفوف." },
      ],
      variants: [v("simple", <SimpleTable headers={["اسم", "نقاط"]} rows={[["أحمد", "920"]]} />)],
      code: `<SimpleTable headers={headers} rows={rows} />`,
      a11y: ["<table> دلالي"],
    },
    {
      name: "CellText",
      purpose: "نص خلية مع قص اختياري.",
      props: [{ name: "truncate", type: "boolean", desc: "قص النص." }],
      variants: [v("cell", <CellText truncate>نص طويل…</CellText>)],
      code: `<CellText truncate>…</CellText>`,
      a11y: ["—"],
    },
    {
      name: "DataTable",
      purpose: "جدول Mantine مع بحث/فرز/ترقيم/تحديد.",
      props: [
        { name: "columns", type: "DataTableColumn[]", required: true, desc: "الأعمدة." },
        { name: "data", type: "T[]", required: true, desc: "الصفوف." },
        { name: "keyExtractor", type: "(row) => string", required: true, desc: "مفتاح الصف." },
        { name: "pageSize", type: "number", def: "10", desc: "حجم الصفحة." },
      ],
      variants: [
        v(
          "datatable",
          <DataTable
            columns={[
              { key: "name", header: "الاسم", sortable: true },
              { key: "points", header: "النقاط", sortable: true, numeric: true },
            ]}
            data={tableRows}
            keyExtractor={(r) => r.id}
            pageSize={5}
          />,
        ),
      ],
      code: `<DataTable columns={columns} data={rows} keyExtractor={(r) => r.id} />`,
      a11y: ["بحث/ترقيم مسمّى", "aria-sort"],
    },
  ]),

  page("navigation", "تنقل & layout", "تنقل", "stable", "تخطيط الصفحة والتنقل بين الأقسام.", [
    {
      name: "Header",
      purpose: "شريط علوي مع تبويبات ووضع داكن.",
      props: [
        { name: "siteHeading", type: "string", required: true, desc: "اسم الموقع." },
        { name: "tabs / activeTab / onTabChange", type: "Tab[] / string / (id) => void", desc: "التبويبات." },
        { name: "mode / onModeToggle", type: "light | dark / () => void", desc: "الوضع." },
      ],
      variants: [v("header", <Header siteHeading="SYS" siteTagline="v3" tabs={[{ id: "a" as any, label: "أ" }]} activeTab={"a" as any} onTabChange={() => {}} mode="light" onModeToggle={() => {}} />)],
      code: `<Header siteHeading="SYS" tabs={tabs} activeTab={tab} onTabChange={setTab} />`,
      a11y: ["nav landmarks", "aria-current"],
    },
    {
      name: "Footer",
      purpose: "تذييل الصفحة.",
      props: [
        { name: "siteHeading", type: "string", required: true, desc: "اسم الموقع." },
        { name: "links", type: "{label,href}[]", desc: "روابط." },
      ],
      variants: [v("footer", <Footer siteHeading="SYS" siteTagline="v3" links={[{ label: "من نحن", href: "#" }]} />)],
      code: `<Footer siteHeading="SYS" links={links} />`,
      a11y: ["contentinfo landmark"],
    },
    {
      name: "Section",
      purpose: "قسم بعرض وخلفيات.",
      props: [{ name: "background", type: "default | muted | hero", def: "default", desc: "الخلفية." }],
      variants: [v("section", <Section background="muted"><Container>محتوى.</Container></Section>)],
      code: `<Section background="muted"><Container>…</Container></Section>`,
      a11y: ["<section> دلالي"],
    },
    {
      name: "Container",
      purpose: "حاوية عرض centered.",
      props: [{ name: "size", type: "sm | md | lg | xl", def: "lg", desc: "أقصى عرض." }],
      variants: [v("container", <Container size="md"><Text>محتوى.</Text></Container>)],
      code: `<Container size="lg">…</Container>`,
      a11y: ["—"],
    },
    {
      name: "Grid",
      purpose: "شبكة مرنة.",
      props: [
        { name: "columns", type: "number", def: "2", desc: "عدد الأعمدة." },
        { name: "gap", type: "sm | md | lg", def: "md", desc: "المسافة." },
      ],
      variants: [v("grid", <Grid columns={2}><Card>١</Card><Card>٢</Card></Grid>)],
      code: `<Grid columns={3} gap="lg">…</Grid>`,
      a11y: ["—"],
    },
    {
      name: "Hero",
      purpose: "قسم رئيسي بعنوان وأزرار وإحصائيات.",
      props: [
        { name: "title", type: "ReactNode", required: true, desc: "العنوان (يدعم {accent})." },
        { name: "primaryCta / secondaryCta", type: "{label,onClick}", desc: "أزرار." },
        { name: "stats", type: "{value,label}[]", desc: "إحصائيات." },
      ],
      variants: [v("hero", <Hero title="مبادرة {accent}" subtitle="وصف" primaryCta={{ label: "ابدأ", onClick: () => {} }} stats={[{ value: "1200+", label: "متطوع" }]} />)],
      code: `<Hero title="مبادرة {accent}" primaryCta={{ label: "ابدأ", onClick }} />`,
      a11y: ["عنوان H1", "روابط/أزرار مسمّاة"],
    },
    {
      name: "StatGrid",
      purpose: "شبكة إحصائيات.",
      props: [{ name: "stats", type: "{value,label}[]", required: true, desc: "الإحصائيات." }],
      variants: [v("statgrid", <StatGrid stats={[{ value: "320", label: "مشارك" }, { value: "12", label: "جائزة" }]} />)],
      code: `<StatGrid stats={stats} />`,
      a11y: ["—"],
    },
    {
      name: "BadgeOpen",
      purpose: "شارة حالة (مفتوح/جديد).",
      props: [],
      variants: [v("badgeopen", <BadgeOpen>التسجيل مفتوح</BadgeOpen>)],
      code: `<BadgeOpen>التسجيل مفتوح</BadgeOpen>`,
      a11y: ["نص واضح"],
    },
    {
      name: "Tabs",
      purpose: "تبويبات.",
      props: [
        { name: "items", type: "TabItem[]", required: true, desc: "التبويبات." },
        { name: "active / onChange", type: "string / (id) => void", required: true, desc: "النشط/التغيير." },
      ],
      variants: [
        v(
          "tabs",
          <Tabs
            active="one"
            onChange={() => {}}
            items={[
              { id: "one", label: "واحد", content: <Text>محتوى ١</Text> },
              { id: "two", label: "اثنان", content: <Text>محتوى ٢</Text> },
            ]}
          />,
        ),
      ],
      code: `<Tabs items={items} active={tab} onChange={setTab} />`,
      a11y: ["role=tablist/tab/tabpanel", "تنقل بالأسهم"],
    },
    {
      name: "Menu",
      purpose: "قائمة منسدلة.",
      props: [
        { name: "trigger", type: "ReactNode", required: true, desc: "عنصر الفتح." },
        { name: "items", type: "MenuItem[]", required: true, desc: "العناصر." },
      ],
      variants: [v("menu", <Menu trigger={<Button size="xs">القائمة</Button>} items={[{ id: "a", label: "تعديل", onSelect: () => {} }]} />)],
      code: `<Menu trigger={<Button>…</Button>} items={items} />`,
      a11y: ["role=menu", "تنقل بالأسهم", "Escape"],
    },
    {
      name: "Pagination",
      purpose: "ترقيم صفحات.",
      props: [
        { name: "page", type: "number", required: true, desc: "الصفحة." },
        { name: "pageCount", type: "number", required: true, desc: "العدد." },
        { name: "onChange", type: "(p) => void", required: true, desc: "التغيير." },
      ],
      variants: [v("pagination", <Pagination page={1} pageCount={5} onChange={() => {}} />)],
      code: `<Pagination page={page} pageCount={n} onChange={setPage} />`,
      a11y: ["nav pagination", "aria-current"],
    },
  ]),

  page("communication", "Feedback & status", "تواصل", "stable", "إشعارات وشارات وحالات تقدم وتنبيهات.", [
    {
      name: "Badge",
      purpose: "شارة حالة صغيرة.",
      props: [
        { name: "variant", type: "default | ok | warn | err | primary", def: "default", desc: "النوع." },
        { name: "dot", type: "boolean", desc: "نقطة." },
      ],
      variants: [v("default", <Badge>افتراضي</Badge>), v("ok", <Badge variant="ok">مقبول</Badge>), v("err", <Badge variant="err">خطأ</Badge>)],
      code: `<Badge variant="ok">مقبول</Badge>`,
      a11y: ["نص + لون (لا لون فقط)"],
    },
    {
      name: "Tag",
      purpose: "وسم قابل للإزالة.",
      props: [
        { name: "removable", type: "boolean", desc: "قابل للإزالة." },
        { name: "onRemove", type: "() => void", desc: "الإزالة." },
      ],
      variants: [v("tag", <Tag removable onRemove={() => {}}>وسم</Tag>)],
      code: `<Tag removable onRemove={…}>وسم</Tag>`,
      a11y: ["زر إزالة مسمّى"],
    },
    {
      name: "Notice",
      purpose: "تنبيه بمستوى (info/ok/warn/err).",
      props: [
        { name: "variant", type: "info | ok | warn | err", def: "info", desc: "المستوى." },
        { name: "title", type: "string", desc: "العنوان." },
        { name: "dismissible", type: "boolean", desc: "قابل للإغلاق." },
      ],
      variants: [v("info", <Notice variant="info" title="معلومة">رسالة.</Notice>), v("warn", <Notice variant="warn" title="تنبيه">انتبه.</Notice>)],
      code: `<Notice variant="ok" title="تم">رسالة.</Notice>`,
      a11y: ["role=alert/ status حسب المستوى"],
    },
    {
      name: "Toast",
      purpose: "إشعار مؤقت.",
      props: [
        { name: "message", type: "string", required: true, desc: "النص." },
        { name: "type", type: "ok | err | info", def: "ok", desc: "النوع." },
        { name: "onClose", type: "() => void", desc: "الإغلاق." },
      ],
      variants: [v("toast", <Toast message="تم الحفظ" />)],
      code: `<Toast message="تم الحفظ" type="ok" />`,
      a11y: ["aria-live", "زر إغلاق"],
    },
    {
      name: "ToastContainer",
      purpose: "حاوية إشعارات متعددة.",
      props: [
        { name: "toasts", type: "Toast[]", required: true, desc: "الإشعارات." },
        { name: "onClose", type: "(id) => void", required: true, desc: "الإغلاق." },
      ],
      variants: [v("container", <ToastContainer toasts={[{ id: "1", message: "واحد" }, { id: "2", message: "اثنان", type: "err" }]} onClose={() => {}} />)],
      code: `<ToastContainer toasts={toasts} onClose={close} />`,
      a11y: ["منطقة إشعارات"],
    },
    {
      name: "Progress",
      purpose: "شريط تقدم.",
      props: [
        { name: "value", type: "number", def: "0", desc: "القيمة." },
        { name: "max", type: "number", def: "100", desc: "الحد." },
        { name: "label", type: "string", desc: "تسمية." },
      ],
      variants: [v("progress", <Progress value={60} label="تقدم" />)],
      code: `<Progress value={60} />`,
      a11y: ["role=progressbar", "aria-valuenow"],
    },
    {
      name: "Skeleton",
      purpose: "تحميل هيكلي.",
      props: [
        { name: "width / height", type: "number | string", desc: "الأبعاد." },
        { name: "circle", type: "boolean", desc: "دائري." },
      ],
      variants: [v("skeleton", <Skeleton height={16} />), v("circle", <Skeleton circle height={40} width={40} />)],
      code: `<Skeleton height={16} />`,
      a11y: ["aria-hidden أثناء التحميل"],
    },
    {
      name: "Tooltip",
      purpose: "تلميح عند التحويم/التركيز.",
      props: [
        { name: "content", type: "ReactNode", required: true, desc: "المحتوى." },
        { name: "side", type: "top | bottom | start | end", def: "top", desc: "الجهة." },
      ],
      variants: [v("tooltip", <Tooltip content="تلميح"><Button size="xs" variant="outline">هدف</Button></Tooltip>)],
      code: `<Tooltip content="تلميح"><Button>…</Button></Tooltip>`,
      a11y: ["role=tooltip", "يظهر بالتركيز"],
    },
    {
      name: "EmptyState",
      purpose: "حالة فراغ.",
      props: [
        { name: "title", type: "string", required: true, desc: "العنوان." },
        { name: "body", type: "ReactNode", desc: "الوصف." },
        { name: "action", type: "ReactNode", desc: "إجراء." },
      ],
      variants: [v("empty", <EmptyState title="لا توجد بيانات" body="أضف أول عنصر." />)],
      code: `<EmptyState title="لا توجد بيانات" />`,
      a11y: ["نص واضح"],
    },
    {
      name: "VolunteerForm",
      purpose: "استمارة تطوع متعددة الخطوات (٣ خطوات) بتحقق لكل حقل قبل الانتقال، ووضعان: تسجيل عام ومسابقة.",
      whenUse: ["تسجيل متطوعين أو مشاركين في مبادرة", "نماذج طويلة تُقسّم لخطوات"],
      whenNot: ["نموذج من ٢–٣ حقول؛ استخدم Inputs مباشرة"],
      props: [
        { name: "mode", type: "'general' | 'competition'", def: "general", desc: "المسابقة تطلب الرقم القومي ولا تطلب المستندات." },
        { name: "onSubmit", type: "(values: VolunteerValues) => void", desc: "يُنادى ببيانات النموذج بعد التحقق الكامل." },
        { name: "className", type: "string", desc: "يُمرّر إلى البطاقة الحاوية." },
      ],
      variants: [v("general", <VolunteerForm mode="general" onSubmit={() => {}} />)],
      code: `<VolunteerForm mode="general" onSubmit={(values) => save(values)} />`,
      a11y: [
        "حقول مرتبطة بتسمياتها عبر id/label",
        "أزرار الخطوات أزرار حقيقية مع aria-current للخطوة الحالية",
        "أخطاء الحقول تُعلَن عبر aria-describedby",
      ],
    },
    {
      name: "ErrorState",
      purpose: "حالة خطأ مع إعادة محاولة.",
      props: [
        { name: "title", type: "string", def: "حدث خطأ", desc: "العنوان." },
        { name: "onRetry", type: "() => void", desc: "إعادة المحاولة." },
      ],
      variants: [v("error", <ErrorState title="تعذر التحميل" onRetry={() => {}} />)],
      code: `<ErrorState onRetry={refetch} />`,
      a11y: ["role=alert"],
    },
    {
      name: "ErrorBoundary",
      purpose: "حدود خطأ React لالتقاط الأخطاء وعرض واجهة بديلة.",
      props: [
        { name: "children", type: "ReactNode", required: true, desc: "المكونات الطفلة." },
        { name: "fallback", type: "ReactNode", desc: "واجهة بديلة عند الخطأ." },
        { name: "onError", type: "(error, info) => void", desc: "معالج الخطأ." },
        { name: "resetKeys", type: "any[]", desc: "مفاتيح إعادة الضبط." },
      ],
      variants: [v("boundary", <ErrorBoundary><Text>محتوى آمن</Text></ErrorBoundary>)],
      code: `<ErrorBoundary fallback={<p>حدث خطأ</p>}><App /></ErrorBoundary>`,
      a11y: ["role=alert"],
    },
  ]),

  page("charts", "Charts", "تصور بيانات", "beta", "مخططات Mantine جاهزة للبيانات.", [
    {
      name: "ChartFrame",
      purpose: "إطار يمنح المخطط اسمًا وصوليًا وأسطورة وجدول بيانات نصيًا.",
      whenUse: ["كل مخطط بيانات يراه المستخدم", "حين تُستخدم ألوان متعددة للسلاسل"],
      whenNot: ["مخططات مصغّرة زخرفية بحتة داخل خلية جدول (استخدم aria-hidden)"],
      props: [
        { name: "title", type: "string", required: true, desc: "اسم المخطط، ويُعرض كتعليق مرئي." },
        { name: "description", type: "string", desc: "وصف أطول يُقرأ لقارئ الشاشة." },
        { name: "legend", type: "{label,color}[]", desc: "أسطورة تربط اللون بالاسم." },
        { name: "dataTable", type: "{columns,rows,caption?}", desc: "بديل جدولي للبيانات (يُخفى بصريًا)." },
      ],
      variants: [
        v(
          "frame",
          <ChartFrame
            title="المشاركات الشهرية"
            description="سبتمبر 120، أكتوبر 200، نوفمبر 300."
            legend={[{ label: "المشاركات", color: "var(--site-accent)" }]}
            dataTable={{ columns: ["الشهر", "المشاركات"], rows: chartSeries.map((d) => [d.date, d.a]) }}
          >
            <BarChart h={140} data={chartSeries} dataKey="date" xAxisProps={{ reversed: true }} series={[{ name: "a", color: "primary.6" }]} />
          </ChartFrame>,
        ),
      ],
      code: `<ChartFrame title="المشاركات الشهرية" dataTable={{ columns, rows }}>\n  <BarChart data={data} dataKey="date" series={series} />\n</ChartFrame>`,
      a11y: ["role=img + aria-label", "جدول بديل للقارئ", "أسطورة لا تعتمد على اللون"],
      doDont: { do: "اسم وصفي + جدول بيانات", dont: "مخطط بلا اسم ولا بديل نصي" },
    },
    {
      name: "AreaChart",
      purpose: "مخطط مساحي.",
      props: [
        { name: "data", type: "any[]", required: true, desc: "البيانات." },
        { name: "dataKey", type: "string", required: true, desc: "مفتاح المحور." },
        { name: "series", type: "Series[]", required: true, desc: "السلاسل." },
      ],
      variants: [
        v(
          "area",
          <ChartFrame
            title="المشاركات الشهرية"
            description="نمو المشاركات على ثلاثة أشهر: سبتمبر 120، أكتوبر 200، نوفمبر 300."
            legend={[
              { label: "المشاركات", color: "var(--site-accent)" },
              { label: "المقبول", color: "var(--brand-300)" },
            ]}
            dataTable={{
              columns: ["الشهر", "المشاركات", "المقبول"],
              rows: chartSeries.map((d) => [d.date, d.a, d.b]),
            }}
          >
            <AreaChart
              h={220}
              data={chartSeries}
              dataKey="date"
              xAxisProps={{ reversed: true }}
              series={[{ name: "a", color: "primary.6" }, { name: "b", color: "primary.3" }]}
            />
          </ChartFrame>,
        ),
      ],
      code: `<ChartFrame title="المشاركات الشهرية" dataTable={{ columns, rows }}>\n  <AreaChart data={data} dataKey="date" series={series} />\n</ChartFrame>`,
      a11y: ["role=img مع اسم وصفي", "جدول بيانات مخفي للقارئ", "أسطورة بجانب اللون"],
    },
    {
      name: "BarChart",
      purpose: "مخطط أعمدة.",
      props: [{ name: "data / dataKey / series", type: "any[] / string / Series[]", required: true, desc: "البيانات." }],
      variants: [
        v(
          "bar",
          <ChartFrame
            title="المشاركات حسب الشهر"
            description="أعمدة بعدد المشاركات لكل شهر من سبتمبر إلى نوفمبر."
            legend={[{ label: "المشاركات", color: "var(--site-accent)" }]}
            dataTable={{ columns: ["الشهر", "المشاركات"], rows: chartSeries.map((d) => [d.date, d.a]) }}
          >
            <BarChart h={220} data={chartSeries} dataKey="date" xAxisProps={{ reversed: true }} series={[{ name: "a", color: "primary.6" }]} />
          </ChartFrame>,
        ),
      ],
      code: `<BarChart data={data} dataKey="date" series={series} />`,
      a11y: ["role=img مع اسم وصفي", "جدول بيانات مخفي"],
    },
    {
      name: "DonutChart",
      purpose: "مخطط دائري (donut).",
      props: [{ name: "data", type: "Cell[]", required: true, desc: "الخلايا." }],
      variants: [
        v(
          "donut",
          <ChartFrame
            title="توزيع المشاركين على المسارات"
            description="تقنية 400، فنون 300، كتابة 200."
            legend={[
              { label: "تقنية", color: "var(--site-accent)" },
              { label: "فنون", color: "var(--brand-400)" },
              { label: "كتابة", color: "var(--brand-200)" },
            ]}
            dataTable={{ columns: ["المسار", "العدد"], rows: donutData.map((d) => [d.name, d.value]) }}
          >
            <DonutChart
              h={240}
              data={donutData}
              paddingAngle={2}
              withLabels
              withLabelsLine={false}
              labelsType="value"
              withTooltip
              tooltipDataSource="segment"
            />
          </ChartFrame>,
        ),
      ],
      code: `<DonutChart data={data} />`,
      a11y: ["الرقم داخل كل قطاع بلا خطوط ربط", "أسطورة تسمّي الفئات", "تلميح عند التحويم"],
    },
    {
      name: "LineChart",
      purpose: "مخطط خطي.",
      props: [{ name: "data / dataKey / series", type: "any[] / string / Series[]", required: true, desc: "البيانات." }],
      variants: [
        v(
          "line",
          <ChartFrame
            title="اتجاه المشاركات"
            description="خط صاعد من 120 في سبتمبر إلى 300 في نوفمبر."
            dataTable={{ columns: ["الشهر", "المشاركات"], rows: chartSeries.map((d) => [d.date, d.a]) }}
          >
            <LineChart h={220} data={chartSeries} dataKey="date" xAxisProps={{ reversed: true }} series={[{ name: "a", color: "primary.6" }]} />
          </ChartFrame>,
        ),
      ],
      code: `<LineChart data={data} dataKey="date" series={series} />`,
      a11y: ["role=img مع اسم وصفي", "جدول بيانات مخفي"],
    },
    {
      name: "PieChart",
      purpose: "مخطط دائري (pie).",
      props: [{ name: "data", type: "Cell[]", required: true, desc: "الخلايا." }],
      variants: [
        v(
          "pie",
          <ChartFrame
            title="توزيع المشاركين (دائري)"
            description="تقنية 400، فنون 300، كتابة 200."
            legend={[
              { label: "تقنية", color: "var(--site-accent)" },
              { label: "فنون", color: "var(--brand-400)" },
              { label: "كتابة", color: "var(--brand-200)" },
            ]}
            dataTable={{ columns: ["المسار", "العدد"], rows: donutData.map((d) => [d.name, d.value]) }}
          >
            <PieChart
              h={260}
              data={donutData}
              paddingAngle={2}
              withLabels
              labelsPosition="outside"
              withLabelsLine
              labelsType="value"
              withTooltip
              tooltipDataSource="segment"
            />
          </ChartFrame>,
        ),
      ],
      code: `<PieChart data={data} labelsPosition="inside" labelsType="value" />`,
      a11y: ["الرقم داخل القطاع", "أسطورة تسمّي الفئات", "تلميح عند التحويم"],
    },
    {
      name: "ScatterChart",
      purpose: "مخطط تشتت.",
      props: [{ name: "data / dataKey", type: "ScatterChartSeries[] / {x,y}", required: true, desc: "البيانات." }],
      variants: [
        v(
          "scatter",
          <ChartFrame
            title="تشتت العينات"
            description="ثلاث نقاط: (10، 20)، (20، 40)، (30، 25)."
            dataTable={{ columns: ["x", "y"], rows: [[10, 20], [20, 40], [30, 25]] }}
          >
            <ScatterChart
              h={220}
              data={[
                {
                  name: "نقاط",
                  color: "primary.6",
                  data: [
                    { x: 10, y: 20 },
                    { x: 20, y: 40 },
                    { x: 30, y: 25 },
                  ],
                },
              ]}
              dataKey={{ x: "x", y: "y" }}
            />
          </ChartFrame>,
        ),
      ],
      code: `<ScatterChart data={[{ name, color, data: [{ x, y }] }]} dataKey={{ x: "x", y: "y" }} />`,
      a11y: ["بديل نصي"],
    },
    {
      name: "Sparkline",
      purpose: "مخطط مصغّر.",
      props: [{ name: "data", type: "number[]", required: true, desc: "القيم." }],
      variants: [
        v(
          "spark",
          <ChartFrame title="اتجاه سريع" description="قيم مصغّرة: 10، 20، 15، 30، 25.">
            <Sparkline w={120} h={40} data={[10, 20, 15, 30, 25]} />
          </ChartFrame>,
        ),
      ],
      code: `<Sparkline data={values} />`,
      a11y: ["بديل نصي"],
    },
  ]),

  page("hooks", "Hooks & provider", "خطافات وأدوات", "utility", "خطافات السلوك والمزوّد والثيم.", [
    {
      name: "SysProvider",
      purpose: "يغلّف التطبيق بمحرك Mantine وثيم SYS وRTL.",
      props: [
        { name: "mode", type: "light | dark", def: "light", desc: "الوضع." },
        { name: "direction", type: "rtl | ltr", def: "rtl", desc: "الاتجاه." },
        { name: "site", type: "medical | youth | competition", def: "youth", desc: "السياق." },
      ],
      variants: [v("provider", <SysProviderInline />)],
      code: `<SysProvider mode="light" direction="rtl" site="youth">…</SysProvider>`,
      a11y: ["يضبط dir وcolor-scheme"],
    },
    {
      name: "useTheme",
      purpose: "الوصول لمصدر الثيم الوحيد (mode/direction/site).",
      props: [],
      variants: [v("hook", <Text fz="sm">{"const { mode, toggleMode } = useTheme()"}</Text>)],
      code: `const { mode, toggleMode } = useTheme();`,
      a11y: ["—"],
    },
    {
      name: "ThemeContext",
      purpose: "السياق الذي يوفّره SysProvider (يُستهلك عبر useTheme).",
      props: [],
      variants: [v("util", <code>{'import { ThemeContext } from "@sys/react";'}</code>)],
      code: `import { ThemeContext } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "useMode",
      purpose: "إدارة الوضع الفاتح/الداكن مع الحفظ.",
      props: [],
      variants: [v("hook", <Text fz="sm">{"const { mode, toggleMode } = useMode()"}</Text>)],
      code: `const { mode, toggleMode } = useMode();`,
      a11y: ["يحترم prefers-color-scheme"],
    },
    {
      name: "useScrollThreshold",
      purpose: "إرجاع true عند تجاوز عتبة التمرير.",
      props: [{ name: "threshold", type: "number", def: "8", desc: "العتبة." }],
      variants: [v("hook", <Text fz="sm">const scrolled = useScrollThreshold(8)</Text>)],
      code: `const scrolled = useScrollThreshold(8);`,
      a11y: ["—"],
    },
    {
      name: "useReveal",
      purpose: "إظهار تدريجي عند الظهور (IntersectionObserver).",
      props: [],
      variants: [v("hook", <Text fz="sm">const ref = useReveal()</Text>)],
      code: `const ref = useReveal();`,
      a11y: ["يحترم reduced-motion"],
    },
    {
      name: "useStaggeredReveal",
      purpose: "إظهار متتابع لعناصر (يأخذ dependency).",
      props: [{ name: "dependency", type: "unknown", required: true, desc: "يعيد تشغيل الكشف عند تغيّره." }],
      variants: [v("hook", <Text fz="sm">{"const ref = useStaggeredReveal(dep)"}</Text>)],
      code: `const ref = useStaggeredReveal(dep);`,
      a11y: ["يحترم reduced-motion"],
    },
    {
      name: "useToast",
      purpose: "إدارة قائمة إشعارات.",
      props: [],
      variants: [v("hook", <Text fz="sm">{"const { toast, showToast, hideToast } = useToast()"}</Text>)],
      code: `const { toast, showToast, hideToast } = useToast();`,
      a11y: ["—"],
    },
    {
      name: "useForm",
      purpose: "إدارة نماذج Mantine مع التحقق.",
      props: [],
      variants: [v("hook", <Text fz="sm">{"const form = useForm({ initialValues, validate })"}</Text>)],
      code: `const form = useForm({ initialValues: { name: "" } });`,
      a11y: ["—"],
    },
    {
      name: "toast",
      purpose: "جسر إشعارات Mantine (success/error/info).",
      props: [],
      variants: [v("util", <Text fz="sm">{"toast.success({ message: \"تم\" })"}</Text>)],
      code: `toast.success({ message: "تم الحفظ" });`,
      a11y: ["aria-live"],
    },
    {
      name: "notifications",
      purpose: "إعادة تصدير إشعارات Mantine.",
      props: [],
      variants: [v("util", <Text fz="sm">{"notifications.show({ message })"}</Text>)],
      code: `notifications.show({ message: "تنبيه" });`,
      a11y: ["—"],
    },
    {
      name: "sysTheme",
      purpose: "ثيم Mantine المشتق من توكنات SYS.",
      props: [],
      variants: [v("util", <code>{'import { sysTheme } from "@sys/react";'}</code>)],
      code: `import { sysTheme } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "SYS_BRAND",
      purpose: "مصفوفة درجات الأزرق (M3 primary tones).",
      props: [],
      variants: [v("util", <Group gap={4}>{["#eff6ff", "#dbeafe", "#bfdbfe", "#93c5fd", "#60a5fa", "#2f80ee", "#1667e8", "#0f52bd", "#0d3f92", "#0b2655"].map((c) => <span key={c} style={{ width: 18, height: 18, borderRadius: 4, background: c, display: "inline-block" }} title={c} />)}</Group>)],
      code: `import { SYS_BRAND } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "SYS_INK",
      purpose: "مصفوفة درجات الرمادي المحايد.",
      props: [],
      variants: [v("util", <Text fz="sm">SYS_INK: neutral tones</Text>)],
      code: `import { SYS_INK } from "@sys/react";`,
      a11y: ["—"],
    },
  ]),

  page("data", "Data & validation", "بيانات", "utility", "بيانات مصرية ودوال تحقق وحقول جاهزة.", [
    {
      name: "EGYPT_GOVERNORATES",
      purpose: "قائمة محافظات مصر (value/label).",
      props: [],
      variants: [v("data", <Text fz="sm">{EGYPT_GOVERNORATES.length} محافظة — القاهرة، الجيزة، …</Text>)],
      code: `import { EGYPT_GOVERNORATES } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "isValidPhone",
      purpose: "تحقق عام من رقم الهاتف.",
      props: [{ name: "value", type: "string", required: true, desc: "الرقم." }],
      variants: [v("util", <Text fz="sm">isValidPhone("01012345678") → true</Text>)],
      code: `isValidPhone("01012345678");`,
      a11y: ["—"],
    },
    {
      name: "isValidEgyptianMobile",
      purpose: "تحقق من رقم موبايل مصري (11 رقم).",
      props: [{ name: "value", type: "string", required: true, desc: "الرقم." }],
      variants: [v("util", <Text fz="sm">isValidEgyptianMobile("01012345678") → true</Text>)],
      code: `isValidEgyptianMobile("01012345678");`,
      a11y: ["—"],
    },
    {
      name: "isShortEgyptianMobile",
      purpose: "يكشف رقم موبايل مصري ناقص خانة (10 أرقام بدل 11).",
      props: [{ name: "value", type: "string", required: true, desc: "الرقم." }],
      variants: [v("util", <Text fz="sm">{"isShortEgyptianMobile('0102651076') → true"}</Text>)],
      code: `isShortEgyptianMobile("0102651076");`,
      a11y: ["—"],
    },
    {
      name: "normalizePhone",
      purpose: "تطبيع رقم الهاتف.",
      props: [{ name: "value", type: "string", required: true, desc: "الرقم." }],
      variants: [v("util", <Text fz="sm">normalizePhone("+20 101 234 5678")</Text>)],
      code: `normalizePhone("+20 101 234 5678");`,
      a11y: ["—"],
    },
    {
      name: "FIELD_PRESETS",
      purpose: "إعدادات جاهزة للحقول (dir/placeholder).",
      props: [],
      variants: [v("data", <Text fz="sm">{Object.keys(FIELD_PRESETS).join(" · ")}</Text>)],
      code: `import { FIELD_PRESETS } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "isValidArabicName",
      purpose: "اسم عربي إلزامي: 3 فأكثر، حروف عربية فقط (بدون إنجليزي/أرقام).",
      props: [{ name: "value", type: "string", required: true, desc: "الاسم." }],
      variants: [v("util", <Text fz="sm">{"isValidArabicName('أحمد علي') → true"}</Text>)],
      code: `isValidArabicName("أحمد علي");`,
      a11y: ["—"],
    },
    {
      name: "isValidEnglishName",
      purpose: "اسم إنجليزي اختياري: حروف إنجليزية فقط.",
      props: [{ name: "value", type: "string", required: true, desc: "الاسم." }],
      variants: [v("util", <Text fz="sm">{"isValidEnglishName('Ahmed Ali') → true"}</Text>)],
      code: `isValidEnglishName("Ahmed Ali");`,
      a11y: ["—"],
    },
    {
      name: "isValidEmail",
      purpose: "تحقق قياسي من البريد الإلكتروني.",
      props: [{ name: "value", type: "string", required: true, desc: "البريد." }],
      variants: [v("util", <Text fz="sm">{"isValidEmail('a@b.com') → true"}</Text>)],
      code: `isValidEmail("ahmed@example.com");`,
      a11y: ["—"],
    },
    {
      name: "normalizeNationalId",
      purpose: "تطبيع الرقم القومي: يحوّل الأرقام العربية ويحذف غير الأرقام.",
      props: [{ name: "raw", type: "string", required: true, desc: "الرقم كما كتبه المستخدم." }],
      variants: [v("util", <Text fz="sm">{"normalizeNationalId('٣٠١٠١٢٣٤٥٦٧٨٩٠') → 30101234567890"}</Text>)],
      code: `normalizeNationalId("٣٠١٠١٢٣٤٥٦٧٨٩٠");`,
      a11y: ["—"],
    },
    {
      name: "parseEgyptianNationalId",
      purpose: "تحليل الرقم القومي: تاريخ الميلاد، النوع، المحافظة، وميلاد خارج مصر.",
      props: [{ name: "raw", type: "string", required: true, desc: "الرقم القومي (١٤ رقمًا)." }],
      variants: [v("util", <Text fz="sm">parseEgyptianNationalId(&quot;30001011234567&quot;) → dob/gender/governorateCode</Text>)],
      code: `const { dob, gender, governorateCode } = parseEgyptianNationalId(id);`,
      a11y: ["—"],
    },
    {
      name: "isValidEgyptianNationalId",
      purpose: "تحقق سريع من صحة الرقم القومي (تاريخ صحيح + كود محافظة معروف).",
      props: [{ name: "raw", type: "string", required: true, desc: "الرقم القومي." }],
      variants: [v("util", <Text fz="sm">{"isValidEgyptianNationalId('30001011234567') → true"}</Text>)],
      code: `isValidEgyptianNationalId(value);`,
      a11y: ["—"],
    },
    {
      name: "EGYPT_MOBILE_PREFIXES",
      purpose: "البادئات الرسمية للموبايل المصري (010/011/012/015).",
      props: [],
      variants: [v("data", <Text fz="sm">{EGYPT_MOBILE_PREFIXES.join(" · ")}</Text>)],
      code: `import { EGYPT_MOBILE_PREFIXES } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "VALIDATION_RULES",
      purpose: "قواعد الحقول جاهزة للعرض (قوانين أولًا).",
      props: [],
      variants: [v("data", <Text fz="sm">{VALIDATION_RULES.length} قواعد</Text>)],
      code: `import { VALIDATION_RULES } from "@sys/react";`,
      a11y: ["—"],
    },
  ]),

  page("icons", "Icons", "أيقونات", "stable", "أيقونات Lucide وعلامات التواصل الاجتماعي.", [
    {
      name: "Icon",
      purpose: "مغلف أيقونة بأحجام.",
      props: [
        { name: "name", type: "IconName", required: true, desc: "اسم الأيقونة." },
        { name: "size", type: "IconSizeKey", def: "md", desc: "الحجم." },
      ],
      variants: [
        v("icons", <Group gap="md"><Icon name="arrow-left" /><Icon name="check" /><Icon name="search" /><Icon name="goal" /></Group>),
        v(
          "gallery",
          <div className="doc-icon-grid">
            {Object.keys(iconMap).map((name) => (
              <div className="doc-icon-cell" key={name} title={name}>
                <Icon name={name as IconName} size={22} />
                <span className="doc-icon-name">{name}</span>
              </div>
            ))}
          </div>,
        ),
      ],
      code: `<Icon name="arrow-left" size="md" />`,
      a11y: ["aria-hidden افتراضيًا"],
    },
    {
      name: "WhatsAppIcon",
      purpose: "أيقونة واتساب.",
      props: [],
      variants: [v("whatsapp", <WhatsAppIcon size={24} />)],
      code: `<WhatsAppIcon size={24} />`,
      a11y: ["aria-hidden"],
    },
    {
      name: "FacebookIcon",
      purpose: "أيقونة فيسبوك.",
      props: [],
      variants: [v("facebook", <FacebookIcon size={24} />)],
      code: `<FacebookIcon size={24} />`,
      a11y: ["aria-hidden"],
    },
    {
      name: "InstagramIcon",
      purpose: "أيقونة إنستغرام.",
      props: [],
      variants: [v("instagram", <InstagramIcon size={24} />)],
      code: `<InstagramIcon size={24} />`,
      a11y: ["aria-hidden"],
    },
    {
      name: "TikTokIcon",
      purpose: "أيقونة تيك توك.",
      props: [],
      variants: [v("tiktok", <TikTokIcon size={24} />)],
      code: `<TikTokIcon size={24} />`,
      a11y: ["aria-hidden"],
    },
    {
      name: "LinkedinIcon",
      purpose: "أيقونة لينكدإن.",
      props: [],
      variants: [v("linkedin", <LinkedinIcon size={24} />)],
      code: `<LinkedinIcon size={24} />`,
      a11y: ["aria-hidden"],
    },
    {
      name: "XIcon",
      purpose: "أيقونة منصة X (تويتر سابقًا).",
      props: [],
      variants: [v("x", <XIcon size={24} />)],
      code: `<XIcon size={24} />`,
      a11y: ["aria-hidden"],
    },
    {
      name: "iconMap",
      purpose: "خريطة أسماء الأيقونات إلى مكوناتها.",
      props: [],
      variants: [v("util", <Text fz="sm">{"iconMap[\"arrow-left\"]"}</Text>)],
      code: `import { iconMap } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "getIcon",
      purpose: "إرجاع مكوّن الأيقونة بالاسم.",
      props: [{ name: "name", type: "IconName", required: true, desc: "الاسم." }],
      variants: [v("util", <Text fz="sm">{"getIcon(\"check\")"}</Text>)],
      code: `getIcon("check");`,
      a11y: ["—"],
    },
    {
      name: "iconSizes",
      purpose: "مقاسات الأيقونات المتاحة.",
      props: [],
      variants: [v("util", <Text fz="sm">{Object.keys(iconSizes).join(" · ")}</Text>)],
      code: `import { iconSizes } from "@sys/react";`,
      a11y: ["—"],
    },
    {
      name: "getIconSize",
      purpose: "إرجاع قيمة المقاس بالاسم.",
      props: [{ name: "key", type: "IconSizeKey", required: true, desc: "المقاس." }],
      variants: [v("util", <Text fz="sm">{"getIconSize(\"md\")"}</Text>)],
      code: `getIconSize("md");`,
      a11y: ["—"],
    },
  ]),
  page("domain", "Domain components", "مكوّنات النطاق", "beta", "مكوّنات domain الخاصة بـ SYSYouth (المقالات، المساقات، النقاط، الملفات، إلخ).", [
    {
      name: "AdminPanel",
      purpose: "لوحة إدارة مع تبويبات وجداول قابلة للتعديل وصلاحيات.",
      props: [],
      variants: [v("panel", <Text fz="sm">AdminPanel (لوحة إدارة)</Text>)],
      code: `<AdminPanel />`,
      a11y: ["role=tablist/tab", "مزامنة props مع state"],
    },
    {
      name: "AdvancedTable",
      purpose: "جدول متقدم مع فرز، فلترة، وتسجيلات مجمعة.",
      props: [],
      variants: [v("table", <Text fz="sm">AdvancedTable (جدول متقدم)</Text>)],
      code: `<AdvancedTable columns={columns} data={rows} />`,
      a11y: ["aria-sort", "caption", "مفاتيح مستقرة"],
    },
    {
      name: "Accordion",
      purpose: "قائمة قابلة للطي مع عناوين ومحتوى مطوي.",
      props: [{ name: "children", type: "ReactNode", required: true, desc: "عناصر الأكورديون." }],
      variants: [v("default", <Text fz="sm">Accordion (مكوّن قابل للطي)</Text>)],
      code: `<Accordion><Accordion.Item value="a"><AccordionTrigger>البند</AccordionTrigger><AccordionContent>المحتوى</AccordionContent></Accordion.Item></Accordion>`,
      a11y: ["role=region", "aria-controls", "id على الزر"],
    },
    {
      name: "Alert",
      purpose: "رسالة تنبيه مع مستوى خطورة (info/success/warning/error).",
      props: [{ name: "variant", type: "info | success | warning | error", def: "info", desc: "نوع التنبيه." }],
      variants: [v("alert", <Text fz="sm">Alert (رسالة تنبيه)</Text>)],
      code: `<Alert color="red">تنبيه عاجل</Alert>`,
      a11y: ["role=alert فقط لـ error/warning/success"],
    },
    {
      name: "Result",
      purpose: "حالة نتيجة (نجاح/خطأ/فارغ) مع أيقونة ونص وإجراء.",
      props: [],
      variants: [v("result", <Text fz="sm">Result (حالة نتيجة)</Text>)],
      code: `<Result title="تمت العملية بنجاح" />`,
      a11y: ["—"],
    },
    {
      name: "AppShell",
      purpose: "غلاف تطبيق مع شريط رأسي ورئيسي وجانبي.",
      props: [],
      variants: [v("shell", <Text fz="sm">AppShell (غلاف تطبيق)</Text>)],
      code: `<AppShell>…</AppShell>`,
      a11y: ["—"],
    },
    {
      name: "ArticleEditor",
      purpose: "محرر مقال مع عنوان، متعاونين، غني النصوص، ومنشن.",
      props: [{ name: "onSave", type: "(data) => void | Promise", required: true, desc: "دالة الحفظ." }],
      variants: [v("editor", <Text fz="sm">ArticleEditor (محرر مقال)</Text>)],
      code: `<ArticleEditor users={users} mentionUsers={users} onSave={handleSave} />`,
      a11y: ["label على حقل العنوان", "dir على المحرر"],
    },
    {
      name: "ArticleView",
      purpose: "عرض مقال مع رأس، جسم، شريط جانبي، وحالة النشر.",
      props: [{ name: "article", type: "ArticleMeta", required: true, desc: "بيانات المقال." }],
      variants: [v("view", <Text fz="sm">ArticleView (عرض مقال)</Text>)],
      code: `<ArticleView article={article} mentioned={mentioned} />`,
      a11y: ["headings هيكلية", "HTML معقّم"],
    },
    {
      name: "AuditLog",
      purpose: "سجل أنشطة مع ممثل وإجراء والهدف والتاريخ.",
      props: [],
      variants: [v("log", <Text fz="sm">AuditLog (سجل أنشطة)</Text>)],
      code: `<AuditLog />`,
      a11y: ["—"],
    },
    {
      name: "Breadcrumb",
      purpose: "مسار تنقل مع فاصل وحالة الحالي.",
      props: [],
      variants: [v("crumb", <Text fz="sm">Breadcrumb (مسار تنقل)</Text>)],
      code: `<Breadcrumb />`,
      a11y: ["aria-label", "aria-current"],
    },
    {
      name: "Combobox",
      purpose: "مربع اختيار متكامل مع ARIA، إغلاق خارجي، وأسهم لوحة المفاتيح.",
      props: [{ name: "options", type: "string[]", required: true, desc: "الخيارات." }],
      variants: [v("combo", <Text fz="sm">Combobox (مربع اختيار)</Text>)],
      code: `<Combobox options={options} />`,
      a11y: ["role=combobox", "aria-activedescendant", "aria-expanded"],
    },
    {
      name: "CommitteeCard",
      purpose: "بطاقة لجنة مع صورة ومeta وأعمال.",
      props: [],
      variants: [v("card", <Text fz="sm">CommitteeCard (بطاقة لجنة)</Text>)],
      code: `<CommitteeCard />`,
      a11y: ["—"],
    },
    {
      name: "ContentImporter",
      purpose: "استيراد محتوى مع تنظيف HTML ضد XSS.",
      props: [],
      variants: [v("importer", <Text fz="sm">ContentImporter (استيراد محتوى)</Text>)],
      code: `<ContentImporter />`,
      a11y: ["—"],
    },
    {
      name: "CourseCard",
      purpose: "بطاقة دورة مع صورة ومeta.",
      props: [],
      variants: [v("card", <Text fz="sm">CourseCard (بطاقة دورة)</Text>)],
      code: `<CourseCard />`,
      a11y: ["—"],
    },
    {
      name: "CoursePlayer",
      purpose: "مشغل دورات مع قائمة دروس ومحتوى معقّم.",
      props: [{ name: "lessons", type: "Lesson[]", required: true, desc: "الدروس." }],
      variants: [v("player", <Text fz="sm">CoursePlayer (مشغل دورات)</Text>)],
      code: `<CoursePlayer title={title} lessons={lessons} />`,
      a11y: ["HTML معقّم", "main واحد"],
    },
    {
      name: "EditableTable",
      purpose: "جدول قابل للتعديل داخل الخلية مع حفظ/إلغاء وصلاحيات.",
      props: [{ name: "columns", type: "EditableColumn[]", required: true, desc: "الأعمدة." }],
      variants: [v("table", <Text fz="sm">EditableTable (جدول قابل للتعديل)</Text>)],
      code: `<EditableTable columns={columns} data={rows} />`,
      a11y: ["aria-sort", "caption", "مفاتيح مستقرة"],
    },
    {
      name: "EventCard",
      purpose: "بطاقة حدث مع صورة وتاريخ وموقع.",
      props: [],
      variants: [v("card", <Text fz="sm">EventCard (بطاقة حدث)</Text>)],
      code: `<EventCard />`,
      a11y: ["—"],
    },
    {
      name: "MediaLibrary",
      purpose: "مكتبة وسائط مع أزرار رفع وحذف واقعية.",
      props: [],
      variants: [v("library", <Text fz="sm">MediaLibrary (مكتبة وسائط)</Text>)],
      code: `<MediaLibrary />`,
      a11y: ["handlers حقيقية على الأزرار"],
    },
    {
      name: "MemberProfile",
      purpose: "ملف عضو مع صورة، اسم، دور، وسيرة.",
      props: [],
      variants: [v("profile", <Text fz="sm">MemberProfile (ملف عضو)</Text>)],
      code: `<MemberProfile />`,
      a11y: ["—"],
    },
    {
      name: "NotificationBell",
      purpose: "جرس إشعارات مع لوحة منبثقة وبطاقة غير مقروء.",
      props: [],
      variants: [v("bell", <Text fz="sm">NotificationBell (جرس إشعارات)</Text>)],
      code: `<NotificationBell />`,
      a11y: ["aria-expanded", "زر حقيقي"],
    },
    {
      name: "PartnershipCard",
      purpose: "بطاقة شراكة مع شعار واسم.",
      props: [],
      variants: [v("card", <Text fz="sm">PartnershipCard (بطاقة شراكة)</Text>)],
      code: `<PartnershipCard />`,
      a11y: ["—"],
    },
    {
      name: "PartnershipRequestForm",
      purpose: "نموذج طلب شراكة مع تحقق وإرسال.",
      props: [],
      variants: [v("form", <Text fz="sm">PartnershipRequestForm (نموذج طلب)</Text>)],
      code: `<PartnershipRequestForm />`,
      a11y: ["aria-label", "onSubmit مع try/catch"],
    },
    {
      name: "PerformanceChart",
      purpose: "مخطط أداء بأعمدة وقيم.",
      props: [],
      variants: [v("chart", <Text fz="sm">PerformanceChart (مخطط أداء)</Text>)],
      code: `<PerformanceChart />`,
      a11y: ["—"],
    },
    {
      name: "PointsBadge",
      purpose: "شارة نقاط بألوان حسب القيمة.",
      props: [],
      variants: [v("badge", <Text fz="sm">PointsBadge (شارة نقاط)</Text>)],
      code: `<PointsBadge points={100} />`,
      a11y: ["—"],
    },
    {
      name: "PointsLedger",
      purpose: "سجل نقاط مع إشارات موجبة وسالبة وفرز.",
      props: [],
      variants: [v("ledger", <Text fz="sm">PointsLedger (سجل نقاط)</Text>)],
      code: `<PointsLedger />`,
      a11y: ["aria-sort", "كébورد"],
    },
    {
      name: "RichEditor",
      purpose: "محرك نصوص غني (Tiptap) مع منشن، صور، وروابط، Lazy-load.",
      props: [{ name: "value", type: "string", desc: "HTML للمحتوى المحكوم." }],
      variants: [v("editor", <Text fz="sm">RichEditor (محرك نصوص)</Text>)],
      code: `<RichEditor value={html} onChange={(h,j)=>setHtml(h)} />`,
      a11y: ["aria-pressed على أزرار الشريط", "dir على المحرر"],
    },
    {
      name: "RoleManager",
      purpose: "إدارة أدوار مع الصلاحيات ومزامنة props.",
      props: [],
      variants: [v("manager", <Text fz="sm">RoleManager (إدارة أدوار)</Text>)],
      code: `<RoleManager />`,
      a11y: ["فرض الصلاحيات", "مزامنة props"],
    },
    {
      name: "SchemaForm",
      purpose: "نموذج مبني على schema مع مزامنة initialValues ومسح الأخطاء.",
      props: [{ name: "schema", type: "object", required: true, desc: "Schema الحقول." }],
      variants: [v("form", <Text fz="sm">SchemaForm (نموذج مبني على schema)</Text>)],
      code: `<SchemaForm schema={schema} onSubmit={handleSubmit} />`,
      a11y: ["aria-label", "مزامنة initialValues"],
    },
    {
      name: "SettingsPage",
      purpose: "صفحة إعدادات مع ثيم واتجاه وموقع.",
      props: [],
      variants: [v("page", <Text fz="sm">SettingsPage (صفحة إعدادات)</Text>)],
      code: `<SettingsPage />`,
      a11y: ["—"],
    },
    {
      name: "Steps",
      purpose: "خطوات مع علامات نشطة ومنتهية وخط تقدم.",
      props: [],
      variants: [v("steps", <Text fz="sm">Steps (خطوات)</Text>)],
      code: `<Steps />`,
      a11y: ["مفاتيح مستقرة (id)"],
    },
    {
      name: "TaskBoard",
      purpose: "لوحة مهام بأعمدة مع نقاط وتعريب للعربية.",
      props: [],
      variants: [v("board", <Text fz="sm">TaskBoard (لوحة مهام)</Text>)],
      code: `<TaskBoard />`,
      a11y: ["تعريب \"{points}pts\"", "ترحيل أعمدة للكébورد"],
    },
    {
      name: "Upload",
      purpose: "رفق ملفات بزر حقيقي وإعادة ضبط وأيقونة SVG.",
      props: [{ name: "accept", type: "string", def: "*/*", desc: "أنواع الملفات المسموحة." }],
      variants: [v("upload", <Text fz="sm">Upload (رفق ملفات)</Text>)],
      code: `<Upload accept="image/*" />`,
      a11y: ["button/label", "إعادة ضبط input"],
    },
    {
      name: "extractMentions",
      purpose: "استخراج المنشنات من نص غني.",
      props: [{ name: "json", type: "any", required: true, desc: "JSON محرر Tiptap." }],
      variants: [v("util", <Text fz="sm">extractMentions(json)</Text>)],
      code: `const mentions = extractMentions(editor.getJSON());`,
      a11y: ["—"],
    },
    {
      name: "sanitizeHtml",
      purpose: "تعقيم HTML ضد XSS (إزالة السكربتات ومعالجات الأحداث).",
      props: [{ name: "html", type: "string", required: true, desc: "نص HTML." }],
      variants: [v("util", <Text fz="sm">sanitizeHtml(html)</Text>)],
      code: `const safe = sanitizeHtml(unsafeHtml);`,
      a11y: ["—"],
    },
    {
      name: "useClickOutside",
      purpose: "خطاف للكشف عن النقر خارج عنصر.",
      props: [],
      variants: [v("hook", <Text fz="sm">useClickOutside(ref, handler)</Text>)],
      code: `useClickOutside(ref, onClose);`,
      a11y: ["—"],
    },
    {
      name: "useClipboard",
      purpose: "خطاف نسخ إلى الحافظة.",
      props: [],
      variants: [v("hook", <Text fz="sm">useClipboard()</Text>)],
      code: `const { copy } = useClipboard();`,
      a11y: ["—"],
    },
    {
      name: "useCounter",
      purpose: "خطاف عداد مع زيادة/نقصان/إعادة ضبط.",
      props: [],
      variants: [v("hook", <Text fz="sm">useCounter(0)</Text>)],
      code: `const { count, inc, dec, reset } = useCounter(0);`,
      a11y: ["—"],
    },
    {
      name: "useDebouncedValue",
      purpose: "خطاف لقيمة متأخرة (debounce) للبحث والمدخلات.",
      props: [],
      variants: [v("hook", <Text fz="sm">useDebouncedValue(value, delay)</Text>)],
      code: `const debounced = useDebouncedValue(query, 300);`,
      a11y: ["—"],
    },
    {
      name: "useDisclosure",
      purpose: "خطاف لإظهار/إخفاء عناصر (modals, drawers).",
      props: [],
      variants: [v("hook", <Text fz="sm">useDisclosure(false)</Text>)],
      code: `const { open, close, toggle } = useDisclosure();`,
      a11y: ["—"],
    },
    {
      name: "useInterval",
      purpose: "خطاف مؤقت متكرر مع تنظيف تلقائي.",
      props: [],
      variants: [v("hook", <Text fz="sm">useInterval(cb, ms)</Text>)],
      code: `useInterval(tick, 1000);`,
      a11y: ["—"],
    },
    {
      name: "useLocalStorage",
      purpose: "خطاف لملازمة قيمة مع localStorage (آمن لـ SSR).",
      props: [],
      variants: [v("hook", <Text fz="sm">useLocalStorage(key, initial)</Text>)],
      code: `const [value, setValue] = useLocalStorage("key", "");`,
      a11y: ["—"],
    },
    {
      name: "useMediaQuery",
      purpose: "خطاف لاستعلامات الوسائط (media queries).",
      props: [],
      variants: [v("hook", <Text fz="sm">useMediaQuery("(min-width: 768px)")</Text>)],
      code: `const isDesktop = useMediaQuery("(min-width: 768px)");`,
      a11y: ["—"],
    },
    {
      name: "useToggle",
      purpose: "خطاف لتبديل قيمة بولينية.",
      props: [],
      variants: [v("hook", <Text fz="sm">useToggle(false)</Text>)],
      code: `const [value, toggle] = useToggle(false);`,
      a11y: ["—"],
    },
  ]),
];

/** Small inline provider demo (kept outside registry to avoid hooks in data). */
function SysProviderInline() {
  return <Text fz="sm">wrap your app: &lt;SysProvider&gt;…&lt;/SysProvider&gt;</Text>;
}

export const allExportNames: string[] = registry.flatMap((p) => p.items.map((i) => i.name));

export const findPage = (id: string) => registry.find((p) => p.id === id);