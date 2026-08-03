# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production-qa.spec.ts >> LE2 Memorials Full Site Production QA Audit >> should load every public page without console errors or broken resources
- Location: e2e\production-qa.spec.ts:16:7

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to main content" [ref=f1e2] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=f1e3]:
    - generic [ref=f1e4]:
      - link [ref=f1e5] [cursor=pointer]:
        - /url: /
        - img "LE2 Memorials Logo" [ref=f1e6]
      - button "Open menu" [ref=f1e7] [cursor=pointer]
  - main [ref=f1e10]:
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
    - generic [ref=f1e11]:
      - generic [ref=f1e13]:
        - text: Stonemason Showroom
        - heading "Our Monument Catalogue" [level=1] [ref=f1e14]
        - paragraph [ref=f1e15]: Browse 168+ handcrafted granite memorials. Filter by range, colour, or price — and request an instant quote.
        - searchbox "Search by name or code (e.g. BM-01)…" [ref=f1e17]
      - generic [ref=f1e23]:
        - button "◈ All Monuments" [ref=f1e24] [cursor=pointer]:
          - generic [ref=f1e25]: ◈
          - generic [ref=f1e26]: All Monuments
        - button "✦ Budget Range" [ref=f1e27] [cursor=pointer]:
          - generic [ref=f1e28]: ✦
          - generic [ref=f1e29]: Budget Range
        - button "★ Executive Range" [ref=f1e30] [cursor=pointer]:
          - generic [ref=f1e31]: ★
          - generic [ref=f1e32]: Executive Range
        - button "▲ Single Headstones" [ref=f1e33] [cursor=pointer]:
          - generic [ref=f1e34]: ▲
          - generic [ref=f1e35]: Single Headstones
        - button "◆ Double Memorials" [ref=f1e36] [cursor=pointer]:
          - generic [ref=f1e37]: ◆
          - generic [ref=f1e38]: Double Memorials
        - button "✿ Custom Designs" [ref=f1e39] [cursor=pointer]:
          - generic [ref=f1e40]: ✿
          - generic [ref=f1e41]: Custom Designs
      - generic [ref=f1e44]:
        - generic [ref=f1e45]:
          - generic [ref=f1e46]:
            - text: Showing
            - strong [ref=f1e47]: "168"
            - text: monuments
          - button "Filters" [ref=f1e49] [cursor=pointer]
        - generic [ref=f1e51]:
          - article [ref=f1e52]:
            - generic [ref=f1e53]:
              - img "Horizon Flat Single" [ref=f1e54]
              - generic [ref=f1e55]: Budget
              - button "Save to wishlist" [ref=f1e57] [cursor=pointer]
              - generic [ref=f1e60] [cursor=pointer]: Quick View
            - generic [ref=f1e62]:
              - generic [ref=f1e63]:
                - text: LE2-B001
                - heading "Horizon Flat Single" [level=3] [ref=f1e64]
                - paragraph [ref=f1e65]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=f1e67]
              - generic [ref=f1e68]:
                - generic [ref=f1e69]:
                  - generic [ref=f1e70]: Installed Price
                  - generic [ref=f1e71]: R6 000
                - generic [ref=f1e72]:
                  - link "View Details" [ref=f1e73] [cursor=pointer]:
                    - /url: /catalogue/budget-horizon-flat-single
                  - link "Quote" [ref=f1e74] [cursor=pointer]:
                    - /url: /quote?product=LE2-B001
          - article [ref=f1e75]:
            - generic [ref=f1e76]:
              - img "Prairie Rest Headstone" [ref=f1e77]
              - generic [ref=f1e78]: Budget
              - button "Save to wishlist" [ref=f1e80] [cursor=pointer]
              - generic [ref=f1e83] [cursor=pointer]: Quick View
            - generic [ref=f1e85]:
              - generic [ref=f1e86]:
                - text: LE2-B002
                - heading "Prairie Rest Headstone" [level=3] [ref=f1e87]
                - paragraph [ref=f1e88]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e89]:
                - generic "Rustenburg Grey" [ref=f1e90]
                - generic "Dark Grey" [ref=f1e91]
              - generic [ref=f1e92]:
                - generic [ref=f1e93]:
                  - generic [ref=f1e94]: Installed Price
                  - generic [ref=f1e95]: R6 000
                - generic [ref=f1e96]:
                  - link "View Details" [ref=f1e97] [cursor=pointer]:
                    - /url: /catalogue/budget-prairie-rest-headstone
                  - link "Quote" [ref=f1e98] [cursor=pointer]:
                    - /url: /quote?product=LE2-B002
          - article [ref=f1e99]:
            - generic [ref=f1e100]:
              - img "Valley Tribute Flat" [ref=f1e101]
              - generic [ref=f1e102]: Budget
              - button "Save to wishlist" [ref=f1e104] [cursor=pointer]
              - generic [ref=f1e107] [cursor=pointer]: Quick View
            - generic [ref=f1e109]:
              - generic [ref=f1e110]:
                - text: LE2-B003
                - heading "Valley Tribute Flat" [level=3] [ref=f1e111]
                - paragraph [ref=f1e112]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e113]:
                - generic "Belfast Black" [ref=f1e114]
                - generic "Rustenburg Grey" [ref=f1e115]
              - generic [ref=f1e116]:
                - generic [ref=f1e117]:
                  - generic [ref=f1e118]: Installed Price
                  - generic [ref=f1e119]: R6 000
                - generic [ref=f1e120]:
                  - link "View Details" [ref=f1e121] [cursor=pointer]:
                    - /url: /catalogue/budget-valley-tribute-flat
                  - link "Quote" [ref=f1e122] [cursor=pointer]:
                    - /url: /quote?product=LE2-B003
          - article [ref=f1e123]:
            - generic [ref=f1e124]:
              - img "Serene Slate Flat" [ref=f1e125]
              - generic [ref=f1e126]: Budget
              - button "Save to wishlist" [ref=f1e128] [cursor=pointer]
              - generic [ref=f1e131] [cursor=pointer]: Quick View
            - generic [ref=f1e133]:
              - generic [ref=f1e134]:
                - text: LE2-B004
                - heading "Serene Slate Flat" [level=3] [ref=f1e135]
                - paragraph [ref=f1e136]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e137]:
                - generic "Rustenburg Grey" [ref=f1e138]
                - generic "Rose Pink" [ref=f1e139]
              - generic [ref=f1e140]:
                - generic [ref=f1e141]:
                  - generic [ref=f1e142]: Installed Price
                  - generic [ref=f1e143]: R6 000
                - generic [ref=f1e144]:
                  - link "View Details" [ref=f1e145] [cursor=pointer]:
                    - /url: /catalogue/budget-serene-slate-flat
                  - link "Quote" [ref=f1e146] [cursor=pointer]:
                    - /url: /quote?product=LE2-B004
          - article [ref=f1e147]:
            - generic [ref=f1e148]:
              - img "Dignity Tribute" [ref=f1e149]
              - generic [ref=f1e150]: Budget
              - button "Save to wishlist" [ref=f1e152] [cursor=pointer]
              - generic [ref=f1e155] [cursor=pointer]: Quick View
            - generic [ref=f1e157]:
              - generic [ref=f1e158]:
                - text: LE2-B005
                - heading "Dignity Tribute" [level=3] [ref=f1e159]
                - paragraph [ref=f1e160]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e161]:
                - generic "Rustenburg Grey" [ref=f1e162]
                - generic "Belfast Black" [ref=f1e163]
              - generic [ref=f1e164]:
                - generic [ref=f1e165]:
                  - generic [ref=f1e166]: Installed Price
                  - generic [ref=f1e167]: R7 000
                - generic [ref=f1e168]:
                  - link "View Details" [ref=f1e169] [cursor=pointer]:
                    - /url: /catalogue/budget-dignity-tribute
                  - link "Quote" [ref=f1e170] [cursor=pointer]:
                    - /url: /quote?product=LE2-B005
          - article [ref=f1e171]:
            - generic [ref=f1e172]:
              - img "Rustenburg Classic" [ref=f1e173]
              - generic [ref=f1e174]: Budget
              - button "Save to wishlist" [ref=f1e176] [cursor=pointer]
              - generic [ref=f1e179] [cursor=pointer]: Quick View
            - generic [ref=f1e181]:
              - generic [ref=f1e182]:
                - text: LE2-B006
                - heading "Rustenburg Classic" [level=3] [ref=f1e183]
                - paragraph [ref=f1e184]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=f1e186]
              - generic [ref=f1e187]:
                - generic [ref=f1e188]:
                  - generic [ref=f1e189]: Installed Price
                  - generic [ref=f1e190]: R7 000
                - generic [ref=f1e191]:
                  - link "View Details" [ref=f1e192] [cursor=pointer]:
                    - /url: /catalogue/budget-rustenburg-classic
                  - link "Quote" [ref=f1e193] [cursor=pointer]:
                    - /url: /quote?product=LE2-B006
          - article [ref=f1e194]:
            - generic [ref=f1e195]:
              - img "Heritage Single" [ref=f1e196]
              - generic [ref=f1e197]: Budget
              - button "Save to wishlist" [ref=f1e199] [cursor=pointer]
              - generic [ref=f1e202] [cursor=pointer]: Quick View
            - generic [ref=f1e204]:
              - generic [ref=f1e205]:
                - text: LE2-B007
                - heading "Heritage Single" [level=3] [ref=f1e206]
                - paragraph [ref=f1e207]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e208]:
                - generic "Rustenburg Grey" [ref=f1e209]
                - generic "Dark Grey" [ref=f1e210]
              - generic [ref=f1e211]:
                - generic [ref=f1e212]:
                  - generic [ref=f1e213]: Installed Price
                  - generic [ref=f1e214]: R7 000
                - generic [ref=f1e215]:
                  - link "View Details" [ref=f1e216] [cursor=pointer]:
                    - /url: /catalogue/budget-heritage-single
                  - link "Quote" [ref=f1e217] [cursor=pointer]:
                    - /url: /quote?product=LE2-B007
          - article [ref=f1e218]:
            - generic [ref=f1e219]:
              - img "Stone Peace" [ref=f1e220]
              - generic [ref=f1e221]: Budget
              - button "Save to wishlist" [ref=f1e223] [cursor=pointer]
              - generic [ref=f1e226] [cursor=pointer]: Quick View
            - generic [ref=f1e228]:
              - generic [ref=f1e229]:
                - text: LE2-B008
                - heading "Stone Peace" [level=3] [ref=f1e230]
                - paragraph [ref=f1e231]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e232]:
                - generic "Belfast Black" [ref=f1e233]
                - generic "Rustenburg Grey" [ref=f1e234]
              - generic [ref=f1e235]:
                - generic [ref=f1e236]:
                  - generic [ref=f1e237]: Installed Price
                  - generic [ref=f1e238]: R7 000
                - generic [ref=f1e239]:
                  - link "View Details" [ref=f1e240] [cursor=pointer]:
                    - /url: /catalogue/budget-stone-peace
                  - link "Quote" [ref=f1e241] [cursor=pointer]:
                    - /url: /quote?product=LE2-B008
          - article [ref=f1e242]:
            - generic [ref=f1e243]:
              - img "Dignity Tribute 2" [ref=f1e244]
              - generic [ref=f1e245]: Budget
              - button "Save to wishlist" [ref=f1e247] [cursor=pointer]
              - generic [ref=f1e250] [cursor=pointer]: Quick View
            - generic [ref=f1e252]:
              - generic [ref=f1e253]:
                - text: LE2-B009
                - heading "Dignity Tribute 2" [level=3] [ref=f1e254]
                - paragraph [ref=f1e255]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e256]:
                - generic "Rustenburg Grey" [ref=f1e257]
                - generic "Rose Pink" [ref=f1e258]
              - generic [ref=f1e259]:
                - generic [ref=f1e260]:
                  - generic [ref=f1e261]: Installed Price
                  - generic [ref=f1e262]: R7 000
                - generic [ref=f1e263]:
                  - link "View Details" [ref=f1e264] [cursor=pointer]:
                    - /url: /catalogue/budget-dignity-tribute-2
                  - link "Quote" [ref=f1e265] [cursor=pointer]:
                    - /url: /quote?product=LE2-B009
          - article [ref=f1e266]:
            - generic [ref=f1e267]:
              - img "Rustenburg Classic 2" [ref=f1e268]
              - generic [ref=f1e269]: Budget
              - button "Save to wishlist" [ref=f1e271] [cursor=pointer]
              - generic [ref=f1e274] [cursor=pointer]: Quick View
            - generic [ref=f1e276]:
              - generic [ref=f1e277]:
                - text: LE2-B010
                - heading "Rustenburg Classic 2" [level=3] [ref=f1e278]
                - paragraph [ref=f1e279]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e280]:
                - generic "Rustenburg Grey" [ref=f1e281]
                - generic "Belfast Black" [ref=f1e282]
              - generic [ref=f1e283]:
                - generic [ref=f1e284]:
                  - generic [ref=f1e285]: Installed Price
                  - generic [ref=f1e286]: R7 000
                - generic [ref=f1e287]:
                  - link "View Details" [ref=f1e288] [cursor=pointer]:
                    - /url: /catalogue/budget-rustenburg-classic-2
                  - link "Quote" [ref=f1e289] [cursor=pointer]:
                    - /url: /quote?product=LE2-B010
          - article [ref=f1e290]:
            - generic [ref=f1e291]:
              - img "Heritage Single 2" [ref=f1e292]
              - generic [ref=f1e293]: Budget
              - button "Save to wishlist" [ref=f1e295] [cursor=pointer]
              - generic [ref=f1e298] [cursor=pointer]: Quick View
            - generic [ref=f1e300]:
              - generic [ref=f1e301]:
                - text: LE2-B011
                - heading "Heritage Single 2" [level=3] [ref=f1e302]
                - paragraph [ref=f1e303]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=f1e305]
              - generic [ref=f1e306]:
                - generic [ref=f1e307]:
                  - generic [ref=f1e308]: Installed Price
                  - generic [ref=f1e309]: R7 000
                - generic [ref=f1e310]:
                  - link "View Details" [ref=f1e311] [cursor=pointer]:
                    - /url: /catalogue/budget-heritage-single-2
                  - link "Quote" [ref=f1e312] [cursor=pointer]:
                    - /url: /quote?product=LE2-B011
          - article [ref=f1e313]:
            - generic [ref=f1e314]:
              - img "Stone Peace 2" [ref=f1e315]
              - generic [ref=f1e316]: Budget
              - button "Save to wishlist" [ref=f1e318] [cursor=pointer]
              - generic [ref=f1e321] [cursor=pointer]: Quick View
            - generic [ref=f1e323]:
              - generic [ref=f1e324]:
                - text: LE2-B012
                - heading "Stone Peace 2" [level=3] [ref=f1e325]
                - paragraph [ref=f1e326]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e327]:
                - generic "Rustenburg Grey" [ref=f1e328]
                - generic "Dark Grey" [ref=f1e329]
              - generic [ref=f1e330]:
                - generic [ref=f1e331]:
                  - generic [ref=f1e332]: Installed Price
                  - generic [ref=f1e333]: R7 000
                - generic [ref=f1e334]:
                  - link "View Details" [ref=f1e335] [cursor=pointer]:
                    - /url: /catalogue/budget-stone-peace-2
                  - link "Quote" [ref=f1e336] [cursor=pointer]:
                    - /url: /quote?product=LE2-B012
        - generic [ref=f1e337]:
          - button "Previous page" [disabled] [ref=f1e338] [cursor=pointer]: ‹
          - button "1" [ref=f1e339] [cursor=pointer]
          - button "2" [ref=f1e340] [cursor=pointer]
          - generic [ref=f1e341]: …
          - button "14" [ref=f1e342] [cursor=pointer]
          - button "Next page" [ref=f1e343] [cursor=pointer]: ›
  - button "Open AI Assistant" [ref=f1e345] [cursor=pointer]
  - link "Enquire via WhatsApp" [ref=f1e348] [cursor=pointer]:
    - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - contentinfo [ref=f1e351]:
    - generic [ref=f1e352]:
      - generic [ref=f1e353]:
        - generic [ref=f1e354]:
          - img "LE2 Memorials Logo" [ref=f1e356]
          - paragraph [ref=f1e357]: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
          - link "WhatsApp Business" [ref=f1e359] [cursor=pointer]:
            - /url: https://wa.me/27627336016
        - generic [ref=f1e362]:
          - heading "Quick Links" [level=4] [ref=f1e363]
          - list [ref=f1e364]:
            - listitem [ref=f1e365]:
              - link "Browse Catalogue" [ref=f1e366] [cursor=pointer]:
                - /url: /catalogue
            - listitem [ref=f1e367]:
              - link "Budget Monument Range" [ref=f1e368] [cursor=pointer]:
                - /url: /catalogue?range=budget
            - listitem [ref=f1e369]:
              - link "Premium Monument Range" [ref=f1e370] [cursor=pointer]:
                - /url: /catalogue?range=premium
            - listitem [ref=f1e371]:
              - link "Online Quote Builder" [ref=f1e372] [cursor=pointer]:
                - /url: /quote
            - listitem [ref=f1e373]:
              - link "Customer Portal & Order Tracking" [ref=f1e374] [cursor=pointer]:
                - /url: /portal/dashboard
        - generic [ref=f1e375]:
          - heading "Areas We Serve" [level=4] [ref=f1e376]
          - list [ref=f1e377]:
            - listitem [ref=f1e378]: Gauteng (Johannesburg, Pretoria, East Rand)
            - listitem [ref=f1e381]: KwaZulu-Natal (Durban, Pietermaritzburg)
            - listitem [ref=f1e384]: Limpopo (Polokwane, Tzaneen)
            - listitem [ref=f1e387]: Mpumalanga (Nelspruit, Witbank)
            - listitem [ref=f1e390]: North West (Rustenburg, Klerksdorp)
            - listitem [ref=f1e393]: Free State (Bloemfontein, Welkom)
        - generic [ref=f1e396]:
          - heading "Contact Us" [level=4] [ref=f1e397]
          - list [ref=f1e398]:
            - listitem [ref=f1e399]:
              - generic [ref=f1e403]: 12621 Mampho Street,Midrand, South Africa
            - listitem [ref=f1e404]:
              - link "info@le2memorials.co.za" [ref=f1e409] [cursor=pointer]:
                - /url: mailto:info@le2memorials.co.za
            - listitem [ref=f1e410]:
              - link "062 733 6016" [ref=f1e414] [cursor=pointer]:
                - /url: tel:0627336016
      - generic [ref=f1e415]:
        - generic [ref=f1e416]:
          - generic [ref=f1e417]: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved.
          - generic [ref=f1e418]:
            - text: Website designed and developed by
            - link "Awaitsi" [ref=f1e419] [cursor=pointer]:
              - /url: https://www.awaitsi.co.za
          - generic [ref=f1e420]:
            - text: "Contact:"
            - link "065 544 3979" [ref=f1e421] [cursor=pointer]:
              - /url: tel:0655443979
        - generic [ref=f1e422]:
          - generic [ref=f1e423]: "Secured by:"
          - generic [ref=f1e424]:
            - generic [ref=f1e425]: PayFast
            - generic [ref=f1e426]: Ozow
            - generic [ref=f1e427]: Yoco
            - generic [ref=f1e428]: EFT Secure
        - generic [ref=f1e429]:
          - link "Terms & Conditions" [ref=f1e430] [cursor=pointer]:
            - /url: /terms
          - link "Privacy Policy" [ref=f1e431] [cursor=pointer]:
            - /url: /privacy
  - alert [ref=f1e432]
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
> 38  |         expect(naturalWidth).toBeGreaterThan(0);
      |                              ^ Error: expect(received).toBeGreaterThan(expected)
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