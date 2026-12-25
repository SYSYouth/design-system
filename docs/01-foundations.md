# 01 — Foundations (الأساس)

الملف: `packages/styles/foundations.css`  
الدور: توكنات محايدة مشتركة لكل هويات SYS (بدون ألوان علامة تجارية للمواقع). هذه الطبقة لا تغيّر هوية موقع، بل توفر المقاييس والسلوك الأساسي.

## الاستيراد والترتيب
استورد الطبقات بهذا الترتيب دائمًا:
```css
@import "../packages/styles/foundations.css";
@import "../packages/styles/themes.css";
@import "../packages/styles/components.css";
/* أو اختصارًا */
@import "../packages/styles/index.css";
```

## Reset والسلوك العام
- Reset موحّد (`box-sizing`, margins, media, buttons/inputs font inheritance).
- `html { scroll-behavior: smooth; }`
- `body { min-height: 100dvh; }`
- خط الأساس: Cairo (محمل عبر Google Fonts) مع fallbacks عربية/نظامية.
- دعم تقليل الحركة: `prefers-reduced-motion: reduce` يلغي/يقلص الحركة والانتقالات.
- دعم View Transitions لكشف تبديل الوضع (فاتح/داكن) عبر طبقة حركة في الجذر (لا يغيّر عقد الألوان).

## Typography
| Token | القيمة/الدور |
|---|---|
| `--font-sans` | Cairo ومكدس خطوط مناسب لـ RTL |
| `--font-mono` | خطوط أحادية للمقتطفات/الأكواد |
| `--fw-light..--fw-black` | 300–900 |
| `--leading-tight/base/loose` | 1.25 / 1.55 / 1.85 |
| `--text-2xs..--text-base` | مقاسات نص صغيرة إلى افتراضية |
| `--text-lg/xl/2xl` | عناوين فرعية/بطاقات |
| `--text-3xl` | عناوين أقسام (`clamp`) |
| `--text-hero` | عنوان الصفحة الرئيسي (`clamp`) |

قواعد:
- لا تستخدم `letter-spacing` للنص العربي (يفك اتصال الحروف).
- ميّز المستويات بالوزن والحجم واللون/التباين، لا بالزخرفة.
- استخدم Cairo لكل العناوين والنصوص في واجهات SYS.
- (v2) المقاسات سائلة بـ`clamp()`؛ `--tracking-*` لللاتيني فقط ولا يُطبَّق على العربية.

## Spacing (شبكة 4/8)
`--space-1` (4) حتى `--space-16` (64). استخدمها للمسافات الداخلية/الخارجية والفجوات بدل القيم العشوائية لضمان الاتساق.

## Radius
`--radius-xs` (8) وسم صغير، `--radius-sm` (10) أزرار/شرائح، `--radius-md` (14) حقول/تنبيهات، `--radius-lg` (16) بطاقات/جداول، `--radius-xl` (24) أسطح كبيرة، `--radius-full` (999) دوائر/حواف كاملة.

## Elevation
`--elev-1..--elev-5` تدرج ظلال ملوّن بالحبر (ليس أسود صريح)، `--elev-glow` توهج مرتبط بلهجة الموقع (`--site-accent`). ارفع المستوى مع أهمية السطح/التراكب، لا مع الزخرفة.

## Motion
| Token | الاستخدام |
|---|---|
| `--dur-1` 110ms | hover/press المصغّر |
| `--dur-2` 180ms | الانتقالات القياسية |
| `--dur-3` 260ms | دخول الأسطح/انتقالات أكبر |
| `--dur-4` 420ms | دخول البطل (hero) |
| `--dur-theme` 320ms | تبدل ألوان السطح/النص مع الثيم |
| `--ease-standard` | الافتراضي |
| `--ease-decel` | الدخول/الكشف |
| `--ease-spring` | استخدام محدود (مثل مقبض السويتش) |

قاعدة التفاعل الموحدة: hover يرفع عنصرًا تفاعليًا بمقدار بسيط، active يعود ويصغّر (`scale(.97)`)، focus-visible بحلقة accent؛ التوقيت موحّد والألوان هي ما تختلف حسب الهوية.

## Z-index
`--z-base/raised/sticky/overlay/modal` لسلم طبقات ثابت ومنع سباق القيم.

## ألوان الأساس المحايدة والدلالية
- حبر محايد: `--ink-50..--ink-950` (أسطح/نصوص/حدود عبر الثيمات).
- دلالات: نجاح `--ok/--ok-bg/--ok-border`، تحذير `--warn/--warn-bg/--warn-border`، خطر `--danger/--danger-bg/--danger-border`.
- في الوضع الداكن تعيد `themes.css` ربط خلفيات الدلالات بتدرجات شفافة مناسبة.

## Prompt جاهز (تطبيق حرفي)
> طبّق Foundations الخاصة بـ SYS كما هي: استورد `packages/styles/index.css` (أو الترتيب foundations→themes→components)، استخدم مقاييس `--space-*`, `--radius-*`, `--elev-*`, `--dur-*`, `--ease-*`, `--text-*` فقط، خط Cairo، RTL، بدون `letter-spacing` للعربية، واحترم `prefers-reduced-motion`. لا تضف قيمًا عشوائية للمسافات/الحركة/الزوايا خارج التوكنات إلا لضرورة موثقة.
