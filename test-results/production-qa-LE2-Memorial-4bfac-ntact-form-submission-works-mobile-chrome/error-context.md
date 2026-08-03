# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production-qa.spec.ts >> LE2 Memorials Full Site Production QA Audit >> should verify Contact form submission works
- Location: e2e\production-qa.spec.ts:72:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="name"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to main content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link [ref=e5] [cursor=pointer]:
        - /url: /
        - img "LE2 Memorials Logo" [ref=e6]
      - button "Open menu" [ref=e7] [cursor=pointer]
  - main [ref=e10]:
    - generic [ref=e11]:
      - generic [ref=e13]:
        - text: We're Here For Your Family
        - heading "Every Conversation Starts with Compassion" [level=1] [ref=e14]
        - paragraph [ref=e16]: Reach out in any way that feels comfortable. Our consultants are ready to guide your family through every step of the memorial planning journey — in English, isiZulu, Sesotho, Setswana, and Afrikaans.
        - generic [ref=e17]:
          - link "📞 Call 062 733 6016" [ref=e18] [cursor=pointer]:
            - /url: tel:+27627336016
          - link "💬 WhatsApp Us Now" [ref=e19] [cursor=pointer]:
            - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20a%20monument.
          - link "✉️ info@le2memorials.co.za" [ref=e20] [cursor=pointer]:
            - /url: mailto:info@le2memorials.co.za
      - generic [ref=e24]:
        - generic [ref=e25]:
          - generic [ref=e26]: 📞
          - generic [ref=e27]: Call Us Directly
          - generic [ref=e28]: 062 733 6016
          - generic [ref=e29]: Mon–Fri 08:00–17:00 · Sat 09:00–13:00
          - link "Call Now →" [ref=e30] [cursor=pointer]:
            - /url: tel:+27627336016
        - generic [ref=e31]:
          - generic [ref=e32]: 💬
          - generic [ref=e33]: WhatsApp Support
          - generic [ref=e34]: Instant response
          - generic [ref=e35]: 7 days a week · Multilingual support
          - link "Open WhatsApp →" [ref=e36] [cursor=pointer]:
            - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials
        - generic [ref=e37]:
          - generic [ref=e38]: ✉️
          - generic [ref=e39]: Email Enquiries
          - generic [ref=e40]: info@le2memorials.co.za
          - generic [ref=e41]: Responses within 24 hours
          - link "Send Email →" [ref=e42] [cursor=pointer]:
            - /url: mailto:info@le2memorials.co.za
        - generic [ref=e43]:
          - generic [ref=e44]: 📍
          - generic [ref=e45]: Head Office
          - generic [ref=e46]: 12621 Mampho Street, Midrand, Gauteng, 1685
          - generic [ref=e47]: Midrand, Gauteng · 1685
          - link "Get Directions →" [ref=e48] [cursor=pointer]:
            - /url: https://maps.google.com/?q=12621+Mampho+Street+Midrand
      - generic [ref=e51]:
        - generic [ref=e52]:
          - generic [ref=e53]:
            - text: Our Office
            - heading "Visit Us or Schedule a Consultation" [level=2] [ref=e54]
            - paragraph [ref=e55]: Whether you're coming in to view granite samples or prefer a comfortable home visit, we adapt to your needs. Our team serves families across Gauteng and South Africa.
          - generic [ref=e56]:
            - heading "🕐 Business Hours" [level=3] [ref=e57]
            - generic [ref=e58]:
              - generic [ref=e59]: Monday – Friday
              - generic [ref=e60]: 08:00 – 17:00
            - generic [ref=e61]:
              - generic [ref=e62]: Saturday
              - generic [ref=e63]: 09:00 – 13:00
            - generic [ref=e64]:
              - generic [ref=e65]: Sunday
              - generic [ref=e66]: Closed
            - generic [ref=e67]:
              - generic [ref=e68]: Public Holidays
              - generic [ref=e69]: By appointment only
            - generic [ref=e70]:
              - text: ⚡
              - strong [ref=e71]: "Emergency support:"
              - text: WhatsApp 062 733 6016 (available 24/7 for urgent cemetery permit assistance)
          - generic [ref=e72]:
            - heading "📅 Book a Consultation" [level=3] [ref=e73]
            - paragraph [ref=e74]: Choose your preferred consultation format and a date, and we will confirm within 2 hours.
            - generic [ref=e75]:
              - generic [ref=e76]:
                - generic [ref=e77] [cursor=pointer]:
                  - radio "Office Visit" [ref=e78]
                  - text: Office Visit
                - generic [ref=e79] [cursor=pointer]:
                  - radio "Home Consultation" [ref=e80]
                  - text: Home Consultation
                - generic [ref=e81] [cursor=pointer]:
                  - radio "Video Call" [ref=e82]
                  - text: Video Call
                - generic [ref=e83] [cursor=pointer]:
                  - radio "Cemetery Site Visit" [ref=e84]
                  - text: Cemetery Site Visit
              - generic [ref=e85]:
                - text: Preferred Date
                - textbox [ref=e86]
              - button "Confirm Appointment Request →" [ref=e87] [cursor=pointer]
          - generic [ref=e88]:
            - generic [ref=e89]:
              - generic [ref=e90]: 📍 12621 Mampho Street, Midrand, Gauteng, 1685
              - link "Open in Maps ↗" [ref=e91] [cursor=pointer]:
                - /url: https://maps.google.com/?q=12621+Mampho+Street+Midrand+South+Africa
            - iframe [ref=e92]:
              - link "Open in Maps (opens in new tab)" [ref=f1e4] [cursor=pointer]:
                - /url: about:invalid#zClosurez
                - text: Open in Maps
        - generic [ref=e93]:
          - text: Send a Message
          - heading "Get in Touch With Our Team" [level=2] [ref=e94]
          - paragraph [ref=e95]: Fields marked * are required. We respond within 24 hours.
          - generic [ref=e96]:
            - generic [ref=e97]:
              - generic [ref=e98]: Full Name *
              - textbox "Full Name *" [ref=e99]:
                - /placeholder: e.g. Sipho Nkosi
            - generic [ref=e100]:
              - generic [ref=e101]:
                - generic [ref=e102]: Phone *
                - textbox "Phone *" [ref=e103]:
                  - /placeholder: 082 000 0000
              - generic [ref=e104]:
                - generic [ref=e105]: Email *
                - textbox "Email *" [ref=e106]:
                  - /placeholder: your@email.co.za
            - generic [ref=e107]:
              - generic [ref=e108]:
                - generic [ref=e109]: Subject
                - combobox "Subject" [ref=e110]:
                  - option "Select topic..." [selected]
                  - option "Quote Request"
                  - option "Installation Booking"
                  - option "Lay-by / Payment Query"
                  - option "Product Information"
                  - option "Order Status"
                  - option "Cemetery Permit Help"
                  - option "General Enquiry"
              - generic [ref=e111]:
                - generic [ref=e112]: Memorial Type
                - combobox "Memorial Type" [ref=e113]:
                  - option "Select type..." [selected]
                  - option "Budget Headstone"
                  - option "Premium Monument"
                  - option "Double Headstone"
                  - option "Children's Memorial"
                  - option "Custom Bespoke Design"
                  - option "Not yet decided"
            - generic [ref=e114]:
              - generic [ref=e115]: Cemetery Location (optional)
              - textbox "Cemetery Location (optional)" [ref=e116]:
                - /placeholder: e.g. Avalon Cemetery, Soweto
            - generic [ref=e117]:
              - generic [ref=e118]: Message *
              - textbox "Message *" [ref=e119]:
                - /placeholder: Tell us how we can help. Include any details about the memorial, budget, or timeline...
            - generic [ref=e120]:
              - generic [ref=e121]: Attach a File (optional)
              - button "Attach a File (optional)" [ref=e122]
            - generic [ref=e123]:
              - text: Preferred Contact Method
              - generic [ref=e124]:
                - generic [ref=e125] [cursor=pointer]:
                  - radio "WhatsApp" [checked] [ref=e126]
                  - text: WhatsApp
                - generic [ref=e127] [cursor=pointer]:
                  - radio "Phone Call" [ref=e128]
                  - text: Phone Call
                - generic [ref=e129] [cursor=pointer]:
                  - radio "Email" [ref=e130]
                  - text: Email
            - button "Send Message →" [ref=e131] [cursor=pointer]
            - paragraph [ref=e132]:
              - text: Or
              - link "WhatsApp us directly" [ref=e133] [cursor=pointer]:
                - /url: https://wa.me/27627336016
              - text: for instant support.
      - generic [ref=e135]:
        - generic [ref=e136]:
          - text: Quick Access
          - heading "What Would You Like to Do?" [level=2] [ref=e137]
        - generic [ref=e138]:
          - link "💬 Request a Quote Instant online quote builder Start Quote →" [ref=e139] [cursor=pointer]:
            - /url: /quote
            - generic [ref=e140]: 💬
            - generic [ref=e141]: Request a Quote
            - generic [ref=e142]: Instant online quote builder
            - generic [ref=e143]: Start Quote →
          - link "📱 WhatsApp Chat Fastest way to reach us Chat Now →" [ref=e144] [cursor=pointer]:
            - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials
            - generic [ref=e145]: 📱
            - generic [ref=e146]: WhatsApp Chat
            - generic [ref=e147]: Fastest way to reach us
            - generic [ref=e148]: Chat Now →
          - link "📞 Call Us 062 733 6016 Call Now →" [ref=e149] [cursor=pointer]:
            - /url: tel:+27627336016
            - generic [ref=e150]: 📞
            - generic [ref=e151]: Call Us
            - generic [ref=e152]: 062 733 6016
            - generic [ref=e153]: Call Now →
          - link "🔐 Customer Portal Track your order & pay lay-by Login →" [ref=e154] [cursor=pointer]:
            - /url: /portal/dashboard
            - generic [ref=e155]: 🔐
            - generic [ref=e156]: Customer Portal
            - generic [ref=e157]: Track your order & pay lay-by
            - generic [ref=e158]: Login →
      - generic [ref=e161]:
        - generic [ref=e162]:
          - generic [ref=e163]: 17+
          - generic [ref=e164]: Years of Experience
        - generic [ref=e165]:
          - generic [ref=e166]: 15,000+
          - generic [ref=e167]: Memorials Completed
        - generic [ref=e168]:
          - generic [ref=e169]: 98%
          - generic [ref=e170]: Customer Satisfaction
        - generic [ref=e171]:
          - generic [ref=e172]: "6"
          - generic [ref=e173]: Provinces Covered
      - generic [ref=e175]:
        - generic [ref=e176]:
          - text: Common Questions
          - heading "Frequently Asked About Contacting Us" [level=2] [ref=e177]
        - generic [ref=e178]:
          - group [ref=e179]:
            - generic "How quickly will you respond to my enquiry? +" [ref=e180] [cursor=pointer]:
              - text: How quickly will you respond to my enquiry?
              - generic [ref=e181]: +
          - group [ref=e182]:
            - generic "Can I schedule a site visit to your showroom? +" [ref=e183] [cursor=pointer]:
              - text: Can I schedule a site visit to your showroom?
              - generic [ref=e184]: +
          - group [ref=e185]:
            - generic "Do you offer consultations for families living abroad? +" [ref=e186] [cursor=pointer]:
              - text: Do you offer consultations for families living abroad?
              - generic [ref=e187]: +
        - link "View All FAQs →" [ref=e189] [cursor=pointer]:
          - /url: /#faq
  - button "Open AI Assistant" [ref=e191] [cursor=pointer]
  - link "Enquire via WhatsApp" [ref=e194] [cursor=pointer]:
    - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - contentinfo [ref=e197]:
    - generic [ref=e198]:
      - generic [ref=e199]:
        - generic [ref=e200]:
          - img "LE2 Memorials Logo" [ref=e202]
          - paragraph [ref=e203]: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
          - link "WhatsApp Business" [ref=e205] [cursor=pointer]:
            - /url: https://wa.me/27627336016
        - generic [ref=e208]:
          - heading "Quick Links" [level=4] [ref=e209]
          - list [ref=e210]:
            - listitem [ref=e211]:
              - link "Browse Catalogue" [ref=e212] [cursor=pointer]:
                - /url: /catalogue
            - listitem [ref=e213]:
              - link "Budget Monument Range" [ref=e214] [cursor=pointer]:
                - /url: /catalogue?range=budget
            - listitem [ref=e215]:
              - link "Premium Monument Range" [ref=e216] [cursor=pointer]:
                - /url: /catalogue?range=premium
            - listitem [ref=e217]:
              - link "Online Quote Builder" [ref=e218] [cursor=pointer]:
                - /url: /quote
            - listitem [ref=e219]:
              - link "Customer Portal & Order Tracking" [ref=e220] [cursor=pointer]:
                - /url: /portal/dashboard
        - generic [ref=e221]:
          - heading "Areas We Serve" [level=4] [ref=e222]
          - list [ref=e223]:
            - listitem [ref=e224]: Gauteng (Johannesburg, Pretoria, East Rand)
            - listitem [ref=e227]: KwaZulu-Natal (Durban, Pietermaritzburg)
            - listitem [ref=e230]: Limpopo (Polokwane, Tzaneen)
            - listitem [ref=e233]: Mpumalanga (Nelspruit, Witbank)
            - listitem [ref=e236]: North West (Rustenburg, Klerksdorp)
            - listitem [ref=e239]: Free State (Bloemfontein, Welkom)
        - generic [ref=e242]:
          - heading "Contact Us" [level=4] [ref=e243]
          - list [ref=e244]:
            - listitem [ref=e245]:
              - generic [ref=e249]: 12621 Mampho Street,Midrand, South Africa
            - listitem [ref=e250]:
              - link "info@le2memorials.co.za" [ref=e255] [cursor=pointer]:
                - /url: mailto:info@le2memorials.co.za
            - listitem [ref=e256]:
              - link "062 733 6016" [ref=e260] [cursor=pointer]:
                - /url: tel:0627336016
      - generic [ref=e261]:
        - generic [ref=e262]:
          - generic [ref=e263]: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved.
          - generic [ref=e264]:
            - text: Website designed and developed by
            - link "Awaitsi" [ref=e265] [cursor=pointer]:
              - /url: https://www.awaitsi.co.za
          - generic [ref=e266]:
            - text: "Contact:"
            - link "065 544 3979" [ref=e267] [cursor=pointer]:
              - /url: tel:0655443979
        - generic [ref=e268]:
          - generic [ref=e269]: "Secured by:"
          - generic [ref=e270]:
            - generic [ref=e271]: PayFast
            - generic [ref=e272]: Ozow
            - generic [ref=e273]: Yoco
            - generic [ref=e274]: EFT Secure
        - generic [ref=e275]:
          - link "Terms & Conditions" [ref=e276] [cursor=pointer]:
            - /url: /terms
          - link "Privacy Policy" [ref=e277] [cursor=pointer]:
            - /url: /privacy
  - alert [ref=e278]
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
  68  |       await expect(page).toHaveURL(/\/quote/);
  69  |     }
  70  |   });
  71  | 
  72  |   test("should verify Contact form submission works", async ({ page }) => {
  73  |     await page.goto("/contact");
  74  | 
> 75  |     await page.locator('input[name="name"]').fill("Playwright Automated Tester");
      |                                              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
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