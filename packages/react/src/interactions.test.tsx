import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, within } from "./test-utils";
import {
  Select,
  Switch,
  Tabs,
  Pagination,
  Table,
  DataTable,
  Checkbox,
  Radio,
  RadioGroup,
} from "./index";

describe("interactions", () => {
  it("Select calls onChange with the value", () => {
    const onChange = vi.fn();
    render(<Select label="المحافظة" options={[{ value: "c", label: "القاهرة" }]} onChange={onChange} />);
    fireEvent.click(screen.getAllByLabelText("المحافظة")[0]);
    fireEvent.click(screen.getByText("القاهرة"));
    expect(onChange).toHaveBeenCalledWith("c");
  });

  it("Switch toggles", () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="تفعيل" />);
    fireEvent.click(screen.getByLabelText("تفعيل"));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("Checkbox toggles", () => {
    const onChange = vi.fn();
    render(<Checkbox label="موافق" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("موافق"));
    expect(onChange).toHaveBeenCalled();
  });

  it("RadioGroup changes value", () => {
    const onChange = vi.fn();
    render(
      <RadioGroup name="t" value="a" onChange={onChange} ariaLabel="اختيار">
        <Radio value="a" label="أ" />
        <Radio value="b" label="ب" />
      </RadioGroup>,
    );
    fireEvent.click(screen.getByLabelText("ب"));
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("Tabs changes active", () => {
    const onChange = vi.fn();
    render(
      <Tabs
        active="one"
        onChange={onChange}
        items={[
          { id: "one", label: "واحد", content: <span>١</span> },
          { id: "two", label: "اثنان", content: <span>٢</span> },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("tab", { name: "اثنان" }));
    expect(onChange).toHaveBeenCalledWith("two");
  });

  it("Pagination changes page", () => {
    const onChange = vi.fn();
    render(<Pagination page={1} pageCount={3} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "2" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("Table sorts when clicking a sortable header", () => {
    const rows = [
      { id: "1", name: "ب", points: 1 },
      { id: "2", name: "أ", points: 2 },
    ];
    render(
      <Table
        columns={[
          { key: "name", header: "الاسم", sortable: true },
          { key: "points", header: "النقاط", numeric: true },
        ]}
        data={rows}
        keyExtractor={(r) => r.id}
      />,
    );
    fireEvent.click(screen.getByText("الاسم"));
    const body = screen.getAllByRole("rowgroup")[1];
    expect(within(body).getAllByRole("row")[0]).toHaveTextContent("أ");
  });

  it("DataTable search filters rows", () => {
    const rows = [
      { id: "1", name: "أحمد", points: 1 },
      { id: "2", name: "سارة", points: 2 },
    ];
    render(
      <DataTable
        columns={[
          { key: "name", header: "الاسم", sortable: true },
          { key: "points", header: "النقاط", numeric: true },
        ]}
        data={rows}
        keyExtractor={(r) => r.id}
      />,
    );
    fireEvent.change(screen.getByLabelText("بحث…"), { target: { value: "سارة" } });
    expect(screen.getByText("سارة")).toBeInTheDocument();
    expect(screen.queryByText("أحمد")).not.toBeInTheDocument();
  });
});