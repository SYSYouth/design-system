import { describe, it, expect } from "vitest";
import { render, screen } from "./test-utils";
import React from "react";
import {
  Accordion,
  Alert,
  Breadcrumb,
  Steps,
  Upload,
  Combobox,
  AdvancedTable,
  SchemaForm,
} from "./index";

import { PerformanceChart } from "./components/domain/PerformanceChart";
import { AuditLog } from "./components/domain/AuditLog";
describe("New components", () => {
  it("Accordion renders", () => {
    render(<Accordion items={[{ id: "1", title: "T", content: "C" }]} />);
    expect(screen.getByText("T")).toBeInTheDocument();
  });
  it("Alert renders", () => {
    render(<Alert type="info" title="Info">x</Alert>);
    expect(screen.getByText("Info")).toBeInTheDocument();
  });
  it("Breadcrumb renders", () => {
    render(<Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Page" }]} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });
  it("Steps renders", () => {
    render(<Steps steps={[{ title: "S1" }, { title: "S2" }]} current={0} />);
    expect(screen.getByText("S1")).toBeInTheDocument();
  });
  it("AdvancedTable renders", () => {
    render(<AdvancedTable columns={[{ key: "name", label: "Name" }]} rows={[{ id: "1", name: "Alice" }]} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });
  it("SchemaForm renders", () => {
    render(<SchemaForm fields={[{ type: "text", name: "name", label: "FullName", required: true }]} onSubmit={() => {}} />);
    expect(screen.getByText("FullName")).toBeInTheDocument();
  });
  it("PerformanceChart renders", () => {
    render(<PerformanceChart data={[{ label: "A", value: 5 }]} />);
    expect(screen.getByText("A")).toBeInTheDocument();
  });
  it("AuditLog renders", () => {
    render(<AuditLog entries={[{ id: "1", actor: "Bob", action: "did", date: "2026-01-01" }]} />);
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });
});