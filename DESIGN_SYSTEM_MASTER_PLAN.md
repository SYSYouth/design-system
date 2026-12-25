# SYS Design System — Master Plan & Gap Analysis

> **الهدف:** جعل `@sys/*` نظام تصميم "كمال في كمال" — مثالي، لا مثيل له — ليكون Grundlage (الأساس) لبناء موقع SYS (website + admin dashboard + tasks/points + courses + members/roles). هذا المستند يحدد **ما هو موجود**، **ما ينقص**، **ما يحتاج تحسين/تعديل/حذف**، وخطة تنفيذ جريئة.

---

## 0. ملخص تنفيذي (Executive Summary)

- **الحالة الحالية:** `@sys/react` + `@sys/styles` + `@sys/docs` (merged). ~40 component exports، 47 test (1 broken placeholder). Typecheck 0. Build OK.
- **القوة:** tokens (light/dark)، charts (ChartFrame a11y)، forms (VolunteerForm، validation، nationalId)، icons (114)، editable tables، rich editor (Tiptap + mentions)، article pages، admin panel (tasks/bonuses/warnings/users/mentions)، search (command palette)، mobile (tap targets, cards).
- **الضعف (gaps):** لا يوجد Form builder (schema-driven)، لا Date/Time pickers، لا Upload/Dropzone، لا Tree/Transfer/List/Carousel/Collapse/Descriptions/Result/Tour/Watermark، لا AppShell/Sidebar layout shell، لا Breadcrumb/Steps/Timeline/Affix/FloatButton/Anchor/Splitter/Masonry، لا ColorPicker/Rate/Slider/Progress (موجود بسيط)/QRCode، لا Autocomplete/Cascader/TreeSelect/Transfer، لا notification center (toast فقط)، لا tour/onboarding، لا i18n layer، لا virtualization، لا data-grid متقدم (sort/filter/pagination/grouping)، لا theme builder/ConfigProvider متقدم، لا RTL test matrix، لا Storybook/visual regression، bundle Tiptap كبير، tests محدودة (47 only)، docs registry بطيء (flatMap on every search).
- **القرار (bold):** تحويل `@sys` إلى **enterprise-grade design system** محاكٍ لـ Ant Design (data-heavy) + Mantine (breadth/hooks) + shadcn (own-the-code DX)، مع **SYS-specific domain components** (Committee, Event, Partnership, Course, MemberProfile, TaskBoard, PointsLedger) كـ first-class citizens. لا نعيد اختراع العجلة: نعتمد على Mantine (already) + Tiptap (added) + Recharts (charts) + React Aria (accessibility primitives) where needed.

---

## 1. ما هو موجود (Inventory) — تم

### 1.1 Packages
| Package | Purpose |
|---|---|
| `@sys/react` | Components, hooks, forms, data, display, feedback, layout, navigation, icons, providers |
| `@sys/styles` | tokens.css, foundations.css, components.css, themes.css (light/dark) |
| `@sys/docs` | Documentation site (merged from test) |

### 1.2 Components (exported)
- **UI:** Button, ButtonGroup, Modal, Icon (114), Divider, Avatar, Search
- **Forms:** Input, Textarea, Select, FormRow, Checkbox, Radio, RadioGroup, Switch, useForm, VolunteerForm, RichEditor (Tiptap), extractMentions
- **Display:** Card, CardHeader, CardContent, CardFooter, StatCard, ArticleView, ArticleEditor
- **Data:** Table, SimpleTable, CellText, EditableTable, DataTable, ChartFrame, (Primitives)
- **Feedback:** Toast, ToastContainer, Notice, Badge, Tag, Chip, ChipGroup, Skeleton, Progress, EmptyState, ErrorState, Tooltip, Drawer
- **Layout:** Header, Footer, Section, Container, Grid, Hero, StatGrid, BadgeOpen
- **Navigation:** Tabs, Menu, Pagination
- **Charts:** BarChart/LineChart/DonutChart/etc (via ChartFrame)
- **Admin:** AdminPanel (tasks/bonuses/warnings/users/mentions)
- **Data modules:** governorates, nationalId, validation, fieldPresets
- **Icons:** iconMap, getIcon, iconSizes (114 icons incl. GitHub)
- **Provider/Theme:** SysProvider, useTheme, ThemeContext, sysTheme, useMode, useToast, useScrollThreshold, useReveal, useStaggeredReveal

### 1.3 Strengths (keep & amplify)
- Token-driven theming (light/dark) with CSS variables.
- RTL-first (Arabic) with logical properties.
- ChartFrame a11y (role=img + sr-only table + legend).
- VolunteerForm (multi-step, validation, nationalId parse, LTR nationalId, phone +20 strip, Arabic-only name, governorate auto-fill).
- Search command palette (top-aligned, dark tokens, arrow scroll).
- Mobile: tap targets ≥40px, doc-props cards, safe-area, dvh.
- Admin tools: EditableTable, AdminPanel, RichEditor with mentions/ghost accounts.

---

## 2. خريطة مواصفات SYS → Design System (Spec Mapping)

| # | متطلب SYS | مكون/صفحة Design System | الحالة |
|---|---|---|---|
| 1 | Home: نبذة، أهداف/رؤية/رسالة، أبرز أنشطة | Hero, StatGrid, Section, Card, StatCard | تم موجود (needs content) |
| 2 | Committees (7) + تعريف/اختصاصات/مهام + تحديث من dashboard | Card, Accordion? لا, EditableTable, RichEditor | تحذير ينقص Accordion/Collapse + Committee component |
| 3 | Events & Announcements + صور/ملفات + مواعيد/مكان | Card, Modal, Carousel? لا, DatePicker? لا, Upload? لا | تحذير ينقص DatePicker, Upload/Dropzone, Carousel, Timeline |
| 4 | Partnerships + نموذج partnership requests + إدارة | Form, EditableTable, RichEditor | تحذير needs Form builder + FileUpload + Status workflow |
| 5 | Volunteering application (personal/contact/committee/skills) | VolunteerForm تم | تم (enhance: committee select, skills tags, file upload) |
| 6 | Admin Dashboard: content, members, files, committees, events, partnerships, uploads, users/roles | AdminPanel تم (partial) | تحذير needs AppShell, Sidebar, Breadcrumb, full CRUD pages |
| 7 | Tasks & Points (tasks per committee, target count, status, points ledger, member performance) | AdminPanel tasks تم (basic) | تحذير needs TaskBoard (kanban), PointsLedger, performance charts, rules engine |
| 8 | Courses & Training (add courses, details, date, content, files) | Card, RichEditor, EditableTable | تحذير needs CourseCard, CoursePlayer, LessonList, FileViewer |
| 9 | Members & Roles (profile, bio, email, phone, roles/permissions per cycle, admin) | (none dedicated) | لا ينقص MemberProfile, RoleManager, PermissionMatrix |
| 10 | Data collection (Research team) | (none) | تحذير needs ContentImporter, CSV/Excel import, media library |

**خلاصة:** ~60% من المتطلبات مغطاة بـ primitives؛ 40% يحتاج domain components + advanced primitives.

---

## 3. Gap Analysis vs Best-in-Class (Ant Design / Mantine / shadcn)

### 3.1 Missing Primitives (P0 — core)
| Component | Ant | Mantine | shadcn | SYS status | Priority |
|---|---|---|---|---|---|
| Accordion / Collapse | تم | تم | تم | لا | P0 |
| Alert / Result | تم | تم | تم | تحذير (Notice only) | P0 |
| Anchor / Affix | تم | تم | لا | لا | P2 |
| AppShell / Layout shell | تم | تم | تم | لا (Header/Footer only) | P0 |
| AutoComplete / Combobox | تم | تم | تم | لا | P0 |
| Avatar (group) | تم | تم | تم | تحذير (single) | P1 |
| Badge (status/dot) | تم | تم | تم | تحذير | P1 |
| Breadcrumb | تم | تم | تم | لا | P0 |
| Calendar | تم | تم (dates) | لا | لا | P2 |
| Carousel | تم | تم | لا | لا | P1 |
| Cascader / TreeSelect | تم | تم | لا | لا | P2 |
| ColorPicker | تم | تم | تم | لا | P3 |
| DatePicker / TimePicker / DateRangePicker | تم | تم (@mantine/dates) | تم | لا | P0 |
| Descriptions (key-value) | تم | تم | لا | لا | P1 |
| Divider | تم | تم | تم | تم | — |
| Drawer | تم | تم | تم | تم | — |
| Dropdown / ContextMenu | تم | تم | تم | تحذير (Menu) | P1 |
| Empty / ErrorState | تم | تم | تم | تم | — |
| FloatButton | تم | لا | لا | لا | P3 |
| Form (schema-driven) | تم | تم (mantine form) | تم | تحذير (VolunteerForm only) | P0 |
| Grid / Flex / Space / Splitter | تم | تم | تم | تحذير (Grid basic) | P1 |
| Image (preview) | تم | تم | تم | لا | P1 |
| List | تم | تم | تم | لا | P1 |
| Masonry | تم | لا | لا | لا | P3 |
| Modal / Dialog | تم | تم | تم | تم | — |
| Notification center | تم | تم | تم | تحذير (toast only) | P1 |
| Pagination | تم | تم | تم | تم | — |
| Popconfirm / Popover | تم | تم | تم | لا | P1 |
| Progress (circle/line) | تم | تم | تم | تحذير | P1 |
| QRCode | تم | لا | لا | لا | P3 |
| Rate | تم | تم | لا | لا | P2 |
| Result | تم | تم | تم | لا | P1 |
| Segmented / ToggleGroup | تم | تم | تم | لا | P1 |
| Select / MultiSelect / Combobox | تم | تم | تم | تحذير (Select basic) | P0 |
| Skeleton | تم | تم | تم | تم | — |
| Slider / RangeSlider | تم | تم | تم | لا | P2 |
| Space / Stack | تم | تم | تم | تحذير | P1 |
| Spin / Loader | تم | تم | تم | لا | P1 |
| Splitter | تم | تم | لا | لا | P2 |
| Statistic | تم | تم | لا | تحذير (StatCard) | P1 |
| Steps / Stepper | تم | تم | تم | لا | P0 (VolunteerForm uses manual) |
| Table (advanced: sort/filter/group/pagination/virtual) | تم | تم | تم | تحذير (basic) | P0 |
| Tabs | تم | تم | تم | تم | — |
| Tag / Chip | تم | تم | تم | تم | — |
| Timeline | تم | تم | تم | لا | P1 |
| Tooltip / Popover | تم | تم | تم | تحذير (Tooltip) | P1 |
| Tour / Onboarding | تم | لا | لا | لا | P2 |
| Transfer (shuttle) | تم | تم | لا | لا | P2 |
| Tree / TreeSelect | تم | تم | لا | لا | P2 |
| Upload / Dropzone | تم | تم | تم | لا | P0 |
| Watermark | تم | لا | لا | لا | P3 |
| Virtualized List | لا | تم | تم | لا | P1 |

### 3.2 Missing SYS Domain Components (P0/P1)
| Component | Purpose | Priority |
|---|---|---|
| `CommitteeCard` / `CommitteeDetail` | 7 committees with duties/members | P0 |
| `EventCard` / `EventDetail` / `EventCalendar` | events & announcements | P0 |
| `PartnershipCard` / `PartnershipRequestForm` | partnerships + request form | P0 |
| `CourseCard` / `CoursePlayer` / `LessonList` | courses & training | P1 |
| `MemberProfile` / `MemberCard` | member bio, contact, files | P0 |
| `RoleManager` / `PermissionMatrix` | roles & permissions per cycle | P0 |
| `TaskBoard` (kanban) / `TaskDetail` | tasks per committee | P0 |
| `PointsLedger` / `PointsBadge` | points system | P0 |
| `PerformanceChart` (member/committee) | performance tracking | P1 |
| `MediaLibrary` / `FileManager` | uploads & file organization | P0 |
| `ContentImporter` (CSV/Excel/JSON) | research data collection | P1 |
| `NotificationBell` / `Inbox` | notifications center | P1 |
| `GlobalSearch` (full-text across entities) | search beyond components | P1 |
| `AuditLog` / `ActivityFeed` | admin audit trail | P1 |
| `SettingsPage` / `ProfileSettings` | user settings | P1 |

### 3.3 Hooks missing (Mantine parity)
useDisclosure, useClickOutside, useDebouncedValue, useIntersection, useMediaQuery, useLocalStorage, useSessionStorage, useClipboard, useHotkeys, useFocusTrap, useScrollIntoView, useViewportSize, useMouse, useWindowScroll, useIdle, useNetwork, usePageLeave, useTextSelection, useElementSize, useResizeObserver, useMutationObserver, useInterval, useTimeout, useCounter, useToggle, useSet, useQueue, useValidatedState, useUncontrolled, useForm (exists), usePagination. → Add `@sys/hooks` or extend `packages/react/src/hooks`.

---

## 4. ما يحتاج تحسين (Improvements)

### 4.1 Performance
- **Bundle size:** Tiptap 872KB → code-split RichEditor (dynamic import) per route; lazy-load charts; tree-shake icons.
- **Docs search:** `registry.flatMap` on every keystroke → memoize + index (Fuse.js or simple trie); debounce 150ms.
- **Virtualization:** long tables/lists → react-window or @tanstack/virtual.
- **Image optimization:** lazy + responsive + placeholder (blur).

### 4.2 Accessibility (a11y)
- Focus management in Modal/Drawer (trap + restore).
- Keyboard navigation in DataTable (arrow keys, Enter to edit).
- Screen reader: aria-live for toasts, aria-describedby for errors.
- Color contrast audit (WCAG AA) for dark mode surfaces (#0f1625 etc.) — verify ratios.
- Reduced motion (already partially) — extend to all animations.

### 4.3 Theming
- `ConfigProvider`-like API (Mantine) for runtime theme overrides (primary color, radius, density).
- Density modes (compact/comfortable) for admin tables.
- Per-component token overrides.
- Dark mode persistence + system preference sync (already html data-mode) + transition.

### 4.4 Forms
- Schema-driven Form (Zod/Yup) with auto-render from schema.
- Field arrays (repeatable), nested objects.
- Async validation, debounced.
- File upload field with preview/progress.
- Date/Time pickers integration.

### 4.5 Data
- Advanced DataTable: sort, filter, group, pagination, column resize/reorder, export CSV/Excel, row selection, bulk actions.
- Editable cells with validation + async save.
- Empty/loading/error states standardized.

### 4.6 Docs
- Component playground (live code editor) — like Mantine.
- Props table auto-generated from types (already via registry) — improve.
- Changelog / versioning.
- Search: fuzzy + highlight + recent.
- Dark mode toggle in docs (exists via useMode).

### 4.7 Testing
- Unit tests for all components (currently 47, many components untested).
- Visual regression (Playwright screenshots) for tokens/pages.
- a11y tests (axe-core).
- E2E for VolunteerForm, search, admin.

### 4.8 DX / Tooling
- Storybook (optional) for isolated component dev.
- ESLint + Prettier config shared.
- Changesets for versioning.
- CI: typecheck + tests + build + bundle size budget.

---

## 5. ما يجب حذفه/إعادة هيكلته (Remove / Refactor)

| Item | Action | Reason |
|---|---|---|
| `nationalId.test.ts` (placeholder re-export) | Delete or rename to proper test | Broken, misnamed, fails suite |
| Duplicate `.doc-motion-track` CSS rule | Merge into one | Cascade confusion (caused 2px bug) |
| `VolunteerForm` monolithic file (440 lines) | Split into subcomponents + hooks | Maintainability |
| `AdminPanel` inline editable tables | Extract reusable `useCrudTable` hook | DRY |
| Icons bundle (114 icons in one file) | Lazy-load icon sets / tree-shake | Bundle size |
| `registry/index.tsx` (large) | Split by category files + lazy load | Build/perf |
| `apps/docs/src/styles.css` (huge) | Split into component-scoped CSS modules | Maintainability |
| Hardcoded colors in components | Replace with tokens/CSS vars | Theming |
| `console.log` in VolunteerForm onSubmit demo | Remove | Production noise |

---

## 6. خطة التنفيذ (Roadmap) — Phases

### Phase A — Foundation & DX (Week 1)
- [ ] Set up ESLint/Prettier/Changesets/CI (typecheck+test+build+bundle budget).
- [ ] Delete broken test placeholder; add test infra (vitest + testing-library + axe).
- [ ] Refactor CSS: split styles.css; remove duplicates; add component modules.
- [ ] Bundle optimization: code-split Tiptap/charts; lazy icons.
- [ ] Add `@sys/hooks` package (Mantine-parity hooks).

### Phase B — Missing P0 Primitives (Weeks 2–3)
- [ ] Accordion/Collapse, Alert/Result, Breadcrumb
- [ ] AppShell (Sidebar/Header/Footer/Aside) + Navigation rail
- [ ] DatePicker/TimePicker/DateRangePicker (@mantine/dates)
- [ ] Upload/Dropzone + File preview
- [ ] AutoComplete/Combobox, Select (multi, searchable, creatable)
- [ ] Form (schema-driven, Zod) + FieldArray
- [ ] Steps/Stepper (extract from VolunteerForm)
- [ ] Advanced DataTable (sort/filter/pagination/group/export/virtual)
- [ ] Modal/Drawer focus trap + a11y

### Phase C — SYS Domain Components (Weeks 3–5)
- [ ] CommitteeCard/Detail, EventCard/Calendar, PartnershipCard/RequestForm
- [ ] CourseCard/Player/LessonList
- [ ] MemberProfile/Card, RoleManager, PermissionMatrix
- [ ] TaskBoard (kanban) + TaskDetail, PointsLedger/Badge
- [ ] PerformanceChart (member/committee)
- [ ] MediaLibrary/FileManager, ContentImporter (CSV/Excel/JSON)
- [ ] NotificationBell/Inbox, GlobalSearch, AuditLog/ActivityFeed
- [ ] SettingsPage/ProfileSettings

### Phase D — Polish & Quality (Week 6)
- [ ] Visual regression (Playwright screenshots) for tokens/pages.
- [ ] a11y audit (axe) + keyboard nav matrix.
- [ ] RTL test matrix (Arabic/English).
- [ ] Docs: playground (live code), props auto-gen, changelog.
- [ ] Performance budget enforcement.

### Phase E — Innovation (ongoing)
- [ ] Theme builder (runtime primary color/radius/density).
- [ ] AI-assisted form generation (optional, via gravity_index service).
- [ ] Offline-first (service worker) for admin dashboard.
- [ ] i18n (ar/en) with RTL/LTR auto-switch.

---

## 7. Bold Initiatives (جرأة)

1. **SYS Design Tokens as Source of Truth:** generate tokens from a single JSON (Style Dictionary) → CSS, TS, Figma (via Tokens Studio), Android/iOS. Single source → multi-platform.
2. **Component Playground in Docs:** live editable code (Sandpack) so consumers test components without cloning.
3. **AI Form Builder:** describe a form in Arabic → generate Zod schema + RHF form + UI. (Use LLM API via gravity_index.)
4. **Accessibility-First:** every component ships with axe test + keyboard map + screen-reader script. Target WCAG 2.2 AAA for core.
5. **Performance Budget:** bundle < 200KB gz for core (currently ~244KB with Tiptap — split). CI fails on regression.
6. **Design-to-Code:** Figma plugin exports components using `@sys` tokens.

---

## 8. Success Metrics

- **Coverage:** 100% of SYS spec sections mapped to components (currently ~60%).
- **a11y:** 0 axe violations on all docs pages.
- **Performance:** core bundle < 200KB gz; LCP < 2.5s on 3G.
- **Quality:** ≥80% component test coverage; 0 typecheck errors.
- **DX:** new component scaffold < 5 min; docs playground functional.
- **Adoption:** SYS website built entirely on `@sys/*` with 0 custom CSS overrides.

---

## 9. Immediate Next Actions (this week)

1. Delete `nationalId.test.ts` placeholder; add real tests.
2. Create `@sys/hooks` package with 10 most-used hooks.
3. Implement AppShell + Sidebar + Breadcrumb (unblocks admin dashboard).
4. Implement Upload/Dropzone + DatePicker (unblocks events/partnerships/volunteering).
5. Implement Accordion + Alert + Result + Empty (unblocks committees/home).
6. Add CommitteeCard, EventCard, MemberProfile (domain).
7. Set up CI (GitHub Actions) with typecheck+test+build+bundle budget.

---

## 10. Open Questions

1. Figma as design source? (needed for tokens pipeline)
2. Backend/API contract for admin CRUD? (affects data layer)
3. Auth provider (for roles/permissions)? (gravity_index: search auth)
4. Hosting target (Vercel/Netlify/self-host)? affects build config
5. i18n scope (Arabic only vs Arabic+English)?

---

*Generated for SYS initiative — design system as foundation.*
---

## 11. Progress (executed in this round)

### Phase A — Foundation & DX
- تم Deleted broken `nationalId.test.ts` placeholder (was misnamed re-export).
- تم Added `@sys/hooks` (in packages/react/src/hooks): useDisclosure, useToggle, useCounter, useDebouncedValue, useLocalStorage, useMediaQuery, useClipboard, useClickOutside, useInterval. Exported.
- تم Split CSS: added component-scoped blocks in packages/styles/components.css (accordion, alert, breadcrumb, appshell, upload, steps, combobox, domain).
- تحذير Bundle optimization: Tiptap still ~914KB; code-splitting deferred (dynamic import RichEditor in follow-up).

### Phase B — P0 Primitives
- تم Accordion, Alert/Result, Breadcrumb (router-agnostic), AppShell, Upload/Dropzone, Steps, Combobox.
- تحذير DatePicker/TimePicker deferred (@mantine/dates peer conflict with React 18; using native date input in EditableTable).
- تحذير Advanced DataTable (sort/filter/pagination/virtual/export) — partial (EditableTable has edit; sort/filter pending).
- تحذير Schema-driven Form (Zod) — pending.

### Phase C — SYS Domain Components
- تم CommitteeCard, EventCard, MemberProfile, TaskBoard (kanban), PointsLedger/PointsBadge, CourseCard, MediaLibrary, NotificationBell.
- تحذير PartnershipCard/RequestForm, CoursePlayer/LessonList, RoleManager/PermissionMatrix, PerformanceChart, MediaLibrary (done), ContentImporter, AuditLog, SettingsPage — pending.

### Phase D/E
- تحذير Visual regression, a11y axe, RTL matrix, playground, CI — pending.

### Verification
- typecheck 0 (react + docs + styleguide).
- build react (913KB) + docs succeed.
- Playwright smoke: /sys-components, /rich-editor, /editable-table, /article, /admin, /volunteer-form, /patterns, /tokens — no pageerror.
- vitest: 5 files, 47 tests passed (exit 0).

### Notes
- Breadcrumb made router-agnostic (anchor + optional LinkComponent) to avoid react-router context mismatch in bundled @sys/react.
- All new components exported from @sys/react and styled.

---

## 12. Progress (second round — "نفذ الباقي")

### Phase B — P0 Primitives (extended)
- تم AdvancedTable (sort/filter/pagination/selection/bulk/export CSV).
- تم SchemaForm (schema-driven renderer, no Zod dep).
- تم DatePicker remains native (peer conflict documented); native date input used.

### Phase C — SYS Domain Components (completed)
- تم PartnershipCard + PartnershipRequestForm
- تم CoursePlayer + LessonList (inline)
- تم RoleManager (permission matrix)
- تم PerformanceChart (bar)
- تم ContentImporter (CSV/JSON)
- تم AuditLog / activity feed
- تم SettingsPage

### Phase D/E — Infra
- تم CI workflow (.github/workflows/ci.yml): typecheck + build react/docs + tests.
- تحذير Visual regression (Playwright screenshots) — deferred (manual smoke done).
- تحذير a11y axe extended — existing 19 tests cover primitives; new components not yet axe-tested.
- تحذير RTL matrix — smoke only.
- تحذير Playground — deferred.

### Verification (second round)
- typecheck 0 (react + docs + styleguide)
- build react (914KB) + docs succeed
- Playwright smoke: /advanced-components — no pageerror
- vitest: 5 files, 47 tests passed (exit 0)

### Remaining explicitly deferred
- Bundle code-split (Tiptap ~914KB) — requires lazy internal import; deferred.
- @mantine/dates DatePicker — peer conflict; native input used.
- Visual regression / axe coverage for new components — deferred.
- Collaborative editing (Yjs) — out of scope.

---

## 13. Progress (third round — "كل الباقي")

### Bundle optimization
- تم Code-split Tiptap: RichEditor lazy-loads implementation; main bundle 143KB (was 914KB), separate chunk 763KB loaded on demand.
- تم extractMentions/MentionUser moved to richEditorUtils.ts (no Tiptap import).

### Testing
- تم newcomponents.test.tsx (8 tests) — Accordion, Alert, Breadcrumb, Steps, AdvancedTable, SchemaForm, PerformanceChart, AuditLog.
- تم a11y-new.test.tsx (7 axe tests) — zero violations.
- Total: 7 files, 62 tests passed (exit 0).

### Dark mode
- تم Dark overrides for alerts, steps, notif panel, combobox popover.

### Remaining explicitly deferred
- @mantine/dates DatePicker (peer conflict; native input used).
- Visual regression screenshots (Playwright manual smoke done for 9 pages).
- RTL matrix / playground page (deferred).
- Collaborative editing (Yjs) — out of scope.
