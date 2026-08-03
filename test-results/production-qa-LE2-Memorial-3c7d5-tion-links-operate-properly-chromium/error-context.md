# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production-qa.spec.ts >> LE2 Memorials Full Site Production QA Audit >> should verify header & footer navigation links operate properly
- Location: e2e\production-qa.spec.ts:52:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/quote/
Received string:  "http://localhost:3000/"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    3 × locator resolved to <html lang="en">…</html>
      - unexpected value "http://localhost:3000/"

```

```yaml
- link "Skip to main content":
  - /url: "#main-content"
- banner:
  - link "LE2 Memorials Logo":
    - /url: /
    - img "LE2 Memorials Logo"
  - navigation:
    - link "Home":
      - /url: /
    - link "About":
      - /url: /about
    - link "Catalogue":
      - /url: /catalogue
    - link "Portal":
      - /url: /portal/dashboard
    - link "Contact":
      - /url: /contact
    - link "Facebook":
      - /url: https://www.facebook.com/profile.php?id=100065134593243
      - img
    - link "TikTok":
      - /url: https://www.tiktok.com/@le2memorials
      - img
    - link "Request Quote":
      - /url: /quote
- main:
  - img "Honoring Legacies with Dignity & Precision"
  - text: Premium Stonemasonry
  - heading "Honoring Legacies with Dignity & Precision" [level=1]
  - paragraph: South Africa's Premium Manufacturer of Handcrafted Granite Monuments
  - link "Request Quotation":
    - /url: /quote
  - text: Dignified & Affordable
  - heading "Budget Monument Range" [level=2]
  - paragraph: Our Budget Range offers beautiful, robust grey and dark polished granite headstones, fully installed with premium lettering at prices designed to meet every family's budget.
  - img "Horizon Flat Single"
  - text: Budget Range LE2-B001
  - heading "Horizon Flat Single" [level=3]
  - paragraph: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
  - text: Price fully installed R 6 000
  - link "View Details":
    - /url: /catalogue/budget-horizon-flat-single
  - img "Prairie Rest Headstone"
  - text: Budget Range LE2-B002
  - heading "Prairie Rest Headstone" [level=3]
  - paragraph: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
  - text: Price fully installed R 6 000
  - link "View Details":
    - /url: /catalogue/budget-prairie-rest-headstone
  - img "Valley Tribute Flat"
  - text: Budget Range LE2-B003
  - heading "Valley Tribute Flat" [level=3]
  - paragraph: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
  - text: Price fully installed R 6 000
  - link "View Details":
    - /url: /catalogue/budget-valley-tribute-flat
  - link "View Entire Budget Catalogue":
    - /url: /catalogue?range=budget
  - text: Artistic & Prestigious
  - heading "Premium Monument Range" [level=2]
  - paragraph: Crafted from world-renowned deep Zimbabwe Black and Capricorn Gold granite, our Executive Range tombstones feature architectural columns, grand bases, and custom stonemason detail.
  - img "Granite Sovereign Single"
  - text: Premium Range LE2-P001
  - heading "Granite Sovereign Single" [level=3]
  - paragraph: A striking luxury monument from LE2 Memorials' Premium range, priced at R19 000. Hand-crafted in Zimbabwe Black and African Red granite with expert gold-leaf engraving and a lasting structural guarantee.
  - text: Price fully installed R 19 000
  - link "View Details":
    - /url: /catalogue/premium-granite-sovereign-single
  - img "Ivory Gates Premier"
  - text: Premium Range LE2-P002
  - heading "Ivory Gates Premier" [level=3]
  - paragraph: A striking luxury monument from LE2 Memorials' Premium range, priced at R19 000. Hand-crafted in Capricorn Gold and Zimbabwe Black granite with expert gold-leaf engraving and a lasting structural guarantee.
  - text: Price fully installed R 19 000
  - link "View Details":
    - /url: /catalogue/premium-ivory-gates-premier
  - img "Crystal Arch Entry"
  - text: Premium Range LE2-P003
  - heading "Crystal Arch Entry" [level=3]
  - paragraph: A striking luxury monument from LE2 Memorials' Premium range, priced at R19 000. Hand-crafted in African Red and Zimbabwe Black granite with expert gold-leaf engraving and a lasting structural guarantee.
  - text: Price fully installed R 19 000
  - link "View Details":
    - /url: /catalogue/premium-crystal-arch-entry
  - link "Explore Executive Range":
    - /url: /catalogue?range=premium
  - text: Trust & Excellence
  - heading "Why Choose LE2 Memorials" [level=2]
  - paragraph: We are a dedicated local stonemasonry firm combining luxury design standards with flexible client terms.
  - img
  - heading "100% Genuine Granite" [level=3]
  - paragraph: We work strictly with premium grade Rustenburg Grey and Zimbabwe Black granite. No concrete mixes, artificial fills, or aggregate blends.
  - img
  - heading "Professional Installation" [level=3]
  - paragraph: Our trained municipal installation teams carry out standard cemetery leveling, concrete setting, and structural anchoring securely.
  - img
  - heading "Interest-Free Lay-by" [level=3]
  - paragraph: Purchase and lock in the material price today, then pay off the balance over 3 to 9 months with zero interest fees or hidden costs.
  - img
  - heading "Structural Warranties" [level=3]
  - paragraph: Every headstone structure carries a formal guarantee covering granite cracks, lettering degradation, and foundation alignment stability.
  - img
  - heading "Secure Payment Partners" [level=3]
  - paragraph: We support major local South African merchant partners including PayFast, Ozow instant bank EFT, Yoco, and safe manual banking.
  - img
  - heading "Compassionate Support" [level=3]
  - paragraph: Our bilingual consultants speak English, isiZulu, Afrikaans, Sesotho, Setswana, and isiXhosa to guide you through grave permits and layout designs.
  - text: Client Testimonials
  - heading "Words of Appreciation" [level=2]
  - text: “
  - paragraph: LE2 Memorials handled my late father's tombstone with absolute care and respect. The Zimbabwe Black granite has a brilliant shine and the engraving was perfectly detailed in gold leaf. Thank you so much for the exceptional installation.
  - heading "Nomvula Khumalo" [level=4]
  - text: Soweto, Johannesburg
  - img
  - img
  - img
  - img
  - img
  - button "Testimonial 1"
  - button "Testimonial 2"
  - button "Testimonial 3"
  - text: Information Centre
  - heading "Frequently Asked Questions" [level=2]
  - paragraph: Search or browse by category — get instant answers about lay-by plans, granite materials, cemetery permits, and installations.
  - text: 🔍
  - textbox "Search questions (e.g. lay-by, granite, cemetery permits, warranty)..."
  - button "All"
  - button "Ordering & Lay-by"
  - button "Materials & Granite"
  - button "Installation & Permits"
  - button "Warranty & Aftercare"
  - button "Delivery & Regions"
  - button "Ordering & Lay-by What is included in the tombstone price? ▼"
  - text: Our listed prices include the complete granite tombstone structure, standard headstone lettering (engraving up to 100 characters), concrete foundation leveling, professional installation at the cemetery, and an official 10 to 30 year quarry granite warranty.
  - button "Ordering & Lay-by How does the 0% interest lay-by plan work? ▼"
  - button "Ordering & Lay-by Can I manage lay-by payments online? ▼"
  - button "Materials & Granite What materials do you use for your tombstones? ▼"
  - button "Materials & Granite Can I add a custom ceramic photo plaque or laser portrait? ▼"
  - button "Installation & Permits Do you assist with cemetery permits and municipal letters? ▼"
  - button "View All FAQs (9) ↓"
  - heading "Have a question not listed here?" [level=4]
  - paragraph: Our team is available 7 days a week to assist your family.
  - link "Contact Support →":
    - /url: /contact
  - link "WhatsApp Direct":
    - /url: https://wa.me/27627336016
  - text: Get In Touch
  - heading "Request a Call Back" [level=2]
  - paragraph: Fill out our short form below and a stonemason consultant will contact you within 24 hours to discuss options and quotation estimates.
  - text: Your Full Name
  - textbox "Your Full Name":
    - /placeholder: e.g. Thabo Molefe
  - text: Phone Number
  - textbox "Phone Number":
    - /placeholder: e.g. 062 733 6016
  - text: Email Address (Optional)
  - textbox "Email Address (Optional)":
    - /placeholder: e.g. name@example.com
  - text: Tombstone Range Interest
  - combobox "Tombstone Range Interest":
    - option "Budget Monument Range (From R6,500)" [selected]
    - option "Premium Monument Range (From R24,500)"
    - option "Fully Bespoke Custom Design"
  - text: Additional Notes or Cemetery Location
  - textbox "Additional Notes or Cemetery Location":
    - /placeholder: Include any details such as preferred granite colour, or target budget...
  - button "Submit Enquiry"
  - heading "Start a Conversation on WhatsApp" [level=3]
  - paragraph: Need immediate help or want to send us layout drawings? Click the button below to connect with our WhatsApp support line instantly. You can speak to us in English, isiZulu, Afrikaans, Sesotho, Setswana, or isiXhosa.
  - link "Chat with a Stonemason":
    - /url: https://wa.me/27627336016
    - img
    - text: Chat with a Stonemason
  - text: "Office Hours: Monday – Friday: 08:00 – 17:00 | Saturday: 08:00 – 13:00"
- button "Open AI Assistant":
  - img
- link "Enquire via WhatsApp":
  - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - img
- contentinfo:
  - img "LE2 Memorials Logo"
  - paragraph: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
  - link "WhatsApp Business":
    - /url: https://wa.me/27627336016
    - img
  - heading "Quick Links" [level=4]
  - list:
    - listitem:
      - link "Browse Catalogue":
        - /url: /catalogue
    - listitem:
      - link "Budget Monument Range":
        - /url: /catalogue?range=budget
    - listitem:
      - link "Premium Monument Range":
        - /url: /catalogue?range=premium
    - listitem:
      - link "Online Quote Builder":
        - /url: /quote
    - listitem:
      - link "Customer Portal & Order Tracking":
        - /url: /portal/dashboard
  - heading "Areas We Serve" [level=4]
  - list:
    - listitem:
      - img
      - text: Gauteng (Johannesburg, Pretoria, East Rand)
    - listitem:
      - img
      - text: KwaZulu-Natal (Durban, Pietermaritzburg)
    - listitem:
      - img
      - text: Limpopo (Polokwane, Tzaneen)
    - listitem:
      - img
      - text: Mpumalanga (Nelspruit, Witbank)
    - listitem:
      - img
      - text: North West (Rustenburg, Klerksdorp)
    - listitem:
      - img
      - text: Free State (Bloemfontein, Welkom)
  - heading "Contact Us" [level=4]
  - list:
    - listitem:
      - img
      - text: 12621 Mampho Street, Midrand, South Africa
    - listitem:
      - img
      - link "info@le2memorials.co.za":
        - /url: mailto:info@le2memorials.co.za
    - listitem:
      - img
      - link "062 733 6016":
        - /url: tel:0627336016
  - text: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved. Website designed and developed by
  - link "Awaitsi":
    - /url: https://www.awaitsi.co.za
  - text: "Contact:"
  - link "065 544 3979":
    - /url: tel:0655443979
  - text: "Secured by: PayFast Ozow Yoco EFT Secure"
  - link "Terms & Conditions":
    - /url: /terms
  - link "Privacy Policy":
    - /url: /privacy
- alert
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | const PUBLIC_ROUTES = [
  4   |   { path: "/", title: "LE2 Memorials" },
  5   |   { path: "/catalogue", title: "Catalogue" },
  6   |   { path: "/about", title: "About" },
  7   |   { path: "/faq", title: "FAQ" },
  8   |   { path: "/contact", title: "Contact" },
  9   |   { path: "/quote", title: "Quote" },
  10  |   { path: "/portal/login", title: "Customer Sign In" },
  11  |   { path: "/admin/login", title: "Administrator Login" },
  12  | ];
  13  | 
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
  45  |   test("should verify /home redirects permanently to /", async ({ page }) => {
  46  |     const response = await page.goto("/home");
  47  |     // After redirect, should be at root
  48  |     await expect(page).toHaveURL("/");
  49  |     expect(response?.status()).toBe(200);
  50  |   });
  51  | 
  52  |   test("should verify header & footer navigation links operate properly", async ({ page }) => {
  53  |     await page.goto("/");
  54  | 
  55  |     // Click Catalogue in header
  56  |     await page.getByRole("link", { name: "Catalogue" }).first().click();
  57  |     await expect(page).toHaveURL(/\/catalogue/);
  58  | 
  59  |     // Click Contact in header
  60  |     await page.getByRole("link", { name: "Contact" }).first().click();
  61  |     await expect(page).toHaveURL(/\/contact/);
  62  | 
  63  |     // Click Instant Quote CTA
  64  |     await page.goto("/");
  65  |     const quoteBtn = page.getByRole("link", { name: /Quote/i }).first();
  66  |     if (await quoteBtn.isVisible()) {
  67  |       await quoteBtn.click();
> 68  |       await expect(page).toHaveURL(/\/quote/);
      |                          ^ Error: expect(page).toHaveURL(expected) failed
  69  |     }
  70  |   });
  71  | 
  72  |   test("should verify Contact form submission works", async ({ page }) => {
  73  |     await page.goto("/contact");
  74  | 
  75  |     await page.locator('input[name="name"]').fill("Playwright Automated Tester");
  76  |     await page.locator('input[name="email"]').fill("qa@le2memorials.co.za");
  77  |     await page.locator('input[name="phone"]').fill("0820000000");
  78  |     await page.locator('textarea[name="message"]').fill("Automated production test message verification.");
  79  | 
  80  |     const submitBtn = page.locator('button[type="submit"]');
  81  |     if (await submitBtn.isVisible()) {
  82  |       await submitBtn.click();
  83  |       await expect(page.getByText(/Thank You|Message Sent|Submitted/i)).toBeVisible();
  84  |     }
  85  |   });
  86  | 
  87  |   test("should verify Mobile Responsiveness", async ({ page, isMobile }) => {
  88  |     await page.setViewportSize({ width: 375, height: 812 });
  89  |     await page.goto("/");
  90  | 
  91  |     // Header logo should remain visible on mobile
  92  |     await expect(page.locator("header")).toBeVisible();
  93  | 
  94  |     // Catalogue should render products in single or 2-column mobile grid
  95  |     await page.goto("/catalogue");
  96  |     await expect(page.locator("h1")).toBeVisible();
  97  |   });
  98  | 
  99  |   test("should verify Security: Admin pages block unauthorized users", async ({ page }) => {
  100 |     const protectedAdminRoutes = [
  101 |       "/admin/dashboard",
  102 |     ];
  103 | 
  104 |     for (const route of protectedAdminRoutes) {
  105 |       await page.goto(route);
  106 |       await expect(page).toHaveURL(/\/admin\/login/);
  107 |     }
  108 |   });
  109 | 
  110 |   test("should verify Security: Customer Portal pages block unauthorized users", async ({ page }) => {
  111 |     const protectedPortalRoutes = [
  112 |       "/portal/dashboard",
  113 |       "/portal/quotes",
  114 |       "/portal/payments",
  115 |       "/portal/designer",
  116 |       "/portal/documents",
  117 |       "/portal/messages",
  118 |     ];
  119 | 
  120 |     for (const route of protectedPortalRoutes) {
  121 |       await page.goto(route);
  122 |       await expect(page).toHaveURL(/\/portal\/login/);
  123 |     }
  124 |   });
  125 | 
  126 | });
  127 | 
```