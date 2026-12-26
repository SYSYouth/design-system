import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import axe from "axe-core";
import {
  SysProvider,
  Accordion,
  Alert,
  Breadcrumb,
  Steps,
  AdvancedTable,
  Combobox,
  RichEditor,
} from "@sys/react";

import { PerformanceChart } from "./components/domain/PerformanceChart";
import { AuditLog } from "./components/domain/AuditLog";
import { AdminPanel } from "./components/admin/AdminPanel";

async function check(component: React.ReactNode) {
  const { container } = render(<SysProvider>{component}</SysProvider>);
  const results = await (axe as any).run(container);
  expect(results.violations).toEqual([]);
}

describe("A11y — new components", () => {
  it("Accordion", async () => { await check(<Accordion items={[{ id: "1", title: "T", content: "C" }]} />); });
  it("Alert", async () => { await check(<Alert type="info" title="Info">x</Alert>); });
  it("Breadcrumb", async () => { await check(<Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Page" }]} />); });
  it("Steps", async () => { await check(<Steps steps={[{ title: "S1" }]} current={0} />); });
  it("AdvancedTable", async () => { await check(<AdvancedTable columns={[{ key: "name", label: "Name" }]} rows={[{ id: "1", name: "A" }]} />); });
  it("PerformanceChart", async () => { await check(<PerformanceChart data={[{ label: "A", value: 5 }]} />); });
  it("AuditLog", async () => { await check(<AuditLog entries={[{ id: "1", actor: "B", action: "did", date: "2026-01-01" }]} />); });
  it("Combobox", async () => { await check(<Combobox options={[{ value: "a", label: "خيار أ" }, { value: "b", label: "خيار ب" }]} placeholder="اختر…" />); });
  it("AdminPanel tabs", async () => { await check(<AdminPanel permission="admin" users={[]} />); });
  it("RichEditor", async () => { await check(<RichEditor placeholder="اكتب…" />); });
});