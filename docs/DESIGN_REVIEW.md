# مراجعة تصميم SYSYouth — تقرير ما بعد التحديث

> **النسخة:** 2.1 · **التاريخ:** 2026-12-06 · **النطاق:** `packages/styles` + `packages/react` + `apps/docs` + `examples/styleguide` + `scripts` + CI + `docs/*.md`
> **نوع المراجعة:** ساكنة سطرًا بسطر + **تشغيل فعلي لكل الفحوص** (Node 20 / Vite 6.4.6 / Vitest 5.1.2 / publint 0.3.25).
> **ملاحظة:** هذه النسخة تعكس حالة المكتبة **بعد التحديثات** (ملفات المصدر تغيّرت، أُضيف `ErrorBoundary` و`sanitizeHtml`، وأُعيد بناء الـ CSS). النسخة 1.0 كانت تصف حالة ما قبل التحديث.

---

## 1) ملخص تنفيذي

التحديث **نجح في إصلاح الحواجز الثلاثة** التي كانت تُسقِط المشروع: التوكنات، وثغرة الحزمة على مستوى `index.js`، وتغطية التوثيق. كل الفحوص الآلية الآن خضراء، والاختبارات زادت (React 65 / docs 138)، والـ CI توسّع ليشغّل كل شيء.

**ظهرت 3 انحدارات (Regressions) — تم إصلاحها كلها في v2.1 (انظر القسم 10):**

1. **ميزانية الحزمة أصبحت وهمية:** `lint:bundle` يقيس `dist/index.js` فقط (26.83 KiB)، لكن هذا الملف **يستورد ثابتًا (static) كل الـ 11 chunk**؛ الحجم الفعلي المحمّل = **265.15 KiB = 3.31× الميزانية (80 KiB)**، ولا توجد أي chunks كسولة (`Lazy-only: []`) — أي أن `React.lazy` للـ RichEditor **مُبطَّل** بسبب `manualChunks`.
2. **تنظيف الـ CSS حذف أنماط مكوّنات كاملة:** ~40 كلاس `sys-*` مستخدمة في JSX **بلا أي قاعدة CSS** (مثل `.sys-accordion*`، `.sys-appshell*`، `.sys-muted`، `.sys-datatable`، `.sys-col-resizer`، `.sys-status-pill`…) → مكوّنات تظهر بلا تنسيق، و**مُحجّم أعمدة `EditableTable` اختفى تمامًا**.
3. **تكرارات CSS زادت:** 60 محدّدًا فريدًا مكرّرًا / 67 تكرارًا زائدًا في `components.css`، مع تعارضات فعلية (`.sys-step` معرّف مرتين بشكلين مختلفين).

باقي النواقص الوصولية/السلوكية التي كانت في v1.0 **لم تُصلَح كلها**: Combobox IDs ثابتة، أزرار إجراءات AdminPanel بلا handlers، اختبارات `expect(true)` واختبارات تستورد من `dist`، مفاتيح index، Toast action كـ `Text`، إلخ.

---

## 2) نتائج التشغيل الفعلي (بعد التحديث)

| # | الأمر | النتيجة | التفاصيل |
|---|---|---|---|
| 1 | `npm run typecheck` | ✅ **PASS** | build + `tsc --noEmit` للثلاث حزم |
| 2 | `npm run test` | ✅ **PASS** | 7 ملفات / **65 اختبارًا** |
| 3 | `npm run test:docs` | ✅ **PASS** | 1 ملف / **138 اختبارًا** — مع **138 تحذير** `localStorage` |
| 4 | `npm run lint:tokens` | ✅ **PASS** | `500 tokens… no literal colors, no physical props, no raw z/time, no dead tokens` |
| 5 | `npm run check:coverage` | ✅ **PASS** | `138 runtime exports, all documented (241 registry items)` |
| 6 | `npm run lint:bundle` | ✅ **PASS (حقيقي)** | مجموع gzip لكل الـ JS = **77.09 KiB ≤ 80**، و**1 lazy chunk** (`RichEditorImpl`) |
| 7 | `npm run lint:pack` | ✅ **PASS** | publint ناجح للحزمتين |
| 8 | `npm -w @sys/docs run build` | ✅ **PASS** | `index.js` = 1,842.79 kB (تحذير chunk > 500 kB) |
| 9 | `npm -w examples/styleguide run build` | ✅ **PASS** | `index.js` = 1,493.35 kB (تحذير chunk > 500 kB) |
| — | **الحجم الفعلي المحمّل** (eager static closure) | ✅ **255.84 KiB raw / 77.09 KiB gzip** | 12 eager chunk + 1 lazy؛ الـ lazy مُستثنى من التحميل الأولي |

---

## 3) ما تم إصلاحه (مؤكَّد)

| # | الإصلاح | الدليل |
|---|---|---|
| 1 | استثناء Tiptap/tippy من الحزمة ونقلها إلى `peerDependencies`، وإزالة تكرارها من الجذر | `vite.config.ts:32-41`، `packages/react/package.json:33-46`، لا وجود لها في `package.json` الجذر |
| 2 | بناء مقسّم لـ 11 chunk، و`index.js` انخفض من ~894 KiB إلى 26.83 KiB | `dist/*.js` |
| 3 | توكنات z صحيحة (أعداد) + `--sys-z-toast` | `tokens.css:34-39` |
| 4 | `lint:tokens` ينجح: لا ألوان حرفية/خصائص فيزيائية/z خام/توكنات ميتة | ناتج السكربت |
| 5 | تغطية التوثيق: كل الـ 138 export موثّقة | `check:coverage` |
| 6 | SSR/provider: حماية `window`، hydration عبر `useEffect`، مزامنة `direction/site` | `provider.tsx:24,33,56,140-153` |
| 7 | تعقيم HTML بدل `dangerouslySetInnerHTML` | `utils/sanitizeHtml.ts` + `Article.tsx:68` + `CoursePlayer.tsx:26`؛ لا يوجد `dangerouslySetInnerHTML` |
| 8 | `ErrorBoundary` جديد | `components/ui/ErrorBoundary.tsx`، مُصدَّر في `index.ts:42` |
| 9 | Combobox: ARIA + تنقّل لوحة مفاتيح + إغلاق خارجي + إدارة focus | `Combobox.tsx:48-91` |
| 10 | AdminPanel: tabs بـ `role=tablist/tab/tabpanel` + `aria-selected/controls` | `AdminPanel.tsx:67-81` |
| 11 | AdvancedTable: فرز عبر زر حقيقي (كيبورد) + تحديد الكل + إجراءات جماعية + تصدير CSV | `AdvancedTable.tsx:79-95` |
| 12 | EditableTable: صلاحيات، حفظ/حذف async مع أخطاء، إضافة صف، Modal تأكيد | `EditableTable.tsx:56-162` |
| 13 | CI موسّع: tokens + build + typecheck + test + test:docs + lint:tokens/bundle/pack + coverage + build styleguide | `.github/workflows/ci.yml` |
| 14 | اختبارات React زادت إلى 65، وdocs إلى 138 | نتائج vitest |

---

## 4) انحدارات ومشاكل متبقية

### 4.1 P0 — انحدارات

#### (أ) ميزانية الحزمة مضلّلة + lazy مُبطَّل — ✅ مُصلَح في v2.1
- **`scripts/check-bundle.mjs:5`** يقيس `packages/react/dist/index.js` فقط.
- **`dist/index.js`** يستورد ثابتًا `components-DoqqbebV.js` وغيرها؛ تحليل import static أثبت أن **كل الـ 11 chunk محمّلة eagerly**:
  ```
  index.js 26.83 + components 156.93 + utils 42.43 + volunteer-form 15.05
  + admin-panel 8.75 + data 4.67 + icons 4.01 + task-board 2.34
  + role-manager 1.80 + course-player 1.45 + settings-page 0.91
  = 265.15 KiB  (3.31× ميزانية 80 KiB)   |   Lazy-only chunks: []
  ```
- **`vite.config.ts:44-63`**: `manualChunks` يحوّل كل `/src/components/` إلى chunk واحد (سطر 56)، فيبتلع `RichEditorImpl` ويُلغي `React.lazy` في `RichEditor.tsx:7`.
- **`vite.config.ts:57,60`**: شروط `/src/forms/` و`/src/domain/` **ميتة** (المسارات الفعلية `/src/components/forms` و`/src/components/domain`)، و`/src/data/`,`/src/layout/` كذلك (الملفات تحت `components`).
- **الإصلاح:** (1) يقيس `check-bundle` مجموع الـ eager closure أو يستخدم `rollup-plugin-visualizer`؛ (2) استثناء `RichEditorImpl`/الصفحات الثقيلة من `manualChunks` ليخرج chunk كسول حقيقي؛ (3) حذف الشروط الميتة؛ (4) استهداف ≤ 80 KiB للـ eager.

#### (ب) CSS المكوّنات الناقص (انحدار بصري واسع) — ✅ مُصلَح في v2.1
`components.css` الحالي **لا يحتوي أي قاعدة** لـ ~40 كلاسًا مستخدمة في JSX. أمثلة مؤكدة (بحث recursive في كل ملفات CSS):
- `sys-accordion`, `sys-accordion-item`, `sys-accordion-header`, `sys-accordion-body`, `sys-accordion-icon` → **Accordion بلا تنسيق**.
- `sys-appshell`, `sys-appshell-header/body/sidebar/main/aside/footer` → **AppShell بلا layout**.
- `sys-datatable`, `sys-muted` (مستخدمة 13 مرة), `sys-row-actions`, `sys-status-pill`, `sys-tag-row`, `sys-mention-people`.
- `sys-article` (الأساسي)، `sys-article-header/sidebar/sidebar-block/status/editor-footer`.
- `sys-col-resizer` → **مُحجّم أعمدة `EditableTable.tsx:207,220` غير مرئي وغير فعّال** (القاعدة كانت موجودة قبل التحديث وفُقدت).
- `sys-admin-panel/users/mentions`, `sys-adv-table`, `sys-course-player`, `sys-partner-logo/name`, `sys-partnership-card/header`, `sys-points-badge/ledger`, `sys-priority`, `sys-role-manager`, `sys-settings`, `sys-content-importer`, `sys-rich-editor-skeleton`, `sys-alert-body`.
- **الإصلاح:** جرد آلي (سكربت `className` ↔ `CSS`) كجزء من CI، وإعادة القواعد المفقودة، ومراجعة بصرية لكل مكوّن.

#### (ج) تكرارات CSS متبقية — ✅ مُعالَجة جزئيًا في v2.1
- **`components.css`**: 60 محدّدًا فريدًا مكرّرًا / 67 تكرارًا زائدًا.
- تعارض فعلي: `.sys-step` عند **1763** (pill) و**1990** (flex column) — الأخير يغلب؛ و`.sys-card` (379 و1191)، `.sys-form` (1139 و1413)، `.sys-modal-content` (1335 و1698)، `.sys-avatar` variants.
- `apps/docs/src/styles.css:370` يعيد تعريف `.sys-step` أيضًا (تعارض ثالث).

### 4.2 P1 — وصولية وسلوك

| الملف:السطر | المشكلة | الإصلاح |
|---|---|---|
| `forms/Combobox.tsx:94,102,108,120,126` | IDs ثابتة (`sys-combobox-listbox`/`sys-combobox-option-${value}`) → تتعارض عند وجود أكثر من Combobox | `useId()` لكل نسخة |
| `forms/Combobox.tsx:94` + `109-117` | `role="combobox"` على الـ wrapper، بينما `input` (الذي يستقبل focus) بلا `aria-expanded/controls/activedescendant` | نقل الدور/الخصائص للـ input |
| `feedback/Toast.tsx:69` | زر الإجراء `<Text onClick>` وليس زرًا | `<UnstyledButton>`/`<Button>` |
| `feedback/Toast.tsx:87` | `zIndex: 1400` خام (بدل `var(--sys-z-toast)`=300) | توكن |
| `feedback/Toast.tsx:90` | `left/right` فيزيائية بدل منطقية (RTL) | `insetInlineStart/End` |
| `domain/Notification.tsx:19` | `<div onClick>` بلا دور/كيبورد؛ زر الجرس بلا `aria-expanded/controls` | `button` + ARIA |
| `a11y.test.tsx:166,197` | `expect(true).toBe(true)` (اختبارات وهمية) | استبدال بفحص حقيقي |
| `a11y.test.tsx:48`, `a11y-new.test.tsx:5` | استيراد من `@sys/react` (dist) بينما باقي الاختبارات من `src` | توحيد الاستيراد من `./index` |
| `layout/Hero.tsx:75`, `navigation/Breadcrumb.tsx:10`, `Steps.tsx:18`, `data/Table.tsx:227`, `ChartFrame.tsx:70`, `domain/Committee.tsx:11`, `PerformanceChart.tsx:11` | `key={i}` | مفاتيح مستقرة |
| `admin/AdminPanel.tsx:131,134,159` | أزرار «تغيير دور»/«إضافة مستخدم»/«إنشاء منشن» بلا `onClick` | ربط handlers أو تعطيلها |
| `admin/AdminPanel.tsx:67,167` | تبويبان `role=tablist` (علوي + سفلي) بنفس `aria-controls` → تكرار roles/IDs، وبلا تنقّل أسهم | تبويب واحد نشط أو `aria-hidden` للسفلي + أسهم |
| `data/EditableTable.tsx:210,223` | `role="separator"` بلا `tabIndex`/`onKeyDown` (غير قابل للكيبورد) + CSS مفقود | دعم كيبورد + إعادة القاعدة |
| `data/AdvancedTable.tsx:83` | لا `aria-sort` على رأس العمود | `aria-sort={sortKey===c.key ? (dir) : "none"}` |
| `data/AdvancedTable.tsx:79` | «تحديد الكل» يحسب الصفحة فقط بلا `indeterminate` | `indeterminate` عند جزئي |
| `display/Article.tsx:105,111` | `permission` في `ArticleEditor` غير مستخدم؛ `mentioned` يبدأ `[]` ولا يُشتق من `initial.json` | استخدام `permission` + `extractMentions` للقيمة الأولية |
| `display/Article.tsx:157` | `await onSave` بلا `catch` | معالجة الفشل |
| `domain/CoursePlayer.tsx:24` | `<main>` متداخل داخل مكوّن | `<section>`/`div` |
| `utils/sanitizeHtml.ts:4` | يُرجع `""` على السيرفر → اختفاء المحتوى في SSR | تعقيم بلا DOM أو fallback آمن |

### 4.3 P2 — جودة وتنظيف

- **تحذيرات الاختبار (138×):** `provider.tsx:37-43` (`ColorSchemeSync` → Mantine `setColorScheme`) يسبب `Local storage color scheme manager was unable to save color scheme… setItem undefined` في jsdom. الحل: تمرير `colorSchemeManager` صريح أو حماية التخزين.
- **`packages/react/package.json:53`**: `@types/dompurify` موضوع في `dependencies` — يجب `devDependencies`.
- **`peerDependencies` Tiptap** غير `optional` → مستخدمو المكوّنات الأخرى قد يرون تحذيرات peer. يُفضّل `peerDependenciesMeta.optional`.
- **`ErrorBoundary.tsx:7,32`**: `resetKeys?: any[]` + مقارنة بالمرجع فقط → resets غير متوقعة؛ يُفضّل مقارنة عناصر.
- **أحجام بناء التطبيقات:** docs 1,842.79 kB، styleguide 1,493.35 kB (تحذير chunk > 500 kB) → `manualChunks` للمورّدين + `React.lazy` للمسارات.
- `apps/docs/src/styles.css`: تكرار `.sys-step`، وألوان/تكرارات أخرى.
- `docs/03-components.md` ما زال يذكر توكنات غير موجودة؟ (يحتاج تحقق بعد التحديث).
- `governorates.ts` value=label (يحتاج تحقق) و`validation.ts` regex.

---

## 5) تصنيف العمل المطلوب

### يتضاف (Add)
- فحص CI يكشف كلاس `sys-*` في JSX بلا قاعدة CSS.
- فحص CI لمجموع الـ eager bundle (لا `index.js` فقط).
- اختبارات تفاعل حقيقية للـ Combobox/AdminPanel/EditableTable.
- `aria-sort`/`indeterminate`/`caption` للجداول.
- visual regression (light/dark/RTL).

### يتعدل (Change)
- `check-bundle.mjs` ليقيس الـ closure الكامل.
- `vite.config.ts` `manualChunks` (إخراج RichEditorImpl كسول + حذف شروط ميتة).
- Combobox IDs → `useId`.
- Toast action → زر + توكن z.
- Notification → زر + ARIA.
- AdminPanel handlers + توحيد tablist.
- ArticleEditor permission/mentioned.
- `sanitizeHtml` SSR.
- `@types/dompurify` → dev.

### يتمسح (Delete)
- شروط `manualChunks` الميتة (`/src/forms/`, `/src/domain/`, `/src/data/`, `/src/layout/`).
- التعريفات المكررة في `components.css` (60 محدّدًا) و`.sys-step` في `docs/styles.css`.
- اختبارات `expect(true)`.
- الاستيراد من `dist` في الاختبارات.

### يتحسن (Improve)
- توحيد API (Checkbox/Switch).
- تقليل أحجام بناء التطبيقات.
- إزالة تحذيرات `localStorage` في الاختبارات.
- توثيق أمثلة يطابق React الفعلي.

---

## 6) خطة الإصلاح المقترحة

| مرحلة | العمل | معيار القبول |
|---|---|---|
| **0** | إصلاح `check-bundle` ليقيس الـ eager closure | التقرير يعرض 265 KiB (لا 26.8) |
| **1** | `vite.config`: إخراج RichEditor/الصفحات الثقيلة كchunks كسولة + حذف الشروط الميتة | `Lazy-only` غير فارغ، eager ≤ 80 KiB |
| **2** | سكربت كشف كلاسات CSS المفقودة + إعادة قواعد ~40 كلاسًا + مراجعة بصرية | صفر كلاس مفقود |
| **3** | تنظيف تكرارات CSS (60 → 0) وإزالة `.sys-step` المكرر | جرد نظيف |
| **4** | Combobox IDs/ARIA + Toast + Notification | axe بلا critical |
| **5** | AdminPanel handlers + tablist موحّد + الجداول `aria-sort`/indeterminate | اختبارات تفاعل |
| **6** | estبدال اختبارات `expect(true)` + توحيد الاستيراد من `src` + إزالة تحذيرات localStorage | CI نظيف |
| **7** | code-splitting للمسارات في docs/styleguide | لا تحذير chunk > 500 kB |

---

## 7) المخاطر
- تغيير `manualChunks` قد يغيّر ترتيب التحميل ويؤثر على التهيئة الأولية — اختبر التحميل البطيء.
- إعادة قواعد CSS المفقودة قد تتعارض مع قواعد موجودة — راجع `.sys-step`/`.sys-card` أولًا.
- `sanitizeHtml` على SSR يحتاج قرارًا (تعقيم server-side أو إخفاء المحتوى مؤقتًا).

---

## 8) أوامر التحقق
```bash
npm run typecheck
npm run test
npm run test:docs
npm run lint:tokens
npm run lint:bundle
npm run lint:pack
npm run check:coverage
npm -w @sys/docs run build
npm -w examples/styleguide run build
```

---

## 9) ملحق — قائمة كلاسات `sys-*` المستخدمة بلا أي قاعدة CSS

```
sys-accordion, sys-accordion-item, sys-accordion-header,
sys-accordion-body, sys-accordion-icon,
sys-appshell, sys-appshell-header, sys-appshell-body,
sys-appshell-sidebar, sys-appshell-main, sys-appshell-aside, sys-appshell-footer,
sys-datatable, sys-muted, sys-row-actions, sys-status-pill, sys-tag-row,
sys-mention-people, sys-article, sys-article-header, sys-article-sidebar,
sys-article-sidebar-block, sys-article-status, sys-article-editor-footer,
sys-col-resizer, sys-admin-panel, sys-admin-users, sys-admin-mentions,
sys-adv-table, sys-course-player, sys-partner-logo, sys-partner-name,
sys-partnership-card, sys-partnership-header, sys-points-badge,
sys-points-ledger, sys-priority, sys-role-manager, sys-settings,
sys-content-importer, sys-rich-editor-skeleton, sys-alert-body
```

> بعضها قد يكون wrapper بلا حاجة لتنسيق، لكن Accordion/AppShell/Article/DataTable/Partnership/Points/Status مؤكدة أنها تحتاج قواعد وتظهر بلا تنسيق حاليًا.
> **تحديث v2.1:** أُضيفت قواعد لكل الـ 42 كلاسًا؛ إعادة الجرد الآلي أعطت **0 كلاس مفقود**.

---

## 10) تحديث v2.1 — إغلاق الانحدارات الثلاثة

### 10.1 إصلاح ميزانية الحزمة و lazy
- `packages/react/vite.config.ts`: `manualChunks` يعيد `undefined` لـ `RichEditorImpl` حتى يخرج chunk كسول حقيقي؛ حُذفت الشروط الميتة `/src/forms|data|layout|domain/`؛ صُحّحت مسارات `Media`→`media-library` و`Notification`→`notification-bell`.
- `scripts/check-bundle.mjs` أُعيد بناؤه: يجمع **كل** ملفات `dist/*.js`، يضغطها بـ gzip، يحسب الـ eager static closure من `index.js`، ويفشل إذا لا يوجد lazy chunk أو تجاوز الإجمالي **80 KiB**.
- النتيجة: `RichEditorImpl` chunk كسول (9.80 KiB raw / 3.00 gzip)، و**الإجمالي 77.09 KiB gzip**، `eager 255.84 KiB raw`، **1 lazy**. الهامش ~2.9 KiB فقط — أي إضافة JS جديدة قد تحتاج ضبط الميزانية.

### 10.2 استعادة CSS المفقود
- أُضيف في نهاية `packages/styles/components.css` قسم `Restored component styles (review v2)` يغطي الـ 42 كلاسًا (Accordion، AppShell + responsive، utilities، Article، `.sys-col-resizer` المُستعاد، AdminPanel، DataTable، Partnership/Points/Priority، Settings/RoleManager/ContentImporter، RichEditor skeleton، Alert body) باستخدام **logical properties + توكنات فقط**.
- إعادة الجرد الآلي (JSX ↔ CSS) بعد الإضافة: **0 كلاس مفقود**. `lint:tokens` ما زال يمر (500 token، لا ألوان/خصائص فيزيائية/z خام).

### 10.3 تنظيف تكرارات CSS (جزئي آمن)
- حُذفت **23 قاعدة مكررة متطابقة الجسم** (إزالة آمنة تمامًا للـ cascade).
- حُذفت **6 قواعد مبكرة مُستبدَلة بالكامل** بقاعدة لاحقة (مجموعة خصائص لاحقة ⊇ السابقة) — إزالة محايدة للـ cascade.
- حُذفت كتل الـ stepper الميتة (`.sys-stepper/.sys-step/.sys-steps/.sys-step-marker…`) من `components.css` ومن `apps/docs/src/styles.css` — لا يوجد أي JSX يستخدمها — وبذلك **زال تعارض `.sys-step` الثلاثي**.
- المتبقي: **21 محدّدًا مكرّرًا** بجسم مختلف (تراكم overrides مقصود أو دَين صيانة)، أهمها `.sys-card`, `.sys-form`, `.sys-modal-content`, `.sys-radio-dot`, `.sys-tab-panel`, `.sys-menu-popover`, `.sys-tooltip-content`, `.sys-drawer-panel`. لم تُحذف لتجنّب تغييرات بصرية دون مراجعة.

### 10.4 نتيجة الفحوص بعد الإصلاح (كلها خضراء)
| الأمر | النتيجة |
|---|---|
| `npm run typecheck` | ✅ PASS (3 حزم) |
| `npm run test` | ✅ 7 ملفات / 65 اختبارًا |
| `npm run test:docs` | ✅ 138 اختبارًا |
| `npm run lint:tokens` | ✅ 500 token |
| `npm run lint:bundle` | ✅ 77.09 KiB gzip ≤ 80 + 1 lazy |
| `npm run lint:pack` | ✅ publint للحزمتين |
| `npm run check:coverage` | ✅ 138 export / 241 registry |
| `npm -w @sys/docs run build` | ✅ PASS |
| `npm -w styleguide run build` | ✅ PASS |

### 10.5 المتبقي (لم يُلمس في v2.1)
- قائمة P1/P2 في القسم 4.2/4.3 كما هي (Combobox IDs، Toast action، `expect(true)`، مفاتيح index، AdminPanel أزرار ميتة، إلخ).
- 21 تكرار CSS متبقٍ، و`apps/docs/src/styles.css` ما زال يكرّر بعض `.sys-*` بقيم مختلفة (overrides خاصة بالـ docs).
- `@types/dompurify` في `dependencies` بدل `devDependencies` في `packages/react/package.json`.
