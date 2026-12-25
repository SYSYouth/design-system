# 03 — Components (كتالوج المكونات)

الملف: `packages/styles/components.css` (مع اعتماد على foundations/themes).  
العقد: `sys-<name>` كأساس + معدِّلات `<variant>` للألوان/الشكل + حالات `.is-*` أو حالات أصلية (`:disabled`, `aria-*`). كل المكونات تقرأ `--site-*`.

## قواعد عامة
- (v2.2) state layers موحّدة (`--sys-state-hover/focus/press/disabled`) + spring motion (`--spring-*`) + سلم شكل موسّع (`--radius-2xl/3xl/4xl`).
- (v2) ممنوع أي لون حرفي (hex/rgb/rgba) داخل `components.css` — كل الألوان عبر توكنات `--sys-*`/`--site-*` (يفحصها `npm run lint:tokens`).
- (v2) أهداف التحكم ≥24×24px (WCAG 2.5.8)، والتركيز حلقة 2px + offset 2px.
- تفاعل موحّد للعناصر التفاعلية: `hover` رفع بسيط، `active` ضغط `scale(.97)`، `:focus-visible` حلقة accent، انتقالات `--dur-1/2` + `--ease-standard`.
- RTL أصيل: استخدم الخصائص المنطقية (`*-inline`, `*-block`) ولا تربط الاتجاه بيمين/يسار ثابت.
- الأيقونات: Lucide، ومقاسها يُضبط بالسياق عبر CSS (أزرار 16 / sm 14 / lg 18، شرائح 14، وسوم 12، فقاعات 20) — تجنب تحديد `size` يدويًا إلا لضرورة.
- لا قيم ألوان ثابتة داخل المكوّن؛ اعتمد التوكنات.

## التخطيط والهيكل
| المكوّن | الصنف/البنية | ملاحظات |
|---|---|---|
| حاوية | `.sys-wrap` | عرض محتوى متمركز مع هوامش أفقية |
| قسم | `.sys-section` | مسافة عمودية متجاوبة |
| صفحة | `.sys-page` | حاوية انتقال/دخول المحتوى |
| جذر ثيم | `.theme-root` | يحمل `data-site`, `data-mode`, `dir="rtl"` |
| شبكة/توسيط | `.sys-grid`, `.sys-grid-1..6`, `.sys-grid-auto`, `.sys-gap-*`, `.sys-center` | تخطيطات جاهزة |
| رأس | `.sys-header` (+ `.is-scrolled`), `.sys-brand`, `.sys-nav`, `.sys-header-end` | تثبيت/ارتفاع ظل عند التمرير، واعٍ بالوضع (فاتح/داكن) |
| تذييل | `.sys-footer` مع `.sys-footer-grid`, `.sys-footer-brand`, `.sys-footer-col`, `.sys-footer-link`, `.sys-footer-channel`, `.sys-footer-bottom` | خلفية داكنة متدرجة متناسقة مع العلامة |

## Typography helpers
`.sys-eyebrow` (شارة علويّة/تصنيف)، `.sys-h1`, `.sys-h2`, `.sys-lead` — أحجام/أوزان من سلم التوكنات.

## الأزرار `.sys-btn`
- **الأساس**: `.sys-btn`
- **أشكال**: `sys-btn-primary` (لهجة الموقع), `sys-btn-primary-blue` (أزرق علامة ثابت نسبيًا حيث يلزم CTA بارز), `sys-btn-dark`, `sys-btn-outline`, `sys-btn-outline-light` (على hero داكن), `sys-btn-ghost`, `sys-btn-ghost-light`, `sys-btn-icon`
- **مقاسات/عرض**: `sys-btn-xs`, `sys-btn-sm`, `sys-btn-lg`, `sys-btn-block`
- **حالات**: `disabled` أو `[aria-disabled=true]`
```html
<button class="sys-btn sys-btn-primary">إجراء أساسي</button>
<button class="sys-btn sys-btn-outline sys-btn-sm">إجراء ثانوي</button>
<button class="sys-btn sys-btn-icon" aria-label="رفع"><!-- lucide icon --></button>
```

## مفتاح الوضع `.sys-switch`
زر `role="switch"` مع `aria-checked`, مقبض `.sys-switch-knob` وأيقونتا مسار شمس/قمر. السلوك البصري/الحركة مضبوطان في CSS (spring محدود للمقبض). اربطه بمنطق تبديل `data-mode`.

## البطل والشارات `.sys-hero`
خلفية/نصوص عبر توكنات hero. عناصر: `.sys-badge-open` (مع نقطة نبض), `.sys-h1`, `.sys-lead`, `.sys-hero-cta`, `.sys-stat-grid`/`.sys-stat`.

## البطاقات `.sys-card`
- أساس: `.sys-card` (سطح، حدود، ظل، نصف قطر كبير)
- معدلات: `sys-card-dark` (سطح داكن مقلوب), `sys-card-alt` (سطح داخلي هادئ), `sys-track-card` (مسار/خيار)
- تفاعل اختياري: `sys-lift` لرفع خفيف عند hover (ضمن مواصفات الحركة)
- عناصر مساعدة: `.sys-card-head`, `.sys-card-num`, `.sys-icon-bubble`, `.sys-card-title-group`/`.sys-card-title`/`.sys-card-subtitle`/`.sys-card-action`, `.sys-card-content`, `.sys-card-footer` (+ `sys-card-footer-start|center|end|between`), `.sys-card-padding-sm|lg`, `.sys-card-clickable`, `.sys-tick-list` (علامة صح مرسومة بـ SVG mask لا حرف نصي)
- بطاقات إحصاء: `.sys-stat-card` مع `.sys-stat-icon`, `.sys-stat-content`, `.sys-stat-value`, `.sys-stat-label`, `.sys-stat-trend` (+ `.positive`/`.negative`) وتتابع عبر `--stat-i`.

## الوسوم والشرائح
- `.sys-tag` (+ `sys-tag-ok`, `sys-tag-warn`) لوسوم حالة/تصنيف ثابتة.
- `.sys-chip` للعرض، `.sys-chip.sys-chip-btn` للاختيار التفاعلي مع حالة `.is-on` و`aria-pressed/aria-checked` حسب النمط. `ChipGroup` يدير `role=radiogroup` وتنقل الأسهم وroving tabindex تلقائيًا.

## النماذج `.sys-field` / `.sys-input`
```html
<div class="sys-field [valid|invalid]">
  <label>العنوان <span style="color:var(--danger)">*</span></label>
  <input class="sys-input" type="text" placeholder="..." />
  <span class="sys-err-msg">رسالة الخطأ</span>
  <span class="sys-ok-msg">رسالة النجاح</span>
  <span class="sys-help">نص مساعد</span>
</div>
```
- حالات الحقل: `.valid`, `.invalid`, و`disabled` على الإدخال.
- صف حقول: `.sys-form-row`. استخدم `dir="ltr"` للحقول ذات الاتجاه اللاتيني (بريد، هاتف) عند الحاجة مع الحفاظ على RTL للواجهة.

## التنبيهات `.sys-notice`
`.sys-notice` + `sys-notice-info|ok|warn` لرسائل سياقية داخل الصفحة.

## الجداول `.sys-table`
- غلاف تمرير: `.sys-table-wrap`
- جدول: `.sys-table`
- معدلات: `sys-table--zebra`, `sys-table--compact`, `sys-table--selectable`, `sys-table--stack` (يحول الصفوف لبطاقات على الشاشات الصغيرة ويعتمد `data-label` على الخلايا)
- حالات: صف محدد `.is-selected`، خلية رقمية `.num`
- خلايا ذكية: كل الخلايا والرؤوس في المنتصف؛ النص الأطول من `truncateWords` (افتراضيًا 12 كلمة) يُقصّ مع `…` والضغط على الخلية يوسّعه داخليًا (النص الكامل يبقى في DOM). أوقف القصّ بـ `truncate: false`، وخصّص العتبة بـ `truncateWords`.
- الفرز: عمود بـ `sortable: true` يتحول رأسه إلى زر فرز، ويُحدَّث `aria-sort` تلقائيًا. الصفوف القابلة للنقر تدعم `Enter`/`Space`.
```html
<div class="sys-table-wrap">
  <table class="sys-table sys-table--stack sys-table--zebra">
    <thead><tr><th>العمود</th><th>القيمة</th></tr></thead>
    <tbody>
      <tr>
        <td data-label="العمود">…</td>
        <td data-label="القيمة" class="num">123</td>
      </tr>
    </tbody>
  </table>
</div>
```

## FAQ `.sys-faq`
حاوية لعناصر `<details><summary>…</summary><p>…</p></details>` مع تنسيق وحركة فتح متسقة.

## التوست `.sys-toast`
عنصر حالة عائم: `.sys-toast` + `.is-show` ولون `sys-toast-ok|sys-toast-err|sys-toast-info`، مع `role="status"` و`aria-live="polite"`.
حاوية التوست: `.sys-toast-container` + `sys-toast-container-top-left|top-right|bottom-left|bottom-right` (تocentric التوزيع). أجزاء: `.sys-toast-icon`, `.sys-toast-message`, `.sys-toast-action`, `.sys-toast-close`.

## الشارات `.sys-badge`
`.sys-badge` + `sys-badge-ok|warn|err|primary`، مقاس `sys-badge-sm`، ونقطة `sys-badge-dot`.

## الحاويات والأقسام
- حاويات: `sys-wrap` + `sys-container-sm|md|lg|xl|full`.
- أقسام: `.sys-section` + `sys-section-default|muted|accent`.
- أدوات: `.sys-hide-mobile` (إخفاء على الشاشات الصغيرة).

## حالات الجداول الإضافية
`.sys-table-loading`, `.sys-table-empty`, `.sys-table-checkbox`, `.sys-table-row-clickable`؛ الغلاف يمرّر أفقيًا فقط عند الحاجة، والعناوين في المنتصف.

## الحركة والكشف
- دخول متدرج: `.sys-fade`, `.sys-reveal`, `.sys-reveal-group` (مع `is-in` عبر IntersectionObserver أو إظهار فوري كبديل).
- تأخير تتابعي عبر `--stagger-i` أو nth-child في المجموعات.

## السلوك الذكي (Smart / self-adapting)
- المكونات تتكيّف مع **مساحتها الخاصة** (container queries) لا مع الشاشة: أضف أي عنصر ولن تحتاج لضبط مقاس.
- الجداول: `sys-table--stack` يحوّل الصفوف لبطاقات على الشاشات الصغيرة؛ الخلايا والرؤوس في المنتصف، والنص الطويل يُقصّ (أكثر من `truncateWords`) مع `…` وتوسّع داخلي عند الضغط.
- النماذج: الحقول/الاختيارات `width:100%` + `min-width:0` + خط مرن؛ `textarea` يتمدد تلقائيًا (`field-sizing: content`)؛ صفوف الحقول `auto-fit`.
- البطاقات/الرأس/البطل/التذييل: تعيد التخطيط حسب عرض الحاوية؛ العناوين مرنة بـ `clamp(..., cqi, ...)`.
- كل الـ variants/المقاسات الحالية تبقى كـ override اختياري (توافق خلفي).

## قوائم التحقق السريعة للمكوّن
- [ ] يستخدم أصناف `sys-*` والتوكنات فقط
- [ ] يعمل في السياقات الثلاثة والأوضاعين (نفس بالِت Competition)
- [ ] RTL سليم، تباين وfocus-visible واضحان
- [ ] حالات (hover/active/disabled/error/selected) مطبقة حسب الحاجة


## الإتاحة والجودة
- WCAG 2.2 AA: تباين، تركيز ظاهر، تسميات، `aria-invalid`/`aria-describedby`، لوحة مفاتيح، `prefers-reduced-motion`.
- TypeScript `strict` مفعّل؛ variants كـ string-union؛ تركيب (composition) فوق الإعداد.

## المودال/النافذة المنبثقة `.sys-modal`
مكون نافذة منبثقة مع دعم View Transitions API وقفل التركيز (focus trap):
- `.sys-modal` — العنصر الجذر
- `.sys-modal-backdrop` — الخلفية المعتمة
- `.sys-modal-content` — حاوية المحتوى (عرض ثابت/متكيف)
- `.sys-modal-title` — العنوان
- `.sys-modal-body` — المحتوى
- `.sys-modal-close` — زر الإغلاق
يتم التحكم في الإظهار/الإخفاء عبر الخاصية `open` وحدث `onClose` من React. يُحفظ التركيز قبل الفتح ويُعاد إليه عند الإغلاق، ويُحبس التركيز داخل المودال أثناء apertura مع ترتيب التبويب (Tab cycle) على العناصر القابلة للتركيز داخلها فقط. يغلق أيضاً عند الضغط على `Escape` أو النقر على الخلفية.

## مثال الاستخدام
```tsx
import { Modal } from "@sys/react";

<Modal open={isOpen} onClose={closeModal} title="عنوان النافذة">
  <p>محتوى النافذة هنا.</p>
  <Button variant="primary" onClick={onClose}>
    إغلاق
  </Button>
</Modal>
```
