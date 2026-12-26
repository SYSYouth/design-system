import { describe, it, expect } from "vitest";
import { render, screen } from "./test-utils";
import { VolunteerForm } from "./volunteer-form";
describe("VolunteerForm", () => {
  it("renders the first step", () => {
    render(<VolunteerForm />);
    expect(screen.getAllByText("البيانات الأساسية").length).toBeGreaterThan(0);
  });

  it("hides photo and certificate in competition mode", () => {
    render(<VolunteerForm mode="competition" />);
    expect(screen.queryByText("الصورة الشخصية")).not.toBeInTheDocument();
  });
});