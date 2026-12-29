import { translateDS } from "../../localization";
import React, { useState, useMemo } from "react";
import { Table as MTable, ScrollArea, Group, Text, Stack } from "@mantine/core";
import { Button } from "../ui/Button";
import { Input } from "../forms/Input";
import { Checkbox } from "../forms/Selection";

export interface Column { key: string; label: string; sortable?: boolean; filterable?: boolean; width?: number; render?: (v: any, row: any) => React.ReactNode; }
export interface AdvancedTableProps { columns: Column[]; rows: any[]; pageSize?: number; selectable?: boolean; onBulkAction?: (action: string, ids: string[]) => void; className?: string; emptyText?: string; }

export function AdvancedTable({ columns, rows, pageSize = 10, selectable, onBulkAction, className, emptyText = "لا توجد بيانات" }: AdvancedTableProps) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let r = [...rows];
    for (const c of columns) {
      const q = (filters[c.key] || "").trim().toLowerCase();
      if (q && c.filterable) r = r.filter((row) => String(row[c.key] ?? "").toLowerCase().includes(q));
    }
    if (sortKey) {
      r.sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av ?? "").localeCompare(String(bv ?? ""), "ar");
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return r;
  }, [rows, columns, filters, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const paged = filtered.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };

  const toggleSelect = (id: string) => setSelected((prev) => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const toggleAll = (checked: boolean) => {
    if (!checked) setSelected(new Set());
    else setSelected(new Set(paged.map((r) => r.id)));
  };

  const exportCSV = () => {
    const header = columns.map((c) => c.label).join(",");
    const body = filtered.map((r) => columns.map((c) => JSON.stringify(r[c.key] ?? "")).join(",")).join("\n");
    const blob = new Blob([header + "\n" + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "export.csv"; a.click(); URL.revokeObjectURL(url);
  };

  const colWidth = (c: Column) => c.width ?? (c.filterable ? 180 : 150);
  const selectW = 48;

  return (
    <div className={`sys-adv-table ${className ?? ""}`}>
      <Group className="sys-table-toolbar" justify="space-between" mb="sm" wrap="wrap">
        <Group gap="xs" wrap="wrap">
          {selectable && selected.size > 0 && (
            <>
              <Text fz="sm" fw={500}>{selected.size} محدد</Text>
              <Button type="button" size="sm" variant="outline" danger onClick={() => onBulkAction?.("delete", [...selected])}>حذف المحدد</Button>
              <Button type="button" size="sm" variant="outline" onClick={() => setSelected(new Set())}>إلغاء التحديد</Button>
            </>
          )}
        </Group>
        <Button type="button" size="sm" variant="outline" onClick={exportCSV}>تصدير CSV</Button>
      </Group>
      <ScrollArea>
        <MTable highlightOnHover withTableBorder withRowBorders className="sys-react-table" fz="14px" style={{ width: "100%", minWidth: (selectable ? selectW : 0) + columns.reduce((a, c) => a + colWidth(c), 0) }}>
          <MTable.Thead>
            <MTable.Tr>
              {selectable && (
                <MTable.Th style={{ width: selectW, minWidth: selectW, textAlign: "center", verticalAlign: "bottom" }}>
                  <Checkbox checked={paged.length > 0 && selected.size === paged.length} onChange={(e) => toggleAll(e.currentTarget.checked)} aria-label="تحديد جميع الصفوف" />
                </MTable.Th>
              )}
              {columns.map((c) => (
                <MTable.Th key={c.key} style={{ width: colWidth(c), minWidth: colWidth(c), verticalAlign: "bottom" }}>
                  <Stack gap={6}>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => c.sortable && toggleSort(c.key)}
                      style={{ padding: 0, justifyContent: "flex-start", height: "auto", fontWeight: 600, whiteSpace: "nowrap" }}
                      disabled={!c.sortable}
                    >
                      <span>{c.label}</span>
                      {c.sortable && <span style={{ opacity: sortKey === c.key ? 1 : 0.4, fontSize: "var(--text-xs)", marginInlineStart: "var(--space-1)" }}>{sortKey === c.key ? (sortDir === "asc" ? "▲" : "▼") : "⇅"}</span>}
                    </Button>
                    {c.filterable ? (
                      <Input
                        size="xs"
                        placeholder="فلتر…"
                        value={filters[c.key] || ""}
                        onChange={(e) => { setFilters((f) => ({ ...f, [c.key]: e.target.value })); setPage(0); }}
                        style={{ width: "100%", minWidth: 0 }}
                      />
                    ) : (
                      <div className="sys-adv-table-spacer" />
                    )}
                  </Stack>
                </MTable.Th>
              ))}
            </MTable.Tr>
          </MTable.Thead>
          <MTable.Tbody>
            {paged.length === 0 && (
              <MTable.Tr>
                <MTable.Td colSpan={columns.length + (selectable ? 1 : 0)}>
                  <Text c="dimmed" ta="center" py="md">{emptyText}</Text>
                </MTable.Td>
              </MTable.Tr>
            )}
            {paged.map((r) => (
              <MTable.Tr key={r.id} style={selected.has(r.id) ? { background: "color-mix(in srgb, var(--site-accent) 6%, transparent)" } : undefined}>
                {selectable && (
                  <MTable.Td style={{ width: selectW, minWidth: selectW, textAlign: "center" }}>
                    <Checkbox checked={selected.has(r.id)} onChange={() => toggleSelect(r.id)} aria-label={`تحديد ${r.id}`} />
                  </MTable.Td>
                )}
                {columns.map((c) => (
                  <MTable.Td key={c.key} style={{ minWidth: 0, verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    {c.render ? c.render(r[c.key], r) : (r[c.key] ?? "—")}
                  </MTable.Td>
                ))}
              </MTable.Tr>
            ))}
          </MTable.Tbody>
        </MTable>
      </ScrollArea>
      <Group className="sys-table-toolbar" justify="space-between" mt="sm" wrap="wrap">
        <Text fz="sm" c="dimmed">{filtered.length} {translateDS("سجل")}</Text>
        <Group gap="xs">
          <Button type="button" size="sm" variant="outline" disabled={safePage === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>{translateDS("السابق")}</Button>
          <Text fz="sm" c="dimmed" style={{ minWidth: 60, textAlign: "center" }}>{safePage + 1} / {totalPages}</Text>
          <Button type="button" size="sm" variant="outline" disabled={safePage >= totalPages - 1} onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}>{translateDS("التالي")}</Button>
        </Group>
      </Group>
    </div>
  );
}
