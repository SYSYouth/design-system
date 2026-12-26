import { describe, it, expect } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen } from "./test-utils";
import { VolunteerForm } from "./volunteer-form";
const base = {
  fullName: "أحمد علي محمد",
  bornInEgypt: "yes" as const,
  nationalId: "30101011234567",
  phone: "01012345678",
  governorate: "cairo",
  city: "القاهرة الجديدة",
  committee: "hr",
  whySys: "أرغب في التطوع لخدمة المجتمع وتطوير مهاراتي مع الفريق.",
  whyCommittee: "أحب العمل التنظيمي ولدي خبرة في إدارة الفرق الطلابية.",
};

describe("VolunteerForm step navigation", () => {
  it("advances from the ID step when images are attached", async () => {
    const user = userEvent.setup();
    render(<VolunteerForm initialValues={base} />);

    await user.click(screen.getAllByRole("button", { name: "التالي" }).at(-1)!);
    expect(await screen.findByText("البيانات الخاصة والمهمة")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/رقم ولي الأمر/), "01098765432");
    const photo = new File(["x"], "photo.png", { type: "image/png" });
    await user.upload(document.getElementById("volunteer-file-personal-photo") as HTMLInputElement, photo);
    await user.click(screen.getByRole("radio", { name: /بطاقة هوية/ }));
    const front = new File(["x"], "front.png", { type: "image/png" });
    const back = new File(["x"], "back.png", { type: "image/png" });
    await user.upload(document.getElementById("volunteer-file-id-front") as HTMLInputElement, front);
    await user.upload(document.getElementById("volunteer-file-id-back") as HTMLInputElement, back);

    await user.click(screen.getAllByRole("button", { name: "التالي" }).at(-1)!);
    expect(await screen.findByText("الجزء الدراسي / المهني")).toBeInTheDocument();
  });

  it("shows a visible error when the photo is missing on the ID step", async () => {
    const user = userEvent.setup();
    render(<VolunteerForm initialValues={base} />);

    await user.click(screen.getAllByRole("button", { name: "التالي" }).at(-1)!);
    await user.type(screen.getByLabelText(/رقم ولي الأمر/), "01098765432");
    await user.click(screen.getAllByRole("button", { name: "التالي" }).at(-1)!);

    expect(await screen.findByText(/الصورة الشخصية مطلوبة/)).toBeInTheDocument();
    // التنبيه نفسه لازم يسمّي الحقل الناقص، مش يقول «فيه حقول ناقصة» بس.
    expect(screen.getAllByText(/الصورة الشخصية/).length).toBeGreaterThan(0);
    const summary = screen.getAllByRole("alert").find((el) =>
      /الحقل الناقص|الحقول الناقصة/.test(el.textContent ?? "")
    );
    expect(summary).toBeDefined();
    expect(summary).toHaveTextContent("الصورة الشخصية");

  });
});
