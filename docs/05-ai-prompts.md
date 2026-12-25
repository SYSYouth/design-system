# 05 — AI Prompts (تطبيق حرفي لنظام SYS)

هذا الملف يوفّر قوالب أوامر جاهزة ليطبّقها الذكاء الاصطناعي حرفيًا عند إنشاء أو تعديل واجهات SYS.

## القالب العام (إلزامي)
انسخ هذا القالب واملأ المتغيرات:
```text
أنت تبني واجهة باستخدام SYS Design System (المجلد: the project root).
القيود الإلزامية:
- استورد CSS بالترتيب: foundations.css → themes.css → components.css (أو packages/styles/index.css).
- اضبط الجذر: <div class="theme-root" data-site="{SITE}" data-mode="{MODE}" dir="rtl"> داخل <html lang="ar" dir="rtl">.
- استخدم فقط أصناف sys-* وتوكنات CSS الموجودة (--space/--radius/--elev/--dur/--text/--site-*). ممنوع ألوان/ظلال/حركة عشوائية خارج التوكنات.
- RTL أصيل، خط Cairo، لا letter-spacing للعربية، أيقونات lucide فقط (بدون إيموجي)، ونبرة عربية فصحى مبسطة.
- حافظ على قاعدة التفاعل الموحدة وحالات الوصول (focus-visible, aria-* عند الحاجة).
المطلوب: {TASK}
المحتوى/البيانات: {CONTENT}
المخرجات: كود كامل وصالح (HTML/React+CSS classes) يلتزم بالبنية أعلاه.
```
المتغيرات: `{SITE}=medical|youth|competition`, `{MODE}=light|dark`.

## أوامر جاهزة لكل عنصر

### زر (Button)
```text
أنشئ زر SYS: عنصر <button class="sys-btn {VARIANT} {SIZE?}"> مع نص "{LABEL}" وأيقونة lucide {ICON?} قبل/بعد النص حسب السياق. variants المسموحة: sys-btn-primary | sys-btn-primary-blue | sys-btn-dark | sys-btn-outline | sys-btn-outline-light | sys-btn-ghost | sys-btn-ghost-light | sys-btn-icon. sizes: sys-btn-sm | sys-btn-lg | sys-btn-block. أضف disabled عند {DISABLED}. لا تضف أنماط inline للألوان.
```

### بطاقة (Card)
```text
أنشئ بطاقة SYS: <article class="sys-card {MOD?}"> حيث MOD اختياري: sys-card-alt | sys-card-dark | sys-track-card | sys-lift. المحتوى: فقاعة أيقونة sys-icon-bubble (اختياري)، عنوان h3، فقرة، وإجراءات sys-btn. التزم بتباعد داخلي افتراضي للمكوّن.
```

### حقل نموذج (Field)
```text
أنشئ حقل SYS: <div class="sys-field {STATE?}"> يحتوي label + <input class="sys-input" type="{TYPE}" placeholder="{PH}" {REQUIRED?} dir="{ltr?}"> + رسائل sys-help/sys-err-msg/sys-ok-msg. STATE: valid|invalid|فارغ. استخدم dir="ltr" للبريد/الهاتف.
```

### شريحة اختيار (Chip radio)
```text
أنشئ مجموعة اختيار بشرائح: حاوية sys-chip-row role="radiogroup" aria-label="{LABEL}" تحتوي أزرار <button type="button" role="radio" aria-checked="{BOOL}" class="sys-chip sys-chip-btn {is-on?}"> مع أيقونة lucide ونص. حالة مختارة واحدة فقط = is-on + aria-checked="true".
```

### جدول (Table)
```text
أنشئ جدول SYS: .sys-table-wrap > table.sys-table {MODS} (مثل sys-table--stack sys-table--zebra). أضف thead/th وtbody/td مع data-label لكل خلية لدعم stack على الجوال، واستخدم class="num" للخلايا الرقمية. علّم الصف المحدد بـ is-selected عند الحاجة.
```

### تنبيه (Notice)
```text
أنشئ تنبيه SYS: <div class="sys-notice {sys-notice-info|sys-notice-ok|sys-notice-warn}"> بأيقونة lucide مناسبة ونص {MESSAGE}. اختر النوع حسب الدلالة (معلومة/نجاح/تحذير).
```

### FAQ
```text
أنشئ قسم FAQ: <div class="sys-faq"> يحتوي عناصر <details> (الأول open اختياريًا) لكل سؤال/جواب: <summary>{Q}</summary><p>{A}</p> بنص فصحى مبسطة.
```

### Hero + إحصاءات
```text
أنشئ Hero: <section class="sys-hero"><div class="sys-wrap"> يضم sys-badge-open (نقطة + نص حالة)، h1.sys-h1، p.sys-lead، div.sys-hero-cta بزر أساسي وثانوي، وsys-stat-grid بعناصر sys-stat (قيمة b + تسمية span).
```

## وصفات صفحات كاملة

### صفحة Medical
```text
ابنِ صفحة Medical Day (data-site="medical") تتضمن: hero تسجيل مع إحصاءات، قسم بنموذج تسجيل (حقول اسم/بريد/هاتف/محافظة/مسمى + زر إرسال sys-btn-block) وبطاقة تذكرة داكنة، شريط شركاء، وأسئلة شائعة. استخدم sys-card/sys-form-row/sys-faq والتزم بالفصحى المبسطة.
```

### صفحة Youth
```text
ابنِ صفحة Youth Hub (data-site="youth") تتضمن: hero تطوع مع صورة/إحصاءات، بطاقات رؤية ورسالة وقيم، وتبويبات (أخبار/شركاء/متصدرون) تعرض جدولًا أو شبكة بطاقات حسب التبويب باستخدام sys-btn للحالات النشطة وsys-table--stack للجداول.
```

### صفحة Competition
```text
ابنِ صفحة Competition (data-site="competition") تتضمن: hero تقديم مع CTA، بطاقات مسارات sys-track-card، شروط ومعايير تحكيم، قسم إثبات عمل مع تنبيه تحذيري، سؤال اختيار بشرائح تفاعلية، CTA ختامي ببطاقة داكنة، وFAQ.
```

## قائمة تحقق قبل التسليم (للنموذج)
- [ ] `data-site` و`data-mode` و`dir/lang` مضبوطة
- [ ] استيراد CSS بالترتيب الصحيح
- [ ] لا ألوان/حركة/مسافات خارج التوكنات
- [ ] يعمل بصريًا في light/dark
- [ ] RTL، تباين، focus، وتسميات وصول سليمة
- [ ] نصوص عربية فصحى مبسطة ومتسقة
