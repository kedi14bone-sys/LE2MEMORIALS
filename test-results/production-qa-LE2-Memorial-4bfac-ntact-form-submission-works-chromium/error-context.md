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
      - navigation [ref=e7]:
        - link "Home" [ref=e8] [cursor=pointer]:
          - /url: /
        - link "About" [ref=e9] [cursor=pointer]:
          - /url: /about
        - link "Catalogue" [ref=e10] [cursor=pointer]:
          - /url: /catalogue
        - link "Portal" [ref=e11] [cursor=pointer]:
          - /url: /portal/dashboard
        - link "Contact" [ref=e12] [cursor=pointer]:
          - /url: /contact
        - generic [ref=e13]:
          - link "Facebook" [ref=e14] [cursor=pointer]:
            - /url: https://www.facebook.com/profile.php?id=100065134593243
          - link "TikTok" [ref=e17] [cursor=pointer]:
            - /url: https://www.tiktok.com/@le2memorials
        - link "Request Quote" [ref=e20] [cursor=pointer]:
          - /url: /quote
  - main [ref=e21]:
    - generic [ref=e22]:
      - generic [ref=e24]:
        - text: We're Here For Your Family
        - heading "Every Conversation Starts with Compassion" [level=1] [ref=e25]
        - paragraph [ref=e27]: Reach out in any way that feels comfortable. Our consultants are ready to guide your family through every step of the memorial planning journey — in English, isiZulu, Sesotho, Setswana, and Afrikaans.
        - generic [ref=e28]:
          - link "📞 Call 062 733 6016" [ref=e29] [cursor=pointer]:
            - /url: tel:+27627336016
          - link "💬 WhatsApp Us Now" [ref=e30] [cursor=pointer]:
            - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20a%20monument.
          - link "✉️ info@le2memorials.co.za" [ref=e31] [cursor=pointer]:
            - /url: mailto:info@le2memorials.co.za
      - generic [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e37]: 📞
          - generic [ref=e38]: Call Us Directly
          - generic [ref=e39]: 062 733 6016
          - generic [ref=e40]: Mon–Fri 08:00–17:00 · Sat 09:00–13:00
          - link "Call Now →" [ref=e41] [cursor=pointer]:
            - /url: tel:+27627336016
        - generic [ref=e42]:
          - generic [ref=e43]: 💬
          - generic [ref=e44]: WhatsApp Support
          - generic [ref=e45]: Instant response
          - generic [ref=e46]: 7 days a week · Multilingual support
          - link "Open WhatsApp →" [ref=e47] [cursor=pointer]:
            - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials
        - generic [ref=e48]:
          - generic [ref=e49]: ✉️
          - generic [ref=e50]: Email Enquiries
          - generic [ref=e51]: info@le2memorials.co.za
          - generic [ref=e52]: Responses within 24 hours
          - link "Send Email →" [ref=e53] [cursor=pointer]:
            - /url: mailto:info@le2memorials.co.za
        - generic [ref=e54]:
          - generic [ref=e55]: 📍
          - generic [ref=e56]: Head Office
          - generic [ref=e57]: 12621 Mampho Street, Midrand, Gauteng, 1685
          - generic [ref=e58]: Midrand, Gauteng · 1685
          - link "Get Directions →" [ref=e59] [cursor=pointer]:
            - /url: https://maps.google.com/?q=12621+Mampho+Street+Midrand
      - generic [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]:
            - text: Our Office
            - heading "Visit Us or Schedule a Consultation" [level=2] [ref=e65]
            - paragraph [ref=e66]: Whether you're coming in to view granite samples or prefer a comfortable home visit, we adapt to your needs. Our team serves families across Gauteng and South Africa.
          - generic [ref=e67]:
            - heading "🕐 Business Hours" [level=3] [ref=e68]
            - generic [ref=e69]:
              - generic [ref=e70]: Monday – Friday
              - generic [ref=e71]: 08:00 – 17:00
            - generic [ref=e72]:
              - generic [ref=e73]: Saturday
              - generic [ref=e74]: 09:00 – 13:00
            - generic [ref=e75]:
              - generic [ref=e76]: Sunday
              - generic [ref=e77]: Closed
            - generic [ref=e78]:
              - generic [ref=e79]: Public Holidays
              - generic [ref=e80]: By appointment only
            - generic [ref=e81]:
              - text: ⚡
              - strong [ref=e82]: "Emergency support:"
              - text: WhatsApp 062 733 6016 (available 24/7 for urgent cemetery permit assistance)
          - generic [ref=e83]:
            - heading "📅 Book a Consultation" [level=3] [ref=e84]
            - paragraph [ref=e85]: Choose your preferred consultation format and a date, and we will confirm within 2 hours.
            - generic [ref=e86]:
              - generic [ref=e87]:
                - generic [ref=e88] [cursor=pointer]:
                  - radio "Office Visit" [ref=e89]
                  - text: Office Visit
                - generic [ref=e90] [cursor=pointer]:
                  - radio "Home Consultation" [ref=e91]
                  - text: Home Consultation
                - generic [ref=e92] [cursor=pointer]:
                  - radio "Video Call" [ref=e93]
                  - text: Video Call
                - generic [ref=e94] [cursor=pointer]:
                  - radio "Cemetery Site Visit" [ref=e95]
                  - text: Cemetery Site Visit
              - generic [ref=e96]:
                - text: Preferred Date
                - textbox [ref=e97]
              - button "Confirm Appointment Request →" [ref=e98] [cursor=pointer]
          - generic [ref=e99]:
            - generic [ref=e100]:
              - generic [ref=e101]: 📍 12621 Mampho Street, Midrand, Gauteng, 1685
              - link "Open in Maps ↗" [ref=e102] [cursor=pointer]:
                - /url: https://maps.google.com/?q=12621+Mampho+Street+Midrand+South+Africa
            - iframe [ref=e103]
        - generic [ref=e104]:
          - text: Send a Message
          - heading "Get in Touch With Our Team" [level=2] [ref=e105]
          - paragraph [ref=e106]: Fields marked * are required. We respond within 24 hours.
          - generic [ref=e107]:
            - generic [ref=e108]:
              - generic [ref=e109]: Full Name *
              - textbox "Full Name *" [ref=e110]:
                - /placeholder: e.g. Sipho Nkosi
            - generic [ref=e111]:
              - generic [ref=e112]:
                - generic [ref=e113]: Phone *
                - textbox "Phone *" [ref=e114]:
                  - /placeholder: 082 000 0000
              - generic [ref=e115]:
                - generic [ref=e116]: Email *
                - textbox "Email *" [ref=e117]:
                  - /placeholder: your@email.co.za
            - generic [ref=e118]:
              - generic [ref=e119]:
                - generic [ref=e120]: Subject
                - combobox "Subject" [ref=e121]:
                  - option "Select topic..." [selected]
                  - option "Quote Request"
                  - option "Installation Booking"
                  - option "Lay-by / Payment Query"
                  - option "Product Information"
                  - option "Order Status"
                  - option "Cemetery Permit Help"
                  - option "General Enquiry"
              - generic [ref=e122]:
                - generic [ref=e123]: Memorial Type
                - combobox "Memorial Type" [ref=e124]:
                  - option "Select type..." [selected]
                  - option "Budget Headstone"
                  - option "Premium Monument"
                  - option "Double Headstone"
                  - option "Children's Memorial"
                  - option "Custom Bespoke Design"
                  - option "Not yet decided"
            - generic [ref=e125]:
              - generic [ref=e126]: Cemetery Location (optional)
              - textbox "Cemetery Location (optional)" [ref=e127]:
                - /placeholder: e.g. Avalon Cemetery, Soweto
            - generic [ref=e128]:
              - generic [ref=e129]: Message *
              - textbox "Message *" [ref=e130]:
                - /placeholder: Tell us how we can help. Include any details about the memorial, budget, or timeline...
            - generic [ref=e131]:
              - generic [ref=e132]: Attach a File (optional)
              - button "Attach a File (optional)" [ref=e133]
            - generic [ref=e134]:
              - text: Preferred Contact Method
              - generic [ref=e135]:
                - generic [ref=e136] [cursor=pointer]:
                  - radio "WhatsApp" [checked] [ref=e137]
                  - text: WhatsApp
                - generic [ref=e138] [cursor=pointer]:
                  - radio "Phone Call" [ref=e139]
                  - text: Phone Call
                - generic [ref=e140] [cursor=pointer]:
                  - radio "Email" [ref=e141]
                  - text: Email
            - button "Send Message →" [ref=e142] [cursor=pointer]
            - paragraph [ref=e143]:
              - text: Or
              - link "WhatsApp us directly" [ref=e144] [cursor=pointer]:
                - /url: https://wa.me/27627336016
              - text: for instant support.
      - generic [ref=e146]:
        - generic [ref=e147]:
          - text: Quick Access
          - heading "What Would You Like to Do?" [level=2] [ref=e148]
        - generic [ref=e149]:
          - link "💬 Request a Quote Instant online quote builder Start Quote →" [ref=e150] [cursor=pointer]:
            - /url: /quote
            - generic [ref=e151]: 💬
            - generic [ref=e152]: Request a Quote
            - generic [ref=e153]: Instant online quote builder
            - generic [ref=e154]: Start Quote →
          - link "📱 WhatsApp Chat Fastest way to reach us Chat Now →" [ref=e155] [cursor=pointer]:
            - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials
            - generic [ref=e156]: 📱
            - generic [ref=e157]: WhatsApp Chat
            - generic [ref=e158]: Fastest way to reach us
            - generic [ref=e159]: Chat Now →
          - link "📞 Call Us 062 733 6016 Call Now →" [ref=e160] [cursor=pointer]:
            - /url: tel:+27627336016
            - generic [ref=e161]: 📞
            - generic [ref=e162]: Call Us
            - generic [ref=e163]: 062 733 6016
            - generic [ref=e164]: Call Now →
          - link "🔐 Customer Portal Track your order & pay lay-by Login →" [ref=e165] [cursor=pointer]:
            - /url: /portal/dashboard
            - generic [ref=e166]: 🔐
            - generic [ref=e167]: Customer Portal
            - generic [ref=e168]: Track your order & pay lay-by
            - generic [ref=e169]: Login →
      - generic [ref=e172]:
        - generic [ref=e173]:
          - generic [ref=e174]: 17+
          - generic [ref=e175]: Years of Experience
        - generic [ref=e176]:
          - generic [ref=e177]: 15,000+
          - generic [ref=e178]: Memorials Completed
        - generic [ref=e179]:
          - generic [ref=e180]: 98%
          - generic [ref=e181]: Customer Satisfaction
        - generic [ref=e182]:
          - generic [ref=e183]: "6"
          - generic [ref=e184]: Provinces Covered
      - generic [ref=e186]:
        - generic [ref=e187]:
          - text: Common Questions
          - heading "Frequently Asked About Contacting Us" [level=2] [ref=e188]
        - generic [ref=e189]:
          - group [ref=e190]:
            - generic "How quickly will you respond to my enquiry? +" [ref=e191] [cursor=pointer]:
              - text: How quickly will you respond to my enquiry?
              - generic [ref=e192]: +
          - group [ref=e193]:
            - generic "Can I schedule a site visit to your showroom? +" [ref=e194] [cursor=pointer]:
              - text: Can I schedule a site visit to your showroom?
              - generic [ref=e195]: +
          - group [ref=e196]:
            - generic "Do you offer consultations for families living abroad? +" [ref=e197] [cursor=pointer]:
              - text: Do you offer consultations for families living abroad?
              - generic [ref=e198]: +
        - link "View All FAQs →" [ref=e200] [cursor=pointer]:
          - /url: /#faq
  - button "Open AI Assistant" [ref=e202] [cursor=pointer]
  - link "Enquire via WhatsApp" [ref=e205] [cursor=pointer]:
    - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - contentinfo [ref=e208]:
    - generic [ref=e209]:
      - generic [ref=e210]:
        - generic [ref=e211]:
          - img "LE2 Memorials Logo" [ref=e213]
          - paragraph [ref=e214]: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
          - link "WhatsApp Business" [ref=e216] [cursor=pointer]:
            - /url: https://wa.me/27627336016
        - generic [ref=e219]:
          - heading "Quick Links" [level=4] [ref=e220]
          - list [ref=e221]:
            - listitem [ref=e222]:
              - link "Browse Catalogue" [ref=e223] [cursor=pointer]:
                - /url: /catalogue
            - listitem [ref=e224]:
              - link "Budget Monument Range" [ref=e225] [cursor=pointer]:
                - /url: /catalogue?range=budget
            - listitem [ref=e226]:
              - link "Premium Monument Range" [ref=e227] [cursor=pointer]:
                - /url: /catalogue?range=premium
            - listitem [ref=e228]:
              - link "Online Quote Builder" [ref=e229] [cursor=pointer]:
                - /url: /quote
            - listitem [ref=e230]:
              - link "Customer Portal & Order Tracking" [ref=e231] [cursor=pointer]:
                - /url: /portal/dashboard
        - generic [ref=e232]:
          - heading "Areas We Serve" [level=4] [ref=e233]
          - list [ref=e234]:
            - listitem [ref=e235]: Gauteng (Johannesburg, Pretoria, East Rand)
            - listitem [ref=e238]: KwaZulu-Natal (Durban, Pietermaritzburg)
            - listitem [ref=e241]: Limpopo (Polokwane, Tzaneen)
            - listitem [ref=e244]: Mpumalanga (Nelspruit, Witbank)
            - listitem [ref=e247]: North West (Rustenburg, Klerksdorp)
            - listitem [ref=e250]: Free State (Bloemfontein, Welkom)
        - generic [ref=e253]:
          - heading "Contact Us" [level=4] [ref=e254]
          - list [ref=e255]:
            - listitem [ref=e256]:
              - generic [ref=e260]: 12621 Mampho Street,Midrand, South Africa
            - listitem [ref=e261]:
              - link "info@le2memorials.co.za" [ref=e266] [cursor=pointer]:
                - /url: mailto:info@le2memorials.co.za
            - listitem [ref=e267]:
              - link "062 733 6016" [ref=e271] [cursor=pointer]:
                - /url: tel:0627336016
      - generic [ref=e272]:
        - generic [ref=e273]:
          - generic [ref=e274]: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved.
          - generic [ref=e275]:
            - text: Website designed and developed by
            - link "Awaitsi" [ref=e276] [cursor=pointer]:
              - /url: https://www.awaitsi.co.za
          - generic [ref=e277]:
            - text: "Contact:"
            - link "065 544 3979" [ref=e278] [cursor=pointer]:
              - /url: tel:0655443979
        - generic [ref=e279]:
          - generic [ref=e280]: "Secured by:"
          - generic [ref=e281]:
            - generic [ref=e282]: PayFast
            - generic [ref=e283]: Ozow
            - generic [ref=e284]: Yoco
            - generic [ref=e285]: EFT Secure
        - generic [ref=e286]:
          - link "Terms & Conditions" [ref=e287] [cursor=pointer]:
            - /url: /terms
          - link "Privacy Policy" [ref=e288] [cursor=pointer]:
            - /url: /privacy
  - alert [ref=e289]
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