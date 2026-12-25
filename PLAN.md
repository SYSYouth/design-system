# خطة: جداول قابلة للتعديل + صفحات مقالات + محرر نصوص غني

> هذا مستند تخطيط (لا تغييرات كود بعد). كل مرحلة مستقلة ويمكن تنفيذها تدريجيًا.

## 1. جداول قابلة للتعديل (Editable Tables)

### 1.1 الهدف
- تمكين **الكتابة والتعديل داخل خلايا الجدول** (inline editing) في `DataTable`/`Table` للمشرفين (admin tools).
- دعم أنواع حقول: نص، رقم، اختيار (select)، تاريخ، مربع اختيار، textarea.
- حفظ/إلغاء par صف، validation، optimistic update + rollback.

### 1.2 API مقترح (توافق مع Mantine)
- `DataTable` props جديدة:
  - `editable?: boolean` (أو `editing?: boolean` للتحكم global)
  - `onCellChange?: (row, column, value) => void | Promise<void>`
  - `editableColumns?: string[]` (أو تعريف per-column `{ key, editor: "text"|"number"|"select"|"date"|"checkbox"|"textarea", options? }`)
  - `rowActions?: "save"|"cancel"|"delete"` (شريط إجراءات per row)
  - `permission?: "admin" | "editor" | "viewer"` (إخفاء أدوات حسب الدور)
- مكونات فرعية:
  - `EditableCell` (يبدل بين view/edit)
  - `RowActions` (حفظ/إلغاء/حذف)
  - `useEditableTable` hook (state: editingRowId, draft values, dirty, save/cancel)

### 1.3 UX
- نقرة/Double-click أو زر "تعديل" لتفعيل وضع التعديل لصف.
- Tab/Enter للانتقال بين خلايا الصف; Esc للإلغاء.
- تأكيد حذف (Modal) + undo (toast) اختياري.
- أعمدة غير قابلة للتعديل (id, createdAt) للقراءة فقط.
- دعم mobile: بطاقات (card) بدل جدول (كما في doc-props) مع أزرار edit.

### 1.4 أمان/صلاحيات
- `permission` prop + context `SysProvider` role.
- إخفاء أدوات admin للمستخدم العادي.
- Optimistic UI + rollback عند فشل API.

### 1.5 ملفات متأثرة
- `packages/react/src/components/display/DataTable.tsx` (أو Table)
- `packages/react/src/components/forms/` (إضافة `EditableCell`)
- `packages/react/src/hooks/useEditableTable.ts`
- `apps/docs` صفحة/مثال "جدول قابل للتعديل"

---

## 2. هيكل صفحات المقالات (Article Pages)

### 2.1 الهدف
- مكون `ArticlePage`/`ArticleEditor` يعرض:
  - العنوان، المحتوى (rich text)، المؤلف (author)، المتعاونون (collaborators)، تاريخ، tags.
  - **منشن (@mention)** أثناء الكتابة: كتابة `@اسم` يفتح قائمة (اسم + صورة) واختيار → يُضاف كـ mention (رابط/شارة).
  - قائمة "المذكورين" (mentioned users) في الشريط الجانبي/أسفل.
  - إمكانية إنشاء **حساب mention (ghost account)** للمقالات (بدون حساب حقيقي) — يظهر في القائمة but marked "mention-only".
- التحكم (admin tools): تعديل/حذف/نشر/أرشفة، إدارة المتعاونين.

### 2.2 نموذج البيانات (مقترح)
```ts
interface Article {
  id: string;
  title: string;
  content: RichDoc;            // Tiptap JSON
  authorId: string;            // user account
  collaboratorIds: string[];   // user accounts
  mentionedIds: string[];       // user OR ghost accounts
  status: "draft"|"published"|"archived";
  createdAt; updatedAt;
}
interface UserAccount { id; name; avatarUrl; email?; }
interface GhostMention { id; displayName; avatarUrl?; kind: "ghost"; } // mention-only
```

### 2.3 مكونات
- `ArticlePage` (عرض) — header (author + collaborators avatars), body (rich text read-only), sidebar (mentioned list, tags, meta).
- `ArticleEditor` (تحرير) — title input + RichEditor + toolbar + mention autocomplete.
- `MentionList` / `MentionChip` (اسم + صورة).
- `CollaboratorPicker` (اختيار متعاونين من المستخدمين).
- `GhostMentionCreator` (إنشاء mention-only account).

### 2.4 Mention UX (مثل WhatsApp)
- Trigger `@` → popover with search (debounced) over users + ghosts.
- كل عنصر: صورة + اسم + (badge "mention-only" إن كان ghost).
- Enter/click لإدراج mention node (غير قابل للتعديل كنص).
- قائمة "المذكورين" تُحدّث تلقائيًا من محتوى المقال (derived from mention nodes).
- إمكانية إنشاء ghost mention inline ("إنشاء حساب mention: <اسم>").

### 2.5 صلاحيات
- admin: create/edit/delete/publish/archive, manage collaborators, create ghosts.
- editor: edit own articles + mention.
- viewer: read + (maybe) comment.

---

## 3. محرر نصوص غني (Rich Text Editor)

### 3.1 التوصية (بحث Gravity/Index)
- استخدام **Tiptap** (`@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-mention`, `@tiptap/extension-placeholder`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-table`, ...) — متوافق مع React 18 وRTL.
- بدائل: Lexical (Meta) — أخف لكن API أصعب؛ Quill — أقدم.
- اختيار: **Tiptap** لسهولة extensions (mentions, tables, images) ودعم RTL/AR.

### 3.2 الميزات (بدون نقص)
- تنسيق: bold/italic/underline/strike, headings H1–H3, lists (bullet/ordered/task), blockquote, code (inline + block), horizontal rule.
- إدراج: links, images (upload + URL), tables (إضافة/حذف صفوف/أعمدة، merge)، embeds.
- mentions (@user) مع avatar.
- placeholder، word count، autosave (debounced)، undo/redo.
- RTL-first + دعم LTR snippets (code).
- mobile toolbar (collapsible) + keyboard shortcuts.

### 3.3 تكامل مع @sys
- مكون `RichEditor` في `packages/react/src/components/forms/RichEditor.tsx`.
- props: `value` (JSON or HTML), `onChange`, `placeholder`, `mentionProvider`, `readOnly`, `toolbar?`.
- theme tokens (dark/light) — استخدام CSS variables للمحرر.
- export types.

### 3.4 التبعيات (لإضافتها)
```
@tiptap/react @tiptap/pm @tiptap/starter-kit
@tiptap/extension-mention @tiptap/extension-placeholder
@tiptap/extension-image @tiptap/extension-link @tiptap/extension-table
@tiptap/extension-task-list @tiptap/extension-task-item
@tiptap/extension-underline @tiptap/extension-text-align
```
(تحقق من إصدارات متوافقة مع React 18.)

---

## 4. خطة التنفيذ (Phases)

### Phase 0 — Decisions (1 يوم)
- تأكيد Tiptap vs Lexical.
- تأكيد نموذج البيانات (user vs ghost mention).
- تأكيد صلاحيات (admin/editor/viewer) وربطها بـ SysProvider.

### Phase 1 — RichEditor MVP (3–5 أيام)
- تثبيت Tiptap + starter-kit + placeholder + link + image.
- مكون `RichEditor` + toolbar + dark mode.
- مثال في docs (صفحة "محرر نصوص").
- tests: render, onChange, keyboard.

### Phase 2 — Mentions (2–3 أيام)
- extension-mention + suggestion popover (avatar + name).
- mention provider (search users/ghosts) + create ghost inline.
- MentionList sidebar + derived mentionedIds.

### Phase 3 — Tables in editor (2 أيام)
- extension-table + toolbar controls.
- integration with editable tables (Phase 4).

### Phase 4 — Editable DataTable (3–4 أيام)
- `useEditableTable` + `EditableCell` + RowActions.
- types + validation + optimistic updates.
- mobile cards + admin permission gating.
- docs example.

### Phase 5 — Article pages (3–4 أيام)
- ArticlePage/ArticleEditor + CollaboratorPicker + GhostMentionCreator.
- status workflow (draft/publish/archive).
- docs pages + registry entries.

### Phase 6 — Polish (2 أيام)
- autosave, undo/redo, a11y, mobile, tests, docs.

**المجموع التقديرى:** ~15–20 يوم عمل.

---

## 5. المخاطر
- bundle size (Tiptap ~+120KB gz) — code-split per route.
- RTL: need `dir` awareness in editor; test Arabic typing.
- mention search performance — debounce + virtualization.
- ghost accounts: naming collisions, cleanup policy.
- table editing on mobile — fallback to cards.

## 6. أسئلة مفتوحة (للتأكيد)
1. هل نستخدم Tiptap (موصى به) أم Lexical؟
2. هل mentions تشير إلى مستخدمين حقيقيين فقط أم ghost مسموح (كما طلبت — مسموح)؟
3. هل admin tools تظهر بناءً على role في SysProvider أم prop منفصل؟
4. هل autosave مطلوب في MVP أم لاحقًا؟
5. هل نحتاج collaborative editing (Yjs) — خارج النطاق (لا في هذه الخطة)؟
```

## 7. الخطوة التالية (اقتراح)
- البدء بـ Phase 1 (RichEditor) لأن mentions/tables تعتمد عليه.
- إعداد Gravity Index search لـ "rich text editor React" لاختيار إصدارات Tiptap متوافقة.
---

## 8. Progress (executed)

### Completed
- تم VolunteerForm: Arabic-only name validation; +20 Egypt code stripped in phone/guardianPhone inputs.
- تم RichEditor (Tiptap) with toolbar, mentions (@), ghost mention creation, extractMentions. Exported from @sys/react.
- تم EditableTable with inline editing, types, save/cancel, validation, permission gating, mobile-ready.
- تم ArticleView + ArticleEditor (author, collaborators, mentions sidebar, status pill, admin actions).
- تم AdminPanel (tabs: tasks, bonuses, warnings, users, mentions) with editable tables.
- تم Docs pages: /rich-editor, /editable-table, /article, /admin + sidebar links.
- تم Styles in packages/styles/components.css.
- تم typecheck 0; builds succeed; Playwright smoke tests pass (no pageerror).

### Notes
- Tiptap bundle (~872KB) — consider code-splitting per route in a follow-up.
- Collaborative editing (Yjs) remains out of scope.
