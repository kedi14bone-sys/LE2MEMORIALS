# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production-qa.spec.ts >> LE2 Memorials Full Site Production QA Audit >> should verify Security: Customer Portal pages block unauthorized users
- Location: e2e\production-qa.spec.ts:103:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:3000/portal/quotes", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - link "LE2 LE2 MEMORIALS" [ref=f1e4] [cursor=pointer]:
      - /url: /home
      - generic [ref=f1e5]:
        - generic [ref=f1e6]: LE2
        - generic [ref=f1e7]: LE2 MEMORIALS
    - paragraph [ref=f1e8]: Client Portal • Track Orders, Production & Memorial Designs
  - generic [ref=f1e9]:
    - generic [ref=f1e10]:
      - heading "Customer Sign In" [level=1] [ref=f1e11]
      - paragraph [ref=f1e12]: Access your memorial portal to view quote updates, installation schedules & warranties.
    - generic [ref=f1e13]:
      - generic [ref=f1e14]:
        - generic [ref=f1e15]: Email Address
        - textbox "Email Address" [ref=f1e16]:
          - /placeholder: e.g. name@example.co.za
      - generic [ref=f1e17]:
        - generic [ref=f1e18]:
          - generic [ref=f1e19]: Password
          - link "Forgot password?" [ref=f1e20] [cursor=pointer]:
            - /url: /contact
        - textbox "Password" [ref=f1e21]:
          - /placeholder: Enter your password
      - generic [ref=f1e22]:
        - checkbox "Remember this device for 30 days" [ref=f1e23] [cursor=pointer]
        - generic [ref=f1e24] [cursor=pointer]: Remember this device for 30 days
      - button "Sign In to Customer Portal" [ref=f1e25] [cursor=pointer]
    - generic [ref=f1e26]: New Customer
    - generic [ref=f1e30]:
      - paragraph [ref=f1e31]: Don't have an online customer account yet?
      - link "Request Customer Account Access" [ref=f1e32] [cursor=pointer]:
        - /url: /portal/register
  - generic [ref=f1e33]:
    - paragraph [ref=f1e34]: © 2026 LE2 Memorials (Pty) Ltd • Secure 256-Bit SSL Encrypted
    - paragraph [ref=f1e35]:
      - text: Need assistance? Call us at
      - link "062 733 6016" [ref=f1e36] [cursor=pointer]:
        - /url: tel:0627336016
```

# Test source

```ts
  14  | test.describe("LE2 Memorials Full Site Production QA Audit", () => {
  15  | 
  16  |   test("should load every public page without console errors or broken resources", async ({ page }) => {
  17  |     const consoleErrors: string[] = [];
  18  |     page.on("console", (msg) => {
  19  |       if (msg.type() === "error" && !msg.text().includes("Download the React DevTools")) {
  20  |         consoleErrors.push(msg.text());
  21  |       }
  22  |     });
  23  | 
  24  |     for (const route of PUBLIC_ROUTES) {
  25  |       const response = await page.goto(route.path);
  26  |       expect(response?.status()).toBe(200);
  27  | 
  28  |       // SEO & HTML Structure check
  29  |       const h1 = page.locator("h1");
  30  |       await expect(h1.first()).toBeVisible();
  31  | 
  32  |       // Check all images on page load correctly
  33  |       const images = page.locator("img");
  34  |       const count = await images.count();
  35  |       for (let i = 0; i < Math.min(count, 10); i++) {
  36  |         const img = images.nth(i);
  37  |         const naturalWidth = await img.evaluate((node: HTMLImageElement) => node.naturalWidth);
  38  |         expect(naturalWidth).toBeGreaterThan(0);
  39  |       }
  40  |     }
  41  | 
  42  |     expect(consoleErrors).toHaveLength(0);
  43  |   });
  44  | 
  45  |   test("should verify header & footer navigation links operate properly", async ({ page }) => {
  46  |     await page.goto("/home");
  47  | 
  48  |     // Click Catalogue in header
  49  |     await page.getByRole("link", { name: "Catalogue" }).first().click();
  50  |     await expect(page).toHaveURL(/\/catalogue/);
  51  | 
  52  |     // Click Contact in header
  53  |     await page.getByRole("link", { name: "Contact" }).first().click();
  54  |     await expect(page).toHaveURL(/\/contact/);
  55  | 
  56  |     // Click Instant Quote CTA
  57  |     await page.goto("/home");
  58  |     const quoteBtn = page.getByRole("link", { name: /Quote/i }).first();
  59  |     if (await quoteBtn.isVisible()) {
  60  |       await quoteBtn.click();
  61  |       await expect(page).toHaveURL(/\/quote/);
  62  |     }
  63  |   });
  64  | 
  65  |   test("should verify Contact form submission works", async ({ page }) => {
  66  |     await page.goto("/contact");
  67  | 
  68  |     await page.locator('input[name="name"]').fill("Playwright Automated Tester");
  69  |     await page.locator('input[name="email"]').fill("qa@le2memorials.co.za");
  70  |     await page.locator('input[name="phone"]').fill("0820000000");
  71  |     await page.locator('textarea[name="message"]').fill("Automated production test message verification.");
  72  | 
  73  |     const submitBtn = page.locator('button[type="submit"]');
  74  |     if (await submitBtn.isVisible()) {
  75  |       await submitBtn.click();
  76  |       await expect(page.getByText(/Thank You|Message Sent|Submitted/i)).toBeVisible();
  77  |     }
  78  |   });
  79  | 
  80  |   test("should verify Mobile Responsiveness", async ({ page, isMobile }) => {
  81  |     await page.setViewportSize({ width: 375, height: 812 });
  82  |     await page.goto("/home");
  83  | 
  84  |     // Header logo should remain visible on mobile
  85  |     await expect(page.locator("header")).toBeVisible();
  86  | 
  87  |     // Catalogue should render products in single or 2-column mobile grid
  88  |     await page.goto("/catalogue");
  89  |     await expect(page.locator("h1")).toBeVisible();
  90  |   });
  91  | 
  92  |   test("should verify Security: Admin pages block unauthorized users", async ({ page }) => {
  93  |     const protectedAdminRoutes = [
  94  |       "/admin/dashboard",
  95  |     ];
  96  | 
  97  |     for (const route of protectedAdminRoutes) {
  98  |       await page.goto(route);
  99  |       await expect(page).toHaveURL(/\/admin\/login/);
  100 |     }
  101 |   });
  102 | 
  103 |   test("should verify Security: Customer Portal pages block unauthorized users", async ({ page }) => {
  104 |     const protectedPortalRoutes = [
  105 |       "/portal/dashboard",
  106 |       "/portal/quotes",
  107 |       "/portal/payments",
  108 |       "/portal/designer",
  109 |       "/portal/documents",
  110 |       "/portal/messages",
  111 |     ];
  112 | 
  113 |     for (const route of protectedPortalRoutes) {
> 114 |       await page.goto(route);
      |                  ^ Error: page.goto: Test timeout of 30000ms exceeded.
  115 |       await expect(page).toHaveURL(/\/portal\/login/);
  116 |     }
  117 |   });
  118 | 
  119 | });
  120 | 
```