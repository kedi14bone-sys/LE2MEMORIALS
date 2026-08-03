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
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Contact' }).first()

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
    - option "All Colours" [selected]
    - option "Rustenburg Grey"
    - option "Dark Grey"
    - option "Belfast Black"
    - option "Rose Pink"
    - option "Zimbabwe Black"
    - option "African Red"
    - option "Capricorn Gold"
    - option "Paradiso"
    - option "Popularity" [selected]
    - 'option "Price: Low → High"'
    - 'option "Price: High → Low"'
    - option "Name A–Z"
    - generic [ref=e11]:
      - generic [ref=e13]:
        - text: Stonemason Showroom
        - heading "Our Monument Catalogue" [level=1] [ref=e14]
        - paragraph [ref=e15]: Browse 168+ handcrafted granite memorials. Filter by range, colour, or price — and request an instant quote.
        - searchbox "Search by name or code (e.g. BM-01)…" [ref=e17]
      - generic [ref=e23]:
        - button "◈ All Monuments" [ref=e24] [cursor=pointer]:
          - generic [ref=e25]: ◈
          - generic [ref=e26]: All Monuments
        - button "✦ Budget Range" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: ✦
          - generic [ref=e29]: Budget Range
        - button "★ Executive Range" [ref=e30] [cursor=pointer]:
          - generic [ref=e31]: ★
          - generic [ref=e32]: Executive Range
        - button "▲ Single Headstones" [ref=e33] [cursor=pointer]:
          - generic [ref=e34]: ▲
          - generic [ref=e35]: Single Headstones
        - button "◆ Double Memorials" [ref=e36] [cursor=pointer]:
          - generic [ref=e37]: ◆
          - generic [ref=e38]: Double Memorials
        - button "✿ Custom Designs" [ref=e39] [cursor=pointer]:
          - generic [ref=e40]: ✿
          - generic [ref=e41]: Custom Designs
      - generic [ref=e44]:
        - generic [ref=e45]:
          - generic [ref=e46]:
            - text: Showing
            - strong [ref=e47]: "89"
            - text: monuments
          - button "Filters (1)" [ref=e49] [cursor=pointer]
        - generic [ref=e51]:
          - article [ref=e52]:
            - generic [ref=e53]:
              - img "Horizon Flat Single" [ref=e54]
              - generic [ref=e55]: Budget
              - button "Save to wishlist" [ref=e57] [cursor=pointer]
              - generic [ref=e60] [cursor=pointer]: Quick View
            - generic [ref=e62]:
              - generic [ref=e63]:
                - text: LE2-B001
                - heading "Horizon Flat Single" [level=3] [ref=e64]
                - paragraph [ref=e65]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=e67]
              - generic [ref=e68]:
                - generic [ref=e69]:
                  - generic [ref=e70]: Installed Price
                  - generic [ref=e71]: R6 000
                - generic [ref=e72]:
                  - link "View Details" [ref=e73] [cursor=pointer]:
                    - /url: /catalogue/budget-horizon-flat-single
                  - link "Quote" [ref=e74] [cursor=pointer]:
                    - /url: /quote?product=LE2-B001
          - article [ref=e75]:
            - generic [ref=e76]:
              - img "Prairie Rest Headstone" [ref=e77]
              - generic [ref=e78]: Budget
              - button "Save to wishlist" [ref=e80] [cursor=pointer]
              - generic [ref=e83] [cursor=pointer]: Quick View
            - generic [ref=e85]:
              - generic [ref=e86]:
                - text: LE2-B002
                - heading "Prairie Rest Headstone" [level=3] [ref=e87]
                - paragraph [ref=e88]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e89]:
                - generic "Rustenburg Grey" [ref=e90]
                - generic "Dark Grey" [ref=e91]
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - generic [ref=e94]: Installed Price
                  - generic [ref=e95]: R6 000
                - generic [ref=e96]:
                  - link "View Details" [ref=e97] [cursor=pointer]:
                    - /url: /catalogue/budget-prairie-rest-headstone
                  - link "Quote" [ref=e98] [cursor=pointer]:
                    - /url: /quote?product=LE2-B002
          - article [ref=e99]:
            - generic [ref=e100]:
              - img "Valley Tribute Flat" [ref=e101]
              - generic [ref=e102]: Budget
              - button "Save to wishlist" [ref=e104] [cursor=pointer]
              - generic [ref=e107] [cursor=pointer]: Quick View
            - generic [ref=e109]:
              - generic [ref=e110]:
                - text: LE2-B003
                - heading "Valley Tribute Flat" [level=3] [ref=e111]
                - paragraph [ref=e112]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e113]:
                - generic "Belfast Black" [ref=e114]
                - generic "Rustenburg Grey" [ref=e115]
              - generic [ref=e116]:
                - generic [ref=e117]:
                  - generic [ref=e118]: Installed Price
                  - generic [ref=e119]: R6 000
                - generic [ref=e120]:
                  - link "View Details" [ref=e121] [cursor=pointer]:
                    - /url: /catalogue/budget-valley-tribute-flat
                  - link "Quote" [ref=e122] [cursor=pointer]:
                    - /url: /quote?product=LE2-B003
          - article [ref=e123]:
            - generic [ref=e124]:
              - img "Serene Slate Flat" [ref=e125]
              - generic [ref=e126]: Budget
              - button "Save to wishlist" [ref=e128] [cursor=pointer]
              - generic [ref=e131] [cursor=pointer]: Quick View
            - generic [ref=e133]:
              - generic [ref=e134]:
                - text: LE2-B004
                - heading "Serene Slate Flat" [level=3] [ref=e135]
                - paragraph [ref=e136]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e137]:
                - generic "Rustenburg Grey" [ref=e138]
                - generic "Rose Pink" [ref=e139]
              - generic [ref=e140]:
                - generic [ref=e141]:
                  - generic [ref=e142]: Installed Price
                  - generic [ref=e143]: R6 000
                - generic [ref=e144]:
                  - link "View Details" [ref=e145] [cursor=pointer]:
                    - /url: /catalogue/budget-serene-slate-flat
                  - link "Quote" [ref=e146] [cursor=pointer]:
                    - /url: /quote?product=LE2-B004
          - article [ref=e147]:
            - generic [ref=e148]:
              - img "Dignity Tribute" [ref=e149]
              - generic [ref=e150]: Budget
              - button "Save to wishlist" [ref=e152] [cursor=pointer]
              - generic [ref=e155] [cursor=pointer]: Quick View
            - generic [ref=e157]:
              - generic [ref=e158]:
                - text: LE2-B005
                - heading "Dignity Tribute" [level=3] [ref=e159]
                - paragraph [ref=e160]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e161]:
                - generic "Rustenburg Grey" [ref=e162]
                - generic "Belfast Black" [ref=e163]
              - generic [ref=e164]:
                - generic [ref=e165]:
                  - generic [ref=e166]: Installed Price
                  - generic [ref=e167]: R7 000
                - generic [ref=e168]:
                  - link "View Details" [ref=e169] [cursor=pointer]:
                    - /url: /catalogue/budget-dignity-tribute
                  - link "Quote" [ref=e170] [cursor=pointer]:
                    - /url: /quote?product=LE2-B005
          - article [ref=e171]:
            - generic [ref=e172]:
              - img "Rustenburg Classic" [ref=e173]
              - generic [ref=e174]: Budget
              - button "Save to wishlist" [ref=e176] [cursor=pointer]
              - generic [ref=e179] [cursor=pointer]: Quick View
            - generic [ref=e181]:
              - generic [ref=e182]:
                - text: LE2-B006
                - heading "Rustenburg Classic" [level=3] [ref=e183]
                - paragraph [ref=e184]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=e186]
              - generic [ref=e187]:
                - generic [ref=e188]:
                  - generic [ref=e189]: Installed Price
                  - generic [ref=e190]: R7 000
                - generic [ref=e191]:
                  - link "View Details" [ref=e192] [cursor=pointer]:
                    - /url: /catalogue/budget-rustenburg-classic
                  - link "Quote" [ref=e193] [cursor=pointer]:
                    - /url: /quote?product=LE2-B006
          - article [ref=e194]:
            - generic [ref=e195]:
              - img "Heritage Single" [ref=e196]
              - generic [ref=e197]: Budget
              - button "Save to wishlist" [ref=e199] [cursor=pointer]
              - generic [ref=e202] [cursor=pointer]: Quick View
            - generic [ref=e204]:
              - generic [ref=e205]:
                - text: LE2-B007
                - heading "Heritage Single" [level=3] [ref=e206]
                - paragraph [ref=e207]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e208]:
                - generic "Rustenburg Grey" [ref=e209]
                - generic "Dark Grey" [ref=e210]
              - generic [ref=e211]:
                - generic [ref=e212]:
                  - generic [ref=e213]: Installed Price
                  - generic [ref=e214]: R7 000
                - generic [ref=e215]:
                  - link "View Details" [ref=e216] [cursor=pointer]:
                    - /url: /catalogue/budget-heritage-single
                  - link "Quote" [ref=e217] [cursor=pointer]:
                    - /url: /quote?product=LE2-B007
          - article [ref=e218]:
            - generic [ref=e219]:
              - img "Stone Peace" [ref=e220]
              - generic [ref=e221]: Budget
              - button "Save to wishlist" [ref=e223] [cursor=pointer]
              - generic [ref=e226] [cursor=pointer]: Quick View
            - generic [ref=e228]:
              - generic [ref=e229]:
                - text: LE2-B008
                - heading "Stone Peace" [level=3] [ref=e230]
                - paragraph [ref=e231]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e232]:
                - generic "Belfast Black" [ref=e233]
                - generic "Rustenburg Grey" [ref=e234]
              - generic [ref=e235]:
                - generic [ref=e236]:
                  - generic [ref=e237]: Installed Price
                  - generic [ref=e238]: R7 000
                - generic [ref=e239]:
                  - link "View Details" [ref=e240] [cursor=pointer]:
                    - /url: /catalogue/budget-stone-peace
                  - link "Quote" [ref=e241] [cursor=pointer]:
                    - /url: /quote?product=LE2-B008
          - article [ref=e242]:
            - generic [ref=e243]:
              - img "Dignity Tribute 2" [ref=e244]
              - generic [ref=e245]: Budget
              - button "Save to wishlist" [ref=e247] [cursor=pointer]
              - generic [ref=e250] [cursor=pointer]: Quick View
            - generic [ref=e252]:
              - generic [ref=e253]:
                - text: LE2-B009
                - heading "Dignity Tribute 2" [level=3] [ref=e254]
                - paragraph [ref=e255]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e256]:
                - generic "Rustenburg Grey" [ref=e257]
                - generic "Rose Pink" [ref=e258]
              - generic [ref=e259]:
                - generic [ref=e260]:
                  - generic [ref=e261]: Installed Price
                  - generic [ref=e262]: R7 000
                - generic [ref=e263]:
                  - link "View Details" [ref=e264] [cursor=pointer]:
                    - /url: /catalogue/budget-dignity-tribute-2
                  - link "Quote" [ref=e265] [cursor=pointer]:
                    - /url: /quote?product=LE2-B009
          - article [ref=e266]:
            - generic [ref=e267]:
              - img "Rustenburg Classic 2" [ref=e268]
              - generic [ref=e269]: Budget
              - button "Save to wishlist" [ref=e271] [cursor=pointer]
              - generic [ref=e274] [cursor=pointer]: Quick View
            - generic [ref=e276]:
              - generic [ref=e277]:
                - text: LE2-B010
                - heading "Rustenburg Classic 2" [level=3] [ref=e278]
                - paragraph [ref=e279]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e280]:
                - generic "Rustenburg Grey" [ref=e281]
                - generic "Belfast Black" [ref=e282]
              - generic [ref=e283]:
                - generic [ref=e284]:
                  - generic [ref=e285]: Installed Price
                  - generic [ref=e286]: R7 000
                - generic [ref=e287]:
                  - link "View Details" [ref=e288] [cursor=pointer]:
                    - /url: /catalogue/budget-rustenburg-classic-2
                  - link "Quote" [ref=e289] [cursor=pointer]:
                    - /url: /quote?product=LE2-B010
          - article [ref=e290]:
            - generic [ref=e291]:
              - img "Heritage Single 2" [ref=e292]
              - generic [ref=e293]: Budget
              - button "Save to wishlist" [ref=e295] [cursor=pointer]
              - generic [ref=e298] [cursor=pointer]: Quick View
            - generic [ref=e300]:
              - generic [ref=e301]:
                - text: LE2-B011
                - heading "Heritage Single 2" [level=3] [ref=e302]
                - paragraph [ref=e303]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=e305]
              - generic [ref=e306]:
                - generic [ref=e307]:
                  - generic [ref=e308]: Installed Price
                  - generic [ref=e309]: R7 000
                - generic [ref=e310]:
                  - link "View Details" [ref=e311] [cursor=pointer]:
                    - /url: /catalogue/budget-heritage-single-2
                  - link "Quote" [ref=e312] [cursor=pointer]:
                    - /url: /quote?product=LE2-B011
          - article [ref=e313]:
            - generic [ref=e314]:
              - img "Stone Peace 2" [ref=e315]
              - generic [ref=e316]: Budget
              - button "Save to wishlist" [ref=e318] [cursor=pointer]
              - generic [ref=e321] [cursor=pointer]: Quick View
            - generic [ref=e323]:
              - generic [ref=e324]:
                - text: LE2-B012
                - heading "Stone Peace 2" [level=3] [ref=e325]
                - paragraph [ref=e326]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=e327]:
                - generic "Rustenburg Grey" [ref=e328]
                - generic "Dark Grey" [ref=e329]
              - generic [ref=e330]:
                - generic [ref=e331]:
                  - generic [ref=e332]: Installed Price
                  - generic [ref=e333]: R7 000
                - generic [ref=e334]:
                  - link "View Details" [ref=e335] [cursor=pointer]:
                    - /url: /catalogue/budget-stone-peace-2
                  - link "Quote" [ref=e336] [cursor=pointer]:
                    - /url: /quote?product=LE2-B012
        - generic [ref=e337]:
          - button "Previous page" [disabled] [ref=e338] [cursor=pointer]: ‹
          - button "1" [ref=e339] [cursor=pointer]
          - button "2" [ref=e340] [cursor=pointer]
          - generic [ref=e341]: …
          - button "8" [ref=e342] [cursor=pointer]
          - button "Next page" [ref=e343] [cursor=pointer]: ›
  - button "Open AI Assistant" [ref=e345] [cursor=pointer]
  - link "Enquire via WhatsApp" [ref=e348] [cursor=pointer]:
    - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - contentinfo [ref=e351]:
    - generic [ref=e352]:
      - generic [ref=e353]:
        - generic [ref=e354]:
          - img "LE2 Memorials Logo" [ref=e356]
          - paragraph [ref=e357]: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
          - link "WhatsApp Business" [ref=e359] [cursor=pointer]:
            - /url: https://wa.me/27627336016
        - generic [ref=e362]:
          - heading "Quick Links" [level=4] [ref=e363]
          - list [ref=e364]:
            - listitem [ref=e365]:
              - link "Browse Catalogue" [ref=e366] [cursor=pointer]:
                - /url: /catalogue
            - listitem [ref=e367]:
              - link "Budget Monument Range" [ref=e368] [cursor=pointer]:
                - /url: /catalogue?range=budget
            - listitem [ref=e369]:
              - link "Premium Monument Range" [ref=e370] [cursor=pointer]:
                - /url: /catalogue?range=premium
            - listitem [ref=e371]:
              - link "Online Quote Builder" [ref=e372] [cursor=pointer]:
                - /url: /quote
            - listitem [ref=e373]:
              - link "Customer Portal & Order Tracking" [ref=e374] [cursor=pointer]:
                - /url: /portal/dashboard
        - generic [ref=e375]:
          - heading "Areas We Serve" [level=4] [ref=e376]
          - list [ref=e377]:
            - listitem [ref=e378]: Gauteng (Johannesburg, Pretoria, East Rand)
            - listitem [ref=e381]: KwaZulu-Natal (Durban, Pietermaritzburg)
            - listitem [ref=e384]: Limpopo (Polokwane, Tzaneen)
            - listitem [ref=e387]: Mpumalanga (Nelspruit, Witbank)
            - listitem [ref=e390]: North West (Rustenburg, Klerksdorp)
            - listitem [ref=e393]: Free State (Bloemfontein, Welkom)
        - generic [ref=e396]:
          - heading "Contact Us" [level=4] [ref=e397]
          - list [ref=e398]:
            - listitem [ref=e399]:
              - generic [ref=e403]: 12621 Mampho Street,Midrand, South Africa
            - listitem [ref=e404]:
              - link "info@le2memorials.co.za" [ref=e409] [cursor=pointer]:
                - /url: mailto:info@le2memorials.co.za
            - listitem [ref=e410]:
              - link "062 733 6016" [ref=e414] [cursor=pointer]:
                - /url: tel:0627336016
      - generic [ref=e415]:
        - generic [ref=e416]:
          - generic [ref=e417]: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved.
          - generic [ref=e418]:
            - text: Website designed and developed by
            - link "Awaitsi" [ref=e419] [cursor=pointer]:
              - /url: https://www.awaitsi.co.za
          - generic [ref=e420]:
            - text: "Contact:"
            - link "065 544 3979" [ref=e421] [cursor=pointer]:
              - /url: tel:0655443979
        - generic [ref=e422]:
          - generic [ref=e423]: "Secured by:"
          - generic [ref=e424]:
            - generic [ref=e425]: PayFast
            - generic [ref=e426]: Ozow
            - generic [ref=e427]: Yoco
            - generic [ref=e428]: EFT Secure
        - generic [ref=e429]:
          - link "Terms & Conditions" [ref=e430] [cursor=pointer]:
            - /url: /terms
          - link "Privacy Policy" [ref=e431] [cursor=pointer]:
            - /url: /privacy
  - alert [ref=e432]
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
> 60  |     await page.getByRole("link", { name: "Contact" }).first().click();
      |                                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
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