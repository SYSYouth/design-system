import React, { useEffect, useMemo, useState } from "react";
import {
  Table,
  TextInput,
  Select,
  Group,
  Pagination,
  Checkbox,
  Text,
  Loader,
  ScrollArea,
} from "@mantine/core";
import { Icon } from "./icons";

export interface DataTableColumn<T> {
  key: string;
  header: React.ReactNode;
  render?: (row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  numeric?: boolean;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  pageSize?: number;
  emptyMessage?: string;
  loading?: boolean;
  caption?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  onRowClick?: (row: T) => void;
  selectedKeys?: Set<string>;
  onSelectionChange?: (keys: Set<string>) => void;
}

/**
 * Mantine-powered data table with sorting, search, pagination and selection.
 * RTL-aware (relies on DirectionProvider / dir="rtl").
 */
export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  pageSize: initialPageSize = 10,
  emptyMessage = "لا توجد بيانات",
  loading = false,
  caption,
  searchable = true,
  searchPlaceholder = "بحث…",
  onRowClick,
  selectedKeys = new Set<string>(),
  onSelectionChange,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  useEffect(() => {
    setPage(1);
  }, [data, query]);

  const collator = useMemo(() => new Intl.Collator("ar", { numeric: true }), []);

  const filtered = useMemo(() => {
    if (!query.trim()) return data;
    const q = query.trim().toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const raw = (row as Record<string, unknown>)[col.key];
        return String(raw ?? "").toLowerCase().includes(q);
      }),
    );
  }, [data, columns, query]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortable) return filtered;
    const dir = sortDir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortKey];
      const bv = (b as Record<string, unknown>)[sortKey];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return collator.compare(String(av ?? ""), String(bv ?? "")) * dir;
    });
  }, [filtered, columns, sortKey, sortDir, collator]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pageCount);
  const rows = sorted.slice((current - 1) * pageSize, current * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const allSelected = rows.length > 0 && rows.every((r) => selectedKeys.has(keyExtractor(r)));
  const toggleAll = (checked: boolean) => {
    if (!onSelectionChange) return;
    const next = new Set(selectedKeys);
    rows.forEach((r) => {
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
    <div className="sys-datatable">
      {(searchable || onSelectionChange) && (
        <Group className="sys-table-toolbar" justify="space-between" mb="sm" wrap="wrap">
          {searchable && (
            <TextInput
              value={query}
              onChange={(e) => {
                setQuery(e.currentTarget.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              leftSection={<Icon name="search" size={20} />}
              aria-label={searchPlaceholder}
              style={{ maxWidth: 320, width: "100%" }}
            />
          )}
          <Select
            data={["5", "10", "20", "50"].map((v) => ({ value: v, label: `${v} / صفحة` }))}
            value={String(pageSize)}
            onChange={(v) => {
              setPageSize(Number(v) || 10);
              setPage(1);
            }}
            aria-label="عدد الصفوف"
            w={140}
          />
        </Group>
      )}

      {sorted.length === 0 ? (
        <Text c="dimmed" ta="center" py="xl">
          {emptyMessage}
        </Text>
      ) : (
        <ScrollArea>
          <Table aria-label={caption} highlightOnHover className="sys-react-table" fz="14px">
            <Table.Thead>
              <Table.Tr>
                {onSelectionChange && (
                  <Table.Th w={48}>
                    <Checkbox
                      checked={allSelected}
                      onChange={(e) => toggleAll(e.currentTarget.checked)}
                      aria-label="تحديد جميع الصفوف"
                    />
                  </Table.Th>
                )}
                {columns.map((col) => {
                  const active = sortKey === col.key;
                  return (
                    <Table.Th
                      key={col.key}
                      style={col.numeric ? { textAlign: "start" } : undefined}
                      aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : undefined}
                    >
                      {col.sortable ? (
                        <Group gap={4} wrap="nowrap" onClick={() => toggleSort(col.key)} style={{ cursor: "pointer" }}>
                          <span>{col.header}</span>
                          <span aria-hidden="true">{active ? (sortDir === "asc" ? "↑" : "↓") : "↕"}</span>
                        </Group>
                      ) : (
                        col.header
                      )}
                    </Table.Th>
                  );
                })}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {rows.map((row, index) => {
                const k = keyExtractor(row);
                return (
                  <Table.Tr
                    key={k}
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
                      <Table.Td>
                        <Checkbox
                          checked={selectedKeys.has(k)}
                          onChange={(e) => toggleRow(row, e.currentTarget.checked)}
                          aria-label={`تحديد صف ${k}`}
                        />
                      </Table.Td>
                    )}
                    {columns.map((col) => (
                      <Table.Td
                        key={col.key}
                        style={col.numeric ? { textAlign: "start" } : undefined}
                      >
                        {col.render
                          ? col.render(row, index)
                          : String((row as Record<string, unknown>)[col.key] ?? "")}
                      </Table.Td>
                    ))}
                  </Table.Tr>
                );
              })}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      )}

      {pageCount > 1 && (
        <Group justify="center" mt="md">
          <Pagination value={current} total={pageCount} onChange={setPage} />
        </Group>
      )}
    </div>
  );
}

DataTable.displayName = "DataTable";