# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> LE2 Memorials Authentication & Authorization System >> Admin Portal Authentication & Access Control >> should authenticate successfully with official admin credentials and access dashboard
- Location: e2e\auth.spec.ts:85:9

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Quotes & Orders' }) resolved to 2 elements:
    1) <button>…</button> aka getByText('📋 Quotes & Orders')
    2) <button>…</button> aka getByText('📋Quotes & Orders')

Call log:
  - waiting for getByRole('button', { name: 'Quotes & Orders' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - alert [ref=e2]
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - text: LE2 Memorials
        - heading "Admin Operations Centre" [level=1] [ref=e7]
        - paragraph [ref=e8]: Manage quotations, production progress, lay-by payments, and cemetery documents.
      - generic [ref=e9]:
        - button "⬇ Export Data" [ref=e10] [cursor=pointer]
        - button "🔐 Logout" [ref=e11] [cursor=pointer]
    - generic [ref=e12]:
      - button "📊 Overview" [ref=e13] [cursor=pointer]:
        - generic [ref=e14]: 📊
        - text: Overview
      - button "📋 Quotes & Orders" [ref=e15] [cursor=pointer]:
        - generic [ref=e16]: 📋
        - text: Quotes & Orders
      - button "🔨 Production" [ref=e17] [cursor=pointer]:
        - generic [ref=e18]: 🔨
        - text: Production
      - button "💳 Payments & Lay-by" [ref=e19] [cursor=pointer]:
        - generic [ref=e20]: 💳
        - text: Payments & Lay-by
      - button "📄 Documents" [ref=e21] [cursor=pointer]:
        - generic [ref=e22]: 📄
        - text: Documents
      - button "🪨 Catalogue" [ref=e23] [cursor=pointer]:
        - generic [ref=e24]: 🪨
        - text: Catalogue
      - button "📈 Reports" [ref=e25] [cursor=pointer]:
        - generic [ref=e26]: 📈
        - text: Reports
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - generic [ref=e30]: Month-to-Date Revenue
          - generic [ref=e31]: 💰
        - generic [ref=e32]: R 0
        - text: 0 total orders
      - generic [ref=e33]:
        - generic [ref=e34]:
          - generic [ref=e35]: Active Quotes
          - generic [ref=e36]: 📋
        - generic [ref=e37]: "0"
        - text: 0 pending review
      - generic [ref=e38]:
        - generic [ref=e39]:
          - generic [ref=e40]: In Production
          - generic [ref=e41]: 🔨
        - generic [ref=e42]: "0"
        - text: Active workshop jobs
      - generic [ref=e43]:
        - generic [ref=e44]:
          - generic [ref=e45]: Scheduled Installs
          - generic [ref=e46]: 📅
        - generic [ref=e47]: "0"
        - text: Upcoming installations
    - generic [ref=e48]:
      - button "📋 Quotes & Orders" [ref=e49] [cursor=pointer]:
        - generic [ref=e50]: 📋
        - text: Quotes & Orders
      - button "🔨 Production" [ref=e51] [cursor=pointer]:
        - generic [ref=e52]: 🔨
        - text: Production
      - button "💳 Payments & Lay-by" [ref=e53] [cursor=pointer]:
        - generic [ref=e54]: 💳
        - text: Payments & Lay-by
      - button "📄 Documents" [ref=e55] [cursor=pointer]:
        - generic [ref=e56]: 📄
        - text: Documents
      - button "🪨 Catalogue" [ref=e57] [cursor=pointer]:
        - generic [ref=e58]: 🪨
        - text: Catalogue
      - button "📈 Reports" [ref=e59] [cursor=pointer]:
        - generic [ref=e60]: 📈
        - text: Reports
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | test.describe("LE2 Memorials Authentication & Authorization System", () => {
  4   |   
  5   |   test.describe("Customer Portal Authentication", () => {
  6   | 
  7   |     test("should prevent unauthenticated access to protected portal page and redirect to login", async ({ page }) => {
  8   |       await page.goto("/portal/dashboard");
  9   |       await expect(page).toHaveURL(/\/portal\/login/);
  10  |     });
  11  | 
  12  |     test("should render complete Customer Login page UI", async ({ page }) => {
  13  |       await page.goto("/portal/login");
  14  |       await expect(page.locator("h1")).toContainText("Customer Sign In");
  15  |       await expect(page.locator("#customer-email")).toBeVisible();
  16  |       await expect(page.locator("#customer-password")).toBeVisible();
  17  |       await expect(page.locator("#customer-login-btn")).toBeVisible();
  18  |       await expect(page.locator("#register-link")).toBeVisible();
  19  |     });
  20  | 
  21  |     test("should validate required fields on customer login form", async ({ page }) => {
  22  |       await page.goto("/portal/login");
  23  |       await page.locator("#customer-login-btn").click();
  24  |       await expect(page.getByText("Please enter your email address.")).toBeVisible();
  25  |       await expect(page.getByText("Please enter your password.")).toBeVisible();
  26  |     });
  27  | 
  28  |     test("should display 'Invalid email or password' error for unsuccessful login attempt", async ({ page }) => {
  29  |       await page.goto("/portal/login");
  30  |       await page.locator("#customer-email").fill("unregistered@customer.co.za");
  31  |       await page.locator("#customer-password").fill("WrongPassword123");
  32  |       await page.locator("#customer-login-btn").click();
  33  | 
  34  |       const errorBanner = page.locator("#auth-error-banner");
  35  |       await expect(errorBanner).toBeVisible();
  36  |       await expect(errorBanner).toContainText("Invalid email or password");
  37  |     });
  38  | 
  39  |     test("should navigate to Customer Registration request placeholder page", async ({ page }) => {
  40  |       await page.goto("/portal/login");
  41  |       await page.locator("#register-link").click();
  42  |       await expect(page).toHaveURL("/portal/register");
  43  |       await expect(page.locator("h1")).toContainText("Request Account Setup");
  44  |     });
  45  | 
  46  |     test("should submit customer pre-registration request successfully", async ({ page }) => {
  47  |       await page.goto("/portal/register");
  48  |       await page.locator('input[placeholder*="Sipho"]').fill("Nthabiseng Mokoena");
  49  |       await page.locator('input[type="email"]').fill("nthabiseng@example.co.za");
  50  |       await page.locator('input[placeholder*="QT-2026"]').fill("QT-2026-9941");
  51  |       await page.locator('button[type="submit"]').click();
  52  | 
  53  |       await expect(page.getByText("Request Received")).toBeVisible();
  54  |       await expect(page.getByText("Nthabiseng Mokoena")).toBeVisible();
  55  |     });
  56  |   });
  57  | 
  58  |   test.describe("Admin Portal Authentication & Access Control", () => {
  59  | 
  60  |     test("should prevent unauthenticated access to admin dashboard and redirect to login", async ({ page }) => {
  61  |       await page.goto("/admin/dashboard");
  62  |       await expect(page).toHaveURL(/\/admin\/login/);
  63  |     });
  64  | 
  65  |     test("should render Admin Login interface", async ({ page }) => {
  66  |       await page.goto("/admin/login");
  67  |       await expect(page.locator("h1")).toContainText("Administrator Login");
  68  |       await expect(page.locator("#admin-email")).toBeVisible();
  69  |       await expect(page.locator("#admin-password")).toBeVisible();
  70  |       await expect(page.locator("#admin-login-btn")).toBeVisible();
  71  |       await expect(page.locator("#autofill-admin-btn")).toBeVisible();
  72  |     });
  73  | 
  74  |     test("should display error message on invalid admin credentials", async ({ page }) => {
  75  |       await page.goto("/admin/login");
  76  |       await page.locator("#admin-email").fill("admin@le2memorials.co.za");
  77  |       await page.locator("#admin-password").fill("WrongAdminPassword!");
  78  |       await page.locator("#admin-login-btn").click();
  79  | 
  80  |       const errorBanner = page.locator("#admin-auth-error-banner");
  81  |       await expect(errorBanner).toBeVisible();
  82  |       await expect(errorBanner).toContainText("Invalid email or password");
  83  |     });
  84  | 
  85  |     test("should authenticate successfully with official admin credentials and access dashboard", async ({ page }) => {
  86  |       await page.goto("/admin/login");
  87  |       await page.locator("#autofill-admin-btn").click();
  88  |       await expect(page.locator("#admin-email")).toHaveValue("admin@le2memorials.co.za");
  89  |       await expect(page.locator("#admin-password")).toHaveValue("Admin@123");
  90  | 
  91  |       await page.locator("#admin-login-btn").click();
  92  |       await page.waitForURL("/admin/dashboard");
  93  |       await expect(page.locator("h1")).toContainText("Admin Operations Centre");
  94  | 
  95  |       // Test tab switching
> 96  |       await page.getByRole("button", { name: "Quotes & Orders" }).click();
      |                                                                   ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Quotes & Orders' }) resolved to 2 elements:
  97  |       await page.getByRole("button", { name: "Production" }).click();
  98  |       await page.getByRole("button", { name: "Payments & Lay-by" }).click();
  99  | 
  100 |       // Logout
  101 |       await page.getByRole("button", { name: "🔐 Logout" }).click();
  102 |       await expect(page).toHaveURL(/\/admin\/login/);
  103 |     });
  104 |   });
  105 | 
  106 | });
  107 | 
```