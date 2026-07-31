import { test, expect } from "@playwright/test";

test.describe("LE2 Memorials Authentication & Authorization System", () => {
  
  test.describe("Customer Portal Authentication", () => {

    test("should prevent unauthenticated access to protected portal page and redirect to login", async ({ page }) => {
      await page.goto("/portal/dashboard");
      await expect(page).toHaveURL(/\/portal\/login/);
    });

    test("should render complete Customer Login page UI", async ({ page }) => {
      await page.goto("/portal/login");
      await expect(page.locator("h1")).toContainText("Customer Sign In");
      await expect(page.locator("#customer-email")).toBeVisible();
      await expect(page.locator("#customer-password")).toBeVisible();
      await expect(page.locator("#customer-login-btn")).toBeVisible();
      await expect(page.locator("#register-link")).toBeVisible();
    });

    test("should validate required fields on customer login form", async ({ page }) => {
      await page.goto("/portal/login");
      await page.locator("#customer-login-btn").click();
      await expect(page.getByText("Please enter your email address.")).toBeVisible();
      await expect(page.getByText("Please enter your password.")).toBeVisible();
    });

    test("should display 'Invalid email or password' error for unsuccessful login attempt", async ({ page }) => {
      await page.goto("/portal/login");
      await page.locator("#customer-email").fill("unregistered@customer.co.za");
      await page.locator("#customer-password").fill("WrongPassword123");
      await page.locator("#customer-login-btn").click();

      const errorBanner = page.locator("#auth-error-banner");
      await expect(errorBanner).toBeVisible();
      await expect(errorBanner).toContainText("Invalid email or password");
    });

    test("should navigate to Customer Registration request placeholder page", async ({ page }) => {
      await page.goto("/portal/login");
      await page.locator("#register-link").click();
      await expect(page).toHaveURL("/portal/register");
      await expect(page.locator("h1")).toContainText("Request Account Setup");
    });

    test("should submit customer pre-registration request successfully", async ({ page }) => {
      await page.goto("/portal/register");
      await page.locator('input[placeholder*="Sipho"]').fill("Nthabiseng Mokoena");
      await page.locator('input[type="email"]').fill("nthabiseng@example.co.za");
      await page.locator('input[placeholder*="QT-2026"]').fill("QT-2026-9941");
      await page.locator('button[type="submit"]').click();

      await expect(page.getByText("Request Received")).toBeVisible();
      await expect(page.getByText("Nthabiseng Mokoena")).toBeVisible();
    });
  });

  test.describe("Admin Portal Authentication & Access Control", () => {

    test("should prevent unauthenticated access to admin dashboard and redirect to login", async ({ page }) => {
      await page.goto("/admin/dashboard");
      await expect(page).toHaveURL(/\/admin\/login/);
    });

    test("should render Admin Login interface", async ({ page }) => {
      await page.goto("/admin/login");
      await expect(page.locator("h1")).toContainText("Administrator Login");
      await expect(page.locator("#admin-email")).toBeVisible();
      await expect(page.locator("#admin-password")).toBeVisible();
      await expect(page.locator("#admin-login-btn")).toBeVisible();
      await expect(page.locator("#autofill-admin-btn")).toBeVisible();
    });

    test("should display error message on invalid admin credentials", async ({ page }) => {
      await page.goto("/admin/login");
      await page.locator("#admin-email").fill("admin@le2memorials.co.za");
      await page.locator("#admin-password").fill("WrongAdminPassword!");
      await page.locator("#admin-login-btn").click();

      const errorBanner = page.locator("#admin-auth-error-banner");
      await expect(errorBanner).toBeVisible();
      await expect(errorBanner).toContainText("Invalid email or password");
    });

    test("should authenticate successfully with official admin credentials and access dashboard", async ({ page }) => {
      await page.goto("/admin/login");
      await page.locator("#autofill-admin-btn").click();
      await expect(page.locator("#admin-email")).toHaveValue("admin@le2memorials.co.za");
      await expect(page.locator("#admin-password")).toHaveValue("Admin@123");

      await page.locator("#admin-login-btn").click();
      await page.waitForURL("/admin/dashboard");
      await expect(page.locator("h1")).toContainText("Admin Operations Centre");

      // Test tab switching
      await page.getByRole("button", { name: "Quotes & Orders" }).click();
      await page.getByRole("button", { name: "Production" }).click();
      await page.getByRole("button", { name: "Payments & Lay-by" }).click();

      // Logout
      await page.getByRole("button", { name: "🔐 Logout" }).click();
      await expect(page).toHaveURL(/\/admin\/login/);
    });
  });

});
