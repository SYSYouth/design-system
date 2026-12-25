import React from "react";
import { Tabs as MTabs, Menu as MMenu, Pagination as MPagination, Group } from "@mantine/core";

/* ---------- Tabs ---------- */
export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  active: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
  dir?: "rtl" | "ltr";
  className?: string;
}

export const Tabs = ({ items, active, onChange, ariaLabel, className }: TabsProps) => (
  <MTabs value={active} onChange={(v) => v && onChange(v)} className={className} aria-label={ariaLabel}>
    <MTabs.List>
      {items.map((t) => (
        <MTabs.Tab key={t.id} value={t.id}>
          {t.label}
        </MTabs.Tab>
      ))}
    </MTabs.List>
    {items.map((t) => (
      <MTabs.Panel key={t.id} value={t.id} pt="sm">
        {t.content}
      </MTabs.Panel>
    ))}
  </MTabs>
);
Tabs.displayName = "Tabs";

/* ---------- Menu / Dropdown ---------- */
export interface MenuItem {
  id: string;
  label: React.ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  danger?: boolean;
}

export interface MenuProps {
  trigger: React.ReactNode;
  items: MenuItem[];
  ariaLabel?: string;
  align?: "start" | "end";
  className?: string;
}

export const Menu = ({ trigger, items, align = "start", className }: MenuProps) => (
  <span className={className}>
    <MMenu position={align === "end" ? "bottom-end" : "bottom-start"}>
      <MMenu.Target>{trigger}</MMenu.Target>
      <MMenu.Dropdown>
        {items.map((it) => (
          <MMenu.Item
            key={it.id}
            disabled={it.disabled}
            color={it.danger ? "red" : undefined}
            onClick={it.onSelect}
          >
            {it.label}
          </MMenu.Item>
        ))}
      </MMenu.Dropdown>
    </MMenu>
  </span>
);
Menu.displayName = "Menu";

/* ---------- Pagination ---------- */
export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  ariaLabel?: string;
  dir?: "rtl" | "ltr";
  className?: string;
}

export const Pagination = ({ page, pageCount, onChange, ariaLabel, dir, className }: PaginationProps) => (
  <Group justify="center" className={className}>
    <MPagination value={page} total={pageCount} onChange={onChange} aria-label={ariaLabel} dir={dir} />
  </Group>
);
Pagination.displayName = "Pagination";