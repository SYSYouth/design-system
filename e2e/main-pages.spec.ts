import { test, expect } from "@playwright/test";

test.describe("Article Page", () => {
  test("should display article content correctly", async ({ page }) => {
    await page.goto("/article");
    await expect(page.locator(".sys-article-title")).toContainText("عنوان مقال تجريبي");
    await expect(page.locator(".sys-article-body")).not.toContainText("<p>");
    await expect(page.locator(".sys-collab-chip")).toHaveCount(1);
    await expect(page.locator(".sys-status-pill")).toContainText("مسودة");
    await expect(page.getByRole("button", { name: /تعديل/ })).toBeVisible();
  });

  test("should navigate to editor page", async ({ page }) => {
    await page.goto("/article");
    await page.getByRole("button", { name: /تعديل/ }).click();
    await expect(page.locator("h1")).toContainText("تعديل مقال");
    await expect(page.locator(".sys-article-title-input")).toBeVisible();
  });
});

test.describe("CoursePlayer Page", () => {
  test("should load advanced components page", async ({ page }) => {
    await page.goto("/advanced-components");
    await expect(page.locator("h1")).toContainText("مكونات متقدمة");
  });
});

test.describe("TaskBoard Page", () => {
  test("should display task columns", async ({ page }) => {
    await page.goto("/sys-components");
    await expect(page.locator(".sys-taskboard-col")).toHaveCount(3);
  });
});

test.describe("Admin Panel", () => {
  test("should display tabs correctly", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("tab", { name: "المهام" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "البونص" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "التحذيرات" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "المستخدمون" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "المنشن" })).toBeVisible();
  });

  test("should show only one table per tab", async ({ page }) => {
    await page.goto("/admin");
    // Only one table should be visible in the tasks tab
    await expect(page.locator("table")).toHaveCount(1);
  });
});

test.describe("Performance", () => {
  test("should load pages within acceptable time", async ({ page }) => {
    const startTime = Date.now();
    await page.goto("/article");
    await page.waitForLoadState("networkidle");
    const loadTime = Date.now() - startTime;
    expect(loadTime).toBeLessThan(5000);
  });

  test("should not have console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/article");
    expect(errors).toHaveLength(0);
  });
});