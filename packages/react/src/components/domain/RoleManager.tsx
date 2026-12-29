import { translateDS } from "../../localization";
import React, { useState } from "react";
import { Table as MTable, ScrollArea, Text } from "@mantine/core";
import { Checkbox } from "../forms/Selection";

export interface Role { id: string; name: string; permissions: string[]; }
export interface RoleManagerProps { roles: Role[]; allPermissions: string[]; onChange?: (roles: Role[]) => void; className?: string; }

export function RoleManager({ roles, allPermissions, onChange, className }: RoleManagerProps) {
  const [local, setLocal] = useState<Role[]>(roles);
  const toggle = (roleId: string, perm: string) => {
    const next = local.map((r) => r.id !== roleId ? r : { ...r, permissions: r.permissions.includes(perm) ? r.permissions.filter((p) => p !== perm) : [...r.permissions, perm] });
    setLocal(next); onChange?.(next);
  };
  return (
    <div className={`sys-role-manager ${className ?? ""}`}>
      <ScrollArea>
        <MTable highlightOnHover withTableBorder withRowBorders verticalSpacing="sm" fz="sm" style={{ width: "100%", tableLayout: "fixed" }}>
          <MTable.Thead>
            <MTable.Tr>
              <MTable.Th className="sys-table-col-role">{translateDS("الدور")}</MTable.Th>
              {allPermissions.map((p) => (
                <MTable.Th key={p} className="sys-table-col-perm" style={{ textAlign: "center" }}>{p}</MTable.Th>
              ))}
            </MTable.Tr>
          </MTable.Thead>
          <MTable.Tbody>
            {local.map((r) => (
              <MTable.Tr key={r.id}>
                <MTable.Td>{r.name}</MTable.Td>
                {allPermissions.map((p) => (
                  <MTable.Td key={p} style={{ textAlign: "center" }}>
                    <Checkbox checked={r.permissions.includes(p)} onChange={() => toggle(r.id, p)} aria-label={`${r.name} ${p}`} />
                  </MTable.Td>
                ))}
              </MTable.Tr>
            ))}
            {local.length === 0 && (
              <MTable.Tr>
                <MTable.Td colSpan={allPermissions.length + 1}>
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