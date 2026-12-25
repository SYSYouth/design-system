import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "./test-utils";
import {
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  Drawer,
  Menu,
  Button,
  Tooltip,
  Skeleton,
  Progress,
  EmptyState,
  ErrorState,
  Divider,
  Avatar,
  Search,
} from "./index";

describe("selection", () => {
  it("renders a checkbox and toggles", () => {
    const onChange = vi.fn();
    render(<Checkbox label="موافق" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("موافق"));
    expect(onChange).toHaveBeenCalled();
  });

  it("renders radio group with options", () => {
    render(
      <RadioGroup name="t" value="a" onChange={() => {}} ariaLabel="اختيار">
        <Radio value="a" label="أ" />
        <Radio value="b" label="ب" />
      </RadioGroup>
    );
    expect(screen.getByLabelText("أ")).toBeInTheDocument();
  });

  it("renders a switch and toggles", () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="تفعيل" />);
    fireEvent.click(screen.getByLabelText("تفعيل"));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe("feedback & data display", () => {
  it("renders skeleton, progress, empty and error states", () => {
    render(
      <>
        <Skeleton height={16} />
        <Progress value={50} label="تقدم" />
        <EmptyState title="لا توجد بيانات" />
        <ErrorState title="خطأ" onRetry={() => {}} />
      </>
    );
    expect(screen.getByText("لا توجد بيانات")).toBeInTheDocument();
    expect(screen.getByText("خطأ")).toBeInTheDocument();
  });

  it("renders divider, avatar and search", () => {
    const onChange = vi.fn();
    render(
      <>
        <Divider />
        <Avatar name="أحمد علي" />
        <Search value="" onChange={onChange} onClear={() => {}} />
      </>
    );
    expect(screen.getByPlaceholderText("بحث…")).toBeInTheDocument();
  });

  it("renders a tooltip target", () => {
    render(
      <Tooltip content="تلميح">
        <Button size="xs">هدف</Button>
      </Tooltip>
    );
    expect(screen.getByRole("button", { name: "هدف" })).toBeInTheDocument();
  });
});

describe("overlays", () => {
  it("opens a drawer and shows content", () => {
    render(
      <Drawer open onClose={() => {}} title="لوحة">
        محتوى اللوحة
      </Drawer>
    );
    expect(screen.getByText("لوحة")).toBeInTheDocument();
    expect(screen.getByText("محتوى اللوحة")).toBeInTheDocument();
  });

  it("renders a menu trigger", () => {
    render(
      <Menu
        trigger={<Button size="xs">القائمة</Button>}
        items={[
          { id: "a", label: "تعديل", onSelect: () => {} },
          { id: "b", label: "حذف", danger: true, onSelect: () => {} },
        ]}
      />
    );
    expect(screen.getByRole("button", { name: "القائمة" })).toBeInTheDocument();
  });
});