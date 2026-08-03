# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> LE2 Memorials Authentication & Authorization System >> Customer Portal Authentication >> should navigate to Customer Registration request placeholder page
- Location: e2e\auth.spec.ts:39:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1')
Expected substring: "Request Account Setup"
Received string:    ""

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('h1')
  - Protocol error (Runtime.callFunctionOn): Internal server error, session closed.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - alert [ref=e2]
  - generic [ref=e3]:
    - generic [ref=e4]:
      - link "LE2 LE2 MEMORIALS" [ref=e5] [cursor=pointer]:
        - /url: /
        - generic [ref=e6]:
          - generic [ref=e7]: LE2
          - generic [ref=e8]: LE2 MEMORIALS
      - paragraph [ref=e9]: Customer Account Access Request
    - generic [ref=e10]:
      - generic [ref=e11]:
        - heading "Request Account Setup" [level=1] [ref=e12]
        - paragraph [ref=e13]: Online customer registration is verified by quote or invoice reference to ensure private tracking of your memorial.
      - generic [ref=e14]:
        - generic [ref=e15]:
          - generic [ref=e16]: Full Name *
          - textbox "e.g. Sipho Nkosi" [ref=e17]
        - generic [ref=e18]:
          - generic [ref=e19]: Email Address *
          - textbox "e.g. sipho@example.co.za" [ref=e20]
        - generic [ref=e21]:
          - generic [ref=e22]: Phone Number
          - textbox "e.g. 082 123 4567" [ref=e23]
        - generic [ref=e24]:
          - generic [ref=e25]: Quote / Order Reference Number *
          - textbox "e.g. QT-2026-8812" [ref=e26]
        - button "Submit Access Request" [ref=e27] [cursor=pointer]
      - link "← Return to Client Login" [ref=e29] [cursor=pointer]:
        - /url: /portal/login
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
> 43  |       await expect(page.locator("h1")).toContainText("Request Account Setup");
      |                                        ^ Error: expect(locator).toContainText(expected) failed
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
  96  |       await page.getByRole("button", { name: "Quotes & Orders" }).click();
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