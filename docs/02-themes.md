# 02 — Themes (الهويات والأوضاع)

الملف: `packages/styles/themes.css`  
الدور: تعريف عقد الثيم `--site-*` + الوضعين (فاتح/داكن). **هوية لونية واحدة (Competition)** لكل سياقات SYS؛ `data-site` سياق محتوى/دلالة، مش بالِت ألوان. المكونات تقرأ `--site-*` فقط ولا تعرف ألوانًا نهائية مباشرة.

## عقد الثيم (Theme Contract)
كل هوية/وضع يجب أن يوفّر (أو يرث) توكنات مثل:
- **الهوية/التمييز**: `--site-accent`, `--site-accent-strong`, `--site-on-accent`, `--site-accent-soft`
- **الأسطح والنص**: `--site-bg`, `--site-fg`, `--site-muted`, `--site-card`, `--site-card-border`, `--site-card-alt`
- **الشرائح/الحدود**: `--site-chip-bg/border/fg`, `--site-btn-border`, `--site-eyebrow-*`
- **الحقول**: `--site-input-bg/border/fg`
- **الجداول**: `--site-table-head-bg/head-fg/hover`
- **البطل (Hero)**: `--site-hero-bg/fg/accent/grid-opacity/lead/stat-*`

قاعدة ذهبية: **السلوك والحركة والمقاسات ثابتة عبر الهويات؛ المتغيّر هو توكنات الألوان/الأسطح فقط.**

## السياقات (`data-site`)
اضبط على جذر الواجهة (عادة عنصر `.theme-root`):

| `data-site` | الشخصية | اللون |
|---|---|---|
| `medical` | طبي، رسمي، موثوق | Competition — أزرق SYS (سلم `--brand-*`) |
| `youth` | شبابي، طموح، مجتمعي | Competition — أزرق SYS |
| `competition` | تنافسي، مشوّق | Competition — أزرق SYS |

سلم العلامة: `--brand-50..--brand-950` (أزرق SYS). الأساس `--site-accent` هو `brand-600` لضمان تباين AA مع النص الأبيض (5.08:1)؛ لا ترجع لـ`brand-500` كلون أزرار.

## الأوضاع (`data-mode`)
| `data-mode` | السلوك |
|---|---|
| `light` | أسطح فاتحة وحدود حبر خفيفة (القيم الافتراضية في العقد/الهويات) |
| `dark` | يعيد ربط الأسطح والنصوص والحدود والحقول والجداول إلى درجات `--ink-*` الداكنة، ويخفف خلفيات الدلالات؛ مع تعديلات قراءة لكل هوية عند الحاجة |

ملاحظات:
- استخدم `data-mode='light'` أو `dark` صراحةً لتجنب الغموض.
- تبديل الوضع يجب أن يبدّل الألوان فقط؛ لا يغيّر تخطيطًا أو سلوك مكوّن.

## تطبيق على صفحة جديدة (حرفي)
```html
<html lang="ar" dir="rtl">
  <body>
    <div class="theme-root" data-site="medical" data-mode="light" dir="rtl">
      <!-- محتوى الصفحة -->
    </div>
  </body>
</html>
```

## إرشادات اختيار السياق
- فعالية/تسجيل طبي أو رسمي → `medical`
- مبادرة/مجتمع/تطوع شبابي → `youth`
- مسابقة/تحدي/تقديم تنافسي → `competition`
- عند الشك: اختر الهوية الأقرب للجمهور والسياق، وابقِ المكونات نفسها.

## Prompt جاهز (تطبيق حرفي)
> أنشئ صفحة SYS جديدة: اضبط `<div class="theme-root" data-site="{medical|youth|competition}" data-mode="{light|dark}" dir="rtl">`، استورد `packages/styles/index.css`، واستخدم فقط الأصناف `sys-*` وتوكنات `--site-*`/المقاييس. لا تكتب ألوانًا ثابتة للمكونات. `data-site` يوثّق السياق فقط، وكل السياقات بتقرأ نفس بالِت Competition. تأكد من وضوح النص في الوضعين (axe: صفر مخالفات color-contrast).
