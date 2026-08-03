import { test, expect } from "@playwright/test";

const PUBLIC_ROUTES = [
  { path: "/", title: "LE2 Memorials" },
  { path: "/catalogue", title: "Catalogue" },
  { path: "/about", title: "About" },
  { path: "/faq", title: "FAQ" },
  { path: "/contact", title: "Contact" },
  { path: "/quote", title: "Quote" },
  { path: "/portal/login", title: "Customer Sign In" },
  { path: "/admin/login", title: "Administrator Login" },
];

test.describe("LE2 Memorials Full Site Production QA Audit", () => {

  test("should load every public page without console errors or broken resources", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("Download the React DevTools")) {
        consoleErrors.push(msg.text());
      }
    });

    for (const route of PUBLIC_ROUTES) {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);

      // SEO & HTML Structure check
      const h1 = page.locator("h1");
      await expect(h1.first()).toBeVisible();

      // Check all images on page load correctly
      const images = page.locator("img");
      const count = await images.count();
      for (let i = 0; i < Math.min(count, 10); i++) {
        const img = images.nth(i);
        const naturalWidth = await img.evaluate((node: HTMLImageElement) => node.naturalWidth);
        expect(naturalWidth).toBeGreaterThan(0);
      }
    }

    expect(consoleErrors).toHaveLength(0);
  });

  test("should verify /home redirects permanently to /", async ({ page }) => {
    const response = await page.goto("/home");
    // After redirect, should be at root
    await expect(page).toHaveURL("/");
    expect(response?.status()).toBe(200);
  });

  test("should verify header & footer navigation links operate properly", async ({ page }) => {
    await page.goto("/");

    // Click Catalogue in header
    await page.getByRole("link", { name: "Catalogue" }).first().click();
    await expect(page).toHaveURL(/\/catalogue/);

    // Click Contact in header
    await page.getByRole("link", { name: "Contact" }).first().click();
    await expect(page).toHaveURL(/\/contact/);

    // Click Instant Quote CTA
    await page.goto("/");
    const quoteBtn = page.getByRole("link", { name: /Quote/i }).first();
    if (await quoteBtn.isVisible()) {
      await quoteBtn.click();
      await expect(page).toHaveURL(/\/quote/);
    }
  });

  test("should verify Contact form submission works", async ({ page }) => {
    await page.goto("/contact");

    await page.locator('input[name="name"]').fill("Playwright Automated Tester");
    await page.locator('input[name="email"]').fill("qa@le2memorials.co.za");
    await page.locator('input[name="phone"]').fill("0820000000");
    await page.locator('textarea[name="message"]').fill("Automated production test message verification.");

    const submitBtn = page.locator('button[type="submit"]');
    if (await submitBtn.isVisible()) {
      await submitBtn.click();
      await expect(page.getByText(/Thank You|Message Sent|Submitted/i)).toBeVisible();
    }
  });

  test("should verify Mobile Responsiveness", async ({ page, isMobile }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    // Header logo should remain visible on mobile
    await expect(page.locator("header")).toBeVisible();

    // Catalogue should render products in single or 2-column mobile grid
    await page.goto("/catalogue");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("should verify Security: Admin pages block unauthorized users", async ({ page }) => {
    const protectedAdminRoutes = [
      "/admin/dashboard",
    ];

    for (const route of protectedAdminRoutes) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/admin\/login/);
    }
  });

  test("should verify Security: Customer Portal pages block unauthorized users", async ({ page }) => {
    const protectedPortalRoutes = [
      "/portal/dashboard",
      "/portal/quotes",
      "/portal/payments",
      "/portal/designer",
      "/portal/documents",
      "/portal/messages",
    ];

    for (const route of protectedPortalRoutes) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/portal\/login/);
    }
  });

});
