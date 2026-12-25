# @sys/styles

طبقة CSS لنظام تصميم SYS — مستقلة عن أي فريمورك.

## التركيب
```bash
npm install @sys/styles
```

## الاستخدام
```ts
import "@sys/styles";            // foundations + themes + components
// أو تحميل طبقة محددة:
import "@sys/styles/foundations.css";
import "@sys/styles/themes.css";
import "@sys/styles/components.css";
```

ثم اضبط الجذر:
```html
<div class="theme-root" data-site="medical" data-mode="light" dir="rtl">…</div>
```

## المحتويات
- `foundations.css` — reset، خط Cairo، سلم المقاسات/المسافات/الزوايا/الظلال/الحركة/z-index، ألوان محايدة.
- `themes.css` — عقد `--site-*` + الهويات `[data-site]` + الوضع `[data-mode]`.
- `components.css` — مكوّنات `.sys-*`.
- `index.css` — نقطة استيراد موحّدة بالترتيب الصحيح.

## القواعد
- RTL أصيل (خصائص منطقية)، خط Cairo، لا `letter-spacing` على العربية.
- التفاعل/الحركة موحّد عبر التوكنات، مع احترام `prefers-reduced-motion`.
- راجع `docs/` في المستودع للمرجع الكامل.