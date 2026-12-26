import React, { useMemo, useState } from "react";
import {
  Table as MTable,
  Checkbox,
  Text,
  Loader,
  Group,
  ScrollArea,
} from "@mantine/core";

/* ---------- CellText ---------- */
export interface CellTextProps {
  children: React.ReactNode;
  truncate?: boolean;
  className?: string;
}

export const CellText = ({ children, truncate, className }: CellTextProps) => (
  <Text
    className={className}
    truncate={truncate}
    style={truncate ? { maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } : undefined}
  >
    {children}
  </Text>
);
CellText.displayName = "CellText";

/* ---------- Table ---------- */
export interface TableColumn<T> {
  key: string;
  header: React.ReactNode;
  render?: (row: T, index: number) => React.ReactNode;
  numeric?: boolean;
  sortable?: boolean;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  variant?: "default" | "compact" | "zebra" | "stack";
  onRowClick?: (row: T) => void;
  selectedKeys?: Set<string>;
  onSelectionChange?: (keys: Set<string>) => void;
  className?: string;
  emptyMessage?: string;
  loading?: boolean;
  caption?: string;
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  variant = "default",
  onRowClick,
  selectedKeys = new Set<string>(),
  onSelectionChange,
  className,
  emptyMessage = "لا توجد بيانات",
  loading = false,
  caption,
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const collator = useMemo(() => new Intl.Collator("ar", { numeric: true }), []);
  const sorted = useMemo(() => {
    if (!sortKey) return data;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortable) return data;
    const dir = sortDir === "asc" ? 1 : -1;
    return [...data].sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortKey];
      const bv = (b as Record<string, unknown>)[sortKey];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return collator.compare(String(av ?? ""), String(bv ?? "")) * dir;
    });
  }, [data, columns, sortKey, sortDir, collator]);
  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const allSelected = data.length > 0 && data.every((r) => selectedKeys.has(keyExtractor(r)));
  const toggleAll = (checked: boolean) => {
    if (!onSelectionChange) return;
    const next = new Set(selectedKeys);
    data.forEach((r) => {
      const k = keyExtractor(r);
      if (checked) next.add(k);
      else next.delete(k);
    });
    onSelectionChange(next);
  };
  const toggleRow = (row: T, checked: boolean) => {
    if (!onSelectionChange) return;
    const next = new Set(selectedKeys);
    const k = keyExtractor(row);
    if (checked) next.add(k);
    else next.delete(k);
    onSelectionChange(next);
  };

  if (loading) {
    return (
      <Group justify="center" p="xl" role="status" aria-live="polite">
        <Loader />
      </Group>
    );
  }

  return (
    <ScrollArea className={`sys-react-table-wrap ${className ?? ""}`}>
      <MTable
        aria-label={caption}
        highlightOnHover
        withTableBorder={variant === "stack"}
        withRowBorders={variant === "zebra" || variant === "stack"}
        className={`sys-react-table ${variant === "compact" ? "sys-react-table--compact" : ""}`}
        fz="14px"
      >
        <MTable.Thead>
          <MTable.Tr>
            {onSelectionChange && (
              <MTable.Th w={48}>
                <Checkbox
                  checked={allSelected}
                  onChange={(e) => toggleAll(e.currentTarget.checked)}
                  aria-label="تحديد جميع الصفوف"
                />
              </MTable.Th>
            )}
            {columns.map((col) => {
              const active = sortKey === col.key;
              return (
                <MTable.Th
                  key={col.key}
                  style={col.numeric ? { textAlign: "start", cursor: col.sortable ? "pointer" : undefined } : { cursor: col.sortable ? "pointer" : undefined }}
                  aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : undefined}
                  onClick={col.sortable ? () => toggleSort(col.key) : undefined}
                >
                  <Group gap={4} wrap="nowrap">
                    <span>{col.header}</span>
                    {col.sortable && <span aria-hidden="true">{active ? (sortDir === "asc" ? "↑" : "↓") : "↕"}</span>}
                  </Group>
                </MTable.Th>
              );
            })}
          </MTable.Tr>
        </MTable.Thead>
        <MTable.Tbody>
          {sorted.length === 0 ? (
            <MTable.Tr>
              <MTable.Td colSpan={columns.length + (onSelectionChange ? 1 : 0)}>
                <Text c="dimmed" ta="center" py="md">
                  {emptyMessage}
                </Text>
              </MTable.Td>
            </MTable.Tr>
          ) : (
            sorted.map((row, index) => (
              <MTable.Tr
                key={keyExtractor(row)}
                onClick={() => onRowClick?.(row)}
                tabIndex={onRowClick ? 0 : undefined}
                style={onRowClick ? { cursor: "pointer" } : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onRowClick(row);
                        }
                      }
                    : undefined
                }
              >
                {onSelectionChange && (
                  <MTable.Td>
                    <Checkbox
                      checked={selectedKeys.has(keyExtractor(row))}
                      onChange={(e) => toggleRow(row, e.currentTarget.checked)}
                      aria-label={`تحديد صف ${keyExtractor(row)}`}
                    />
                  </MTable.Td>
                )}
                {columns.map((col) => (
                  <MTable.Td key={col.key} style={col.numeric ? { textAlign: "start" } : undefined}>
                    {col.render ? col.render(row, index) : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </MTable.Td>
                ))}
              </MTable.Tr>
            ))
          )}
        </MTable.Tbody>
      </MTable>
    </ScrollArea>
  );
}

/* ---------- SimpleTable ---------- */
export interface SimpleTableProps {
  headers: React.ReactNode[];
  rows: React.ReactNode[][];
  variant?: "default" | "compact" | "zebra" | "stack";
  className?: string;
  caption?: string;
}

export const SimpleTable = ({ headers, rows, variant = "default", className, caption }: SimpleTableProps) => (
  <ScrollArea className={`sys-react-table-wrap ${className ?? ""}`}>
    <MTable
      aria-label={caption}
      highlightOnHover
      withTableBorder={variant === "stack"}
      withRowBorders={variant === "zebra" || variant === "stack"}
      className={`sys-react-table ${variant === "compact" ? "sys-react-table--compact" : ""}`}
      fz="14px"
    >
      <MTable.Thead>
        <MTable.Tr>
          {headers.map((h, i) => (
            <MTable.Th key={i}>{h}</MTable.Th>
          ))}
        </MTable.Tr>
      </MTable.Thead>
      <MTable.Tbody>
        {rows.map((r, ri) => (
          <MTable.Tr key={ri}>
            {r.map((c, ci) => (
              <MTable.Td key={ci}>{c}</MTable.Td>
            ))}
          </MTable.Tr>
        ))}
      </MTable.Tbody>
    </MTable>
  </ScrollArea>
);
SimpleTable.displayName = "SimpleTable";