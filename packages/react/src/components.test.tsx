import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "./test-utils";
import {
  Button,
  Input,
  Textarea,
  Select,
  Card,
  CardHeader,
  CardContent,
  StatCard,
  Badge,
  Tag,
  Chip,
  Notice,
  Table,
  SimpleTable,
  Modal,
  Tabs,
  Pagination,
  EGYPT_GOVERNORATES,
} from "./index";

describe("actions & inputs", () => {
  it("renders a button and handles clicks", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>حفظ</Button>);
    fireEvent.click(screen.getByRole("button", { name: "حفظ" }));
    expect(onClick).toHaveBeenCalled();
  });

  it("shows the error state on Input", () => {
    render(<Input label="الاسم" required error="هذا الحقل مطلوب" />);
    expect(screen.getByText("هذا الحقل مطلوب")).toBeInTheDocument();
  });

  it("renders Textarea and Select with options", () => {
    render(
      <>
        <Textarea label="ملاحظات" />
        <Select
          label="المحافظة"
          options={EGYPT_GOVERNORATES.slice(0, 3).map((g) => ({ value: g.value, label: g.label }))}
        />
      </>
    );
    expect(screen.getByLabelText("ملاحظات")).toBeInTheDocument();
    expect(screen.getAllByLabelText("المحافظة").length).toBeGreaterThan(0);
  });
});

describe("display", () => {
  it("renders Card, StatCard and Badge", () => {
    render(
      <>
        <Card>
          <CardHeader title="عنوان" />
          <CardContent>محتوى</CardContent>
        </Card>
        <StatCard value="320" label="مشارك" />
        <Badge variant="ok">مقبول</Badge>
      </>
    );
    expect(screen.getByText("عنوان")).toBeInTheDocument();
    expect(screen.getByText("320")).toBeInTheDocument();
    expect(screen.getByText("مقبول")).toBeInTheDocument();
  });

  it("renders chips and tags", () => {
    render(
      <>
        <Chip selected onClick={() => {}}>
          تقنية
        </Chip>
        <Tag>وسم</Tag>
      </>
    );
    expect(screen.getByText("تقنية")).toBeInTheDocument();
    expect(screen.getByText("وسم")).toBeInTheDocument();
  });

  it("renders a notice with a title", () => {
    render(<Notice variant="ok" title="تم">رسالة</Notice>);
    expect(screen.getByText("تم")).toBeInTheDocument();
  });
});

describe("data & overlays", () => {
  const rows = [
    { id: "1", name: "أحمد", points: 10 },
    { id: "2", name: "سارة", points: 20 },
  ];

  it("renders a table with rows", () => {
    render(
      <Table
        columns={[
          { key: "name", header: "الاسم" },
          { key: "points", header: "النقاط", numeric: true },
        ]}
        data={rows}
        keyExtractor={(r) => r.id}
      />
    );
    expect(screen.getByText("أحمد")).toBeInTheDocument();
    expect(screen.getByText("سارة")).toBeInTheDocument();
  });

  it("renders a simple table", () => {
    render(<SimpleTable headers={["أ", "ب"]} rows={[["1", "2"]]} />);
    expect(screen.getByText("أ")).toBeInTheDocument();
  });

  it("opens a modal and shows its content", () => {
    render(
      <Modal open onClose={() => {}} title="نافذة">
        محتوى النافذة
      </Modal>
    );
    expect(screen.getByText("نافذة")).toBeInTheDocument();
    expect(screen.getByText("محتوى النافذة")).toBeInTheDocument();
  });

  it("renders tabs and pagination", () => {
    render(
      <>
        <Tabs
          active="one"
          onChange={() => {}}
          items={[
            { id: "one", label: "واحد", content: <span>محتوى ١</span> },
            { id: "two", label: "اثنان", content: <span>محتوى ٢</span> },
          ]}
        />
        <Pagination page={1} pageCount={3} onChange={() => {}} />
      </>
    );
    expect(screen.getByText("واحد")).toBeInTheDocument();
  });
});