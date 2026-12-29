import { translateDS } from "../../localization";
import React from "react";
import { Table as MTable, ScrollArea, Text, Group } from "@mantine/core";

export interface PointsEntry { id: string; member: string; points: number; reason: string; date?: string; }
export interface PointsLedgerProps { entries: PointsEntry[]; className?: string; }

export function PointsLedger({ entries, className }: PointsLedgerProps) {
  const total = entries.reduce((a, e) => a + e.points, 0);
  return (
    <div className={`sys-points-ledger ${className ?? ""}`}>
      <Group mb="xs">
        <Text fw={600}>المجموع: {total} نقطة</Text>
      </Group>
      <ScrollArea>
        <MTable highlightOnHover withTableBorder withRowBorders verticalSpacing="sm" fz="sm" style={{ width: "100%", tableLayout: "fixed" }}>
          <MTable.Thead>
            <MTable.Tr>
              <MTable.Th className="sys-table-col-member">{translateDS("العضو")}</MTable.Th>
              <MTable.Th className="sys-table-col-points">{translateDS("النقاط")}</MTable.Th>
              <MTable.Th className="sys-table-col-reason">السبب</MTable.Th>
              <MTable.Th className="sys-table-col-date">{translateDS("التاريخ")}</MTable.Th>
            </MTable.Tr>
          </MTable.Thead>
          <MTable.Tbody>
            {entries.map((e) => (
              <MTable.Tr key={e.id}>
                <MTable.Td>{e.member}</MTable.Td>
                <MTable.Td style={{ color: e.points >= 0 ? "var(--ok, #16a34a)" : "var(--danger, #dc2626)", fontWeight: 600 }}>
                  {e.points > 0 ? "+" : ""}{e.points}
                </MTable.Td>
                <MTable.Td>{e.reason}</MTable.Td>
                <MTable.Td>{e.date || "—"}</MTable.Td>
              </MTable.Tr>
            ))}
            {entries.length === 0 && (
              <MTable.Tr>
                <MTable.Td colSpan={4}>
                  <Text c="dimmed" ta="center" py="md">{translateDS("لا توجد بيانات")}</Text>
                </MTable.Td>
              </MTable.Tr>
            )}
          </MTable.Tbody>
        </MTable>
      </ScrollArea>
    </div>
  );
}

export function PointsBadge({ points }: { points: number }) {
  return <span className="sys-points-badge">{points} نقطة</span>;
}