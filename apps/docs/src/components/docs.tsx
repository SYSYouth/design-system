import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActionIcon,
  CloseButton,
  Group,
  Modal,
  NavLink,
  ScrollArea,
  Select,
  Stack,
  Switch,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge as SysBadge, Icon, useMode } from "@sys/react";
import type { DocItem, DocPage, Status } from "../registry/types";
import { categories, registry } from "../registry";

/* Mantine's yellow/gray light badges sit at 1.7–2.7:1; SYS status badges keep
   the documented AA pairs. */
export function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, { variant: "ok" | "warn" | "default"; label: string }> = {
    stable: { variant: "ok", label: "مستقر" },
    beta: { variant: "warn", label: "تجريبي" },
    utility: { variant: "default", label: "أداة" },
  };
  const s = map[status];
  return <SysBadge variant={s.variant}>{s.label}</SysBadge>;
}

export function PageHeader({
  title,
  purpose,
  status,
  category,
}: {
  title: string;
  purpose: string;
  status?: Status;
  category?: string;
}) {
  return (
    <header className="doc-page-header">
      <Group gap="xs" mb={6}>
        {category && (
          <Text fz="xs" c="dimmed" style={{ letterSpacing: ".04em" }}>
            {category}
          </Text>
        )}
        {status && <StatusBadge status={status} />}
      </Group>
      <Title order={1} className="doc-title">
        {title}
      </Title>
      <Text c="dimmed" className="doc-lead">
        {purpose}
      </Text>
    </header>
  );
}

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="doc-code">
      <pre>
        <code>{code}</code>
      </pre>
      <ActionIcon
        variant="subtle"
        className="doc-code-copy"
        aria-label="نسخ الكود"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          } catch {
            setCopied(false);
          }
        }}
      >
        <Icon name={copied ? "check" : "code2"} size={16} />
      </ActionIcon>
    </div>
  );
}

export function PropsTable({ item }: { item: DocItem }) {
  if (!item.props || item.props.length === 0) return null;
  return (
    <div className="doc-props">
      <table>
        <thead>
          <tr>
            <th>الخاصية</th>
            <th>النوع</th>
            <th>الافتراضي</th>
            <th>الوصف</th>
          </tr>
        </thead>
        <tbody>
          {item.props.map((p) => (
            <tr key={p.name}>
              <td>
                <code>{p.name}</code>
                {p.required && <span className="doc-required"> *</span>}
              </td>
              <td>
                <code>{p.type}</code>
              </td>
              <td>{p.def ? <code>{p.def}</code> : "—"}</td>
              <td>{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function VariantGrid({ item }: { item: DocItem }) {
  if (!item.variants || item.variants.length === 0) return null;
  return (
    <div className="doc-variants">
      {item.variants.map((variant) => (
        <figure className="doc-variant" key={variant.name}>
          <div className="doc-variant-stage">{variant.node}</div>
          <figcaption>{variant.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function DoDont({ item }: { item: DocItem }) {
  if (!item.doDont) return null;
  return (
    <div className="doc-dodont">
      <div className="doc-do">
        <Text fw={700} c="var(--ok)">
          <Icon name="check" size={14} /> افعل
        </Text>
        <Text>{item.doDont.do}</Text>
      </div>
      <div className="doc-dont">
        <Text fw={700} c="var(--danger)">
          <Icon name="x" size={14} /> لا تفعل
        </Text>
        <Text>{item.doDont.dont}</Text>
      </div>
    </div>
  );
}

export function A11yNote({ item }: { item: DocItem }) {
  // "—" placeholders only produced a stray bullet.
  const notes = (item.a11y ?? []).filter((a) => a.trim() && a.trim() !== "—");
  if (notes.length === 0) return null;
  return (
    <ul className="doc-a11y">
      {notes.map((a) => (
        <li key={a}>{a}</li>
      ))}
    </ul>
  );
}

/* ---------- Playground ----------
   Controls are generated from the props the component actually supports, so no
   slider is rendered for elements with no `size`/`disabled`. */
type Control = { sizes?: string[]; disabled?: boolean };

const PLAYGROUND: Record<string, Control> = {
  Button: { sizes: ["xs", "sm", "md", "lg"], disabled: true },
  Input: { sizes: ["xs", "sm", "md", "lg"], disabled: true },
  Textarea: { sizes: ["xs", "sm", "md", "lg"], disabled: true },
  Select: { sizes: ["xs", "sm", "md", "lg"], disabled: true },
  Search: { sizes: ["xs", "sm", "md", "lg"], disabled: true },
  Checkbox: { sizes: ["sm", "md", "lg"], disabled: true },
  Radio: { sizes: ["sm", "md", "lg"], disabled: true },
  Switch: { sizes: ["sm", "md", "lg"], disabled: true },
  Chip: { sizes: ["sm", "md"], disabled: true },
  Badge: { sizes: ["sm", "md"] },
  Tag: { sizes: ["sm", "md"] },
  Avatar: { sizes: ["sm", "md", "lg"] },
};

export function Playground({ item }: { item: DocItem }) {
  const control = PLAYGROUND[item.name];
  const first = item.variants?.[0]?.node;
  const [size, setSize] = useState<string | null>(control?.sizes?.[1] ?? null);
  const [disabled, setDisabled] = useState(false);
  if (!control || !first) return null;
  const overrides: Record<string, unknown> = {};
  if (control.sizes) overrides.size = size;
  if (control.disabled) overrides.disabled = disabled;
  const preview = React.isValidElement(first)
    ? React.cloneElement(first as React.ReactElement, overrides)
    : first;
  return (
    <div className="doc-playground">
      <div className="doc-playground-stage">{preview}</div>
      <div className="doc-playground-controls">
        {control.sizes && (
          <Select
            label="الحجم"
            data={control.sizes.map((s) => ({ value: s, label: s }))}
            value={size}
            onChange={setSize}
            w={120}
          />
        )}
        {control.disabled && (
          <Switch checked={disabled} onChange={(e) => setDisabled(e.currentTarget.checked)} label="معطّل" />
        )}
      </div>
    </div>
  );
}

export function TOC({ items }: { items: DocItem[] }) {
  return (
    <nav className="doc-toc" aria-label="محتويات الصفحة">
      <Text fw={600} fz="sm" mb={4}>
        في هذه الصفحة
      </Text>
      <ul>
        {items.map((i) => (
          <li key={i.name}>
            <a href={`#${i.name}`}>{i.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ComponentSection({ item }: { item: DocItem }) {
  return (
    <section className="doc-section" id={item.name}>
      <Title order={2} className="doc-h2">
        {item.name}
      </Title>
      <Text c="dimmed" mb="sm">
        {item.purpose}
      </Text>

      {item.whenUse && (
        <div className="doc-two-col">
          <div>
            <Text fw={700} mb={4}>
              متى تستخدمه
            </Text>
            <ul className="doc-list">
              {item.whenUse.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          {item.whenNot && (
            <div>
              <Text fw={700} mb={4}>
                متى لا تستخدمه
              </Text>
              <ul className="doc-list">
                {item.whenNot.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <VariantGrid item={item} />
      <Playground item={item} />
      {item.props && item.props.length > 0 && (
        <>
          <Text fw={700} mt="md" mb={4}>
            الخصائص (Props)
          </Text>
          <PropsTable item={item} />
        </>
      )}
      {item.code && (
        <>
          <Text fw={700} mt="md" mb={4}>
            الكود
          </Text>
          <CodeBlock code={item.code} />
        </>
      )}
      <DoDont item={item} />
      {item.a11y?.some((a) => a.trim() && a.trim() !== "—") && (
        <>
          <Text fw={700} mt="md" mb={4}>
            الوصولية (A11y)
          </Text>
          <A11yNote item={item} />
        </>
      )}
    </section>
  );
}

export function ComponentPageView({ page }: { page: DocPage }) {
  return (
    <Stack gap="xl">
      <PageHeader title={page.title} purpose={page.purpose} status={page.status} category={page.category} />
      <TOC items={page.items} />
      {page.items.map((item) => (
        <ComponentSection item={item} key={item.name} />
      ))}
    </Stack>
  );
}

const FOUNDATION_LINKS = [
  { to: "/foundations/colors", label: "الأسس · الألوان" },
  { to: "/foundations/typography", label: "الأسس · الطباعة" },
  { to: "/foundations/spacing", label: "الأسس · المسافات" },
  { to: "/foundations/shape", label: "الأسس · الأشكال" },
  { to: "/foundations/elevation", label: "الأسس · الظلال" },
  { to: "/foundations/motion", label: "الأسس · الحركة" },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const grouped = useMemo(
    () => categories.map((c) => ({ category: c, pages: registry.filter((p) => p.category === c) })),
    [],
  );
  const item = (to: string, label: string) => {
    const current = pathname === to;
    return (
      <NavLink
        key={to}
        component={Link}
        to={to}
        label={label}
        onClick={onNavigate}
        active={current}
        aria-current={current ? "page" : undefined}
      />
    );
  };
  return (
    <ScrollArea className="doc-sidebar" type="hover" offsetScrollbars>
      <nav aria-label="أقسام التوثيق">
        {item("/", "نظرة عامة")}
        {FOUNDATION_LINKS.map((l) => item(l.to, l.label))}
        {item("/tokens", "توكنات")}
        {item("/patterns", "الأنماط")}
        {item("/volunteer-form", "نموذج التطوع")}
        {item("/rich-editor", "محرر نصوص")}
        {item("/editable-table", "جدول قابل للتعديل")}
        {item("/article", "صفحة مقال")}
        {item("/admin", "لوحة الإدارة")}
        {item("/sys-components", "مكونات SYS")}
        {item("/advanced-components", "مكونات متقدمة")}
        {grouped.map((g) => (
          <div className="doc-nav-group" key={g.category}>
            <Text className="doc-nav-label">{g.category}</Text>
            {g.pages.map((p) => item(`/components/${p.id}`, p.title))}
          </div>
        ))}
      </nav>
    </ScrollArea>
  );
}

export function TopBar({ onOpenSearch, onOpenNav }: { onOpenSearch: () => void; onOpenNav: () => void }) {
  const { mode, toggleMode } = useMode();
  return (
    <header className="doc-topbar">
      <Group className="doc-topbar-left" gap="sm">
        <ActionIcon className="doc-nav-toggle" variant="subtle" onClick={onOpenNav} aria-label="القائمة">
          <Icon name="layers" />
        </ActionIcon>
        <Link to="/" className="doc-brand">
          SYS <span>Design System</span>
        </Link>
      </Group>
      <Group gap="sm">
        <button className="doc-search-trigger" onClick={onOpenSearch} aria-label="بحث">
          <Icon name="search" size={16} />
          <span>بحث…</span>
          <kbd>Ctrl K</kbd>
        </button>
        <ActionIcon variant="subtle" onClick={toggleMode} aria-label="تبديل الوضع">
          <Icon name={mode === "dark" ? "sun" : "moon"} />
        </ActionIcon>
      </Group>
    </header>
  );
}

/* ---------- Search ---------- */

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function SearchDialog({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!opened) {
      setQ("");
      setActive(0);
    }
  }, [opened]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    const items = registry.flatMap((p) => p.items.map((i) => ({ page: p, item: i })));
    const matched = query
      ? items.filter(
          (r) =>
            r.item.name.toLowerCase().includes(query) ||
            r.page.title.toLowerCase().includes(query) ||
            r.item.purpose.toLowerCase().includes(query),
        )
      : items;
    return matched.slice(0, 12);
  }, [q]);
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${active}"]`) as HTMLElement | null;
    el?.scrollIntoView({ block: "nearest" });
  }, [active, results.length]);

  const go = (pageId: string, itemName: string) => {
    onClose();
    navigate(`/components/${pageId}#${itemName}`);
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      className="doc-search-modal"
      size="lg"
      radius="lg"
      withCloseButton={false}
      title="بحث في التوثيق"
      closeOnEscape
      overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
    >
      <div className="doc-search-box">
        <TextInput
          autoFocus
          aria-label="ابحث عن عنصر"
          placeholder="ابحث عن عنصر…"
          value={q}
          onChange={(e) => {
            setQ(e.currentTarget.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((i) => Math.min(results.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              go(results[active].page.id, results[active].item.name);
            }
          }}
          leftSection={<Icon name="search" size={16} />}
          rightSection={q ? <CloseButton onClick={() => setQ("")} aria-label="مسح البحث" /> : undefined}
        />
      </div>
      <ScrollArea.Autosize mah={360} className="doc-search-results" viewportRef={listRef}>
        <Stack gap={2}>
          {results.map((r, i) => (
            <Link
              key={`${r.page.id}-${r.item.name}`}
              to={`/components/${r.page.id}#${r.item.name}`}
              onClick={onClose}
              data-idx={i}
              className={`doc-search-result${i === active ? " is-active" : ""}`}
            >
              <Group justify="space-between" wrap="nowrap">
                <Text fw={600}>
                  <Highlight text={r.item.name} query={q} />
                </Text>
                <span className="doc-search-meta">
                  {r.page.category} · <Highlight text={r.page.title} query={q} />
                </span>
              </Group>
            </Link>
          ))}
          {results.length === 0 && (
            <Text c="dimmed" ta="center" py="md">
              لا نتائج.
            </Text>
          )}
        </Stack>
      </ScrollArea.Autosize>
      <div className="doc-search-hint">
        <span>↑ ↓ للتنقل</span>
        <span>Enter للفتح</span>
        <span>Esc للإغلاق</span>
      </div>
    </Modal>
  );
}

export function useSearchHotkey(onOpen: () => void) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onOpen]);
}

const PAGE_TITLES: Record<string, string> = {
  "/": "نظرة عامة",
  "/tokens": "التوكنات",
  "/patterns": "الأنماط",
  "/volunteer-form": "نموذج التطوع",
  "/foundations/colors": "الألوان",
  "/foundations/typography": "الطباعة",
  "/foundations/spacing": "المسافات",
  "/foundations/shape": "الأشكال",
  "/foundations/elevation": "الظلال",
  "/foundations/motion": "الحركة",
};

/** Keeps `<title>` and the meta description in sync with the current route. */
export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    let label = PAGE_TITLES[pathname];
    const component = pathname.match(/^\/components\/([\w-]+)/);
    if (!label && component) label = registry.find((p) => p.id === component[1])?.title;
    const title = label ? `${label} · SYS Design System` : "صفحة غير موجودة · SYS Design System";
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        label
          ? `توثيق ${label} في نظام تصميم SYS — مكوّنات React، توكنات Material 3، RTL أصلي.`
          : "الصفحة المطلوبة غير موجودة في توثيق نظام تصميم SYS.",
      );
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
  }, [pathname]);
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}
