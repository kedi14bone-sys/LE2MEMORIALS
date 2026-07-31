# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production-qa.spec.ts >> LE2 Memorials Full Site Production QA Audit >> should verify Mobile Responsiveness
- Location: e2e\production-qa.spec.ts:80:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h1')
Expected: visible
Error: strict mode violation: locator('h1') resolved to 2 elements:
    1) <h1>Our Monument Catalogue</h1> aka getByRole('heading', { name: 'Our Monument Catalogue' })
    2) <h1>Our Monument Catalogue</h1> aka getByText('Our Monument Catalogue').nth(1)

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('h1')
    2 × locator resolved to <h1>Our Monument Catalogue</h1>
      - unexpected value "hidden"

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to main content" [ref=f1e2] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=f1e3]:
    - generic [ref=f1e4]:
      - link [ref=f1e5] [cursor=pointer]:
        - /url: /home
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
        - button "◈ All Monuments (168)" [ref=f1e24] [cursor=pointer]:
          - generic [ref=f1e25]: ◈
          - generic [ref=f1e26]: All Monuments
          - generic [ref=f1e27]: (168)
        - button "✦ Budget Range (89)" [ref=f1e28] [cursor=pointer]:
          - generic [ref=f1e29]: ✦
          - generic [ref=f1e30]: Budget Range
          - generic [ref=f1e31]: (89)
        - button "★ Executive Range (79)" [ref=f1e32] [cursor=pointer]:
          - generic [ref=f1e33]: ★
          - generic [ref=f1e34]: Executive Range
          - generic [ref=f1e35]: (79)
        - button "▲ Single Headstones (110)" [ref=f1e36] [cursor=pointer]:
          - generic [ref=f1e37]: ▲
          - generic [ref=f1e38]: Single Headstones
          - generic [ref=f1e39]: (110)
        - button "◆ Double Memorials (46)" [ref=f1e40] [cursor=pointer]:
          - generic [ref=f1e41]: ◆
          - generic [ref=f1e42]: Double Memorials
          - generic [ref=f1e43]: (46)
        - button "✿ Custom Designs (0)" [ref=f1e44] [cursor=pointer]:
          - generic [ref=f1e45]: ✿
          - generic [ref=f1e46]: Custom Designs
          - generic [ref=f1e47]: (0)
      - generic [ref=f1e50]:
        - generic [ref=f1e51]:
          - generic [ref=f1e52]:
            - text: Showing
            - strong [ref=f1e53]: "168"
            - text: monuments
          - button "Filters" [ref=f1e55] [cursor=pointer]
        - generic [ref=f1e57]:
          - article [ref=f1e58]:
            - generic [ref=f1e59]:
              - img "Horizon Flat Single" [ref=f1e60]
              - generic [ref=f1e61]: Budget
              - button "Save to wishlist" [ref=f1e63] [cursor=pointer]
              - generic [ref=f1e66] [cursor=pointer]: Quick View
            - generic [ref=f1e68]:
              - generic [ref=f1e69]:
                - text: LE2-B001
                - heading "Horizon Flat Single" [level=3] [ref=f1e70]
                - paragraph [ref=f1e71]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=f1e73]
              - generic [ref=f1e74]:
                - generic [ref=f1e75]:
                  - generic [ref=f1e76]: Installed Price
                  - generic [ref=f1e77]: R6 000
                - generic [ref=f1e78]:
                  - link "View Details" [ref=f1e79] [cursor=pointer]:
                    - /url: /catalogue/budget-horizon-flat-single
                  - link "Quote" [ref=f1e80] [cursor=pointer]:
                    - /url: /quote?product=LE2-B001
          - article [ref=f1e81]:
            - generic [ref=f1e82]:
              - img "Prairie Rest Headstone" [ref=f1e83]
              - generic [ref=f1e84]: Budget
              - button "Save to wishlist" [ref=f1e86] [cursor=pointer]
              - generic [ref=f1e89] [cursor=pointer]: Quick View
            - generic [ref=f1e91]:
              - generic [ref=f1e92]:
                - text: LE2-B002
                - heading "Prairie Rest Headstone" [level=3] [ref=f1e93]
                - paragraph [ref=f1e94]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e95]:
                - generic "Rustenburg Grey" [ref=f1e96]
                - generic "Dark Grey" [ref=f1e97]
              - generic [ref=f1e98]:
                - generic [ref=f1e99]:
                  - generic [ref=f1e100]: Installed Price
                  - generic [ref=f1e101]: R6 000
                - generic [ref=f1e102]:
                  - link "View Details" [ref=f1e103] [cursor=pointer]:
                    - /url: /catalogue/budget-prairie-rest-headstone
                  - link "Quote" [ref=f1e104] [cursor=pointer]:
                    - /url: /quote?product=LE2-B002
          - article [ref=f1e105]:
            - generic [ref=f1e106]:
              - img "Valley Tribute Flat" [ref=f1e107]
              - generic [ref=f1e108]: Budget
              - button "Save to wishlist" [ref=f1e110] [cursor=pointer]
              - generic [ref=f1e113] [cursor=pointer]: Quick View
            - generic [ref=f1e115]:
              - generic [ref=f1e116]:
                - text: LE2-B003
                - heading "Valley Tribute Flat" [level=3] [ref=f1e117]
                - paragraph [ref=f1e118]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e119]:
                - generic "Belfast Black" [ref=f1e120]
                - generic "Rustenburg Grey" [ref=f1e121]
              - generic [ref=f1e122]:
                - generic [ref=f1e123]:
                  - generic [ref=f1e124]: Installed Price
                  - generic [ref=f1e125]: R6 000
                - generic [ref=f1e126]:
                  - link "View Details" [ref=f1e127] [cursor=pointer]:
                    - /url: /catalogue/budget-valley-tribute-flat
                  - link "Quote" [ref=f1e128] [cursor=pointer]:
                    - /url: /quote?product=LE2-B003
          - article [ref=f1e129]:
            - generic [ref=f1e130]:
              - img "Serene Slate Flat" [ref=f1e131]
              - generic [ref=f1e132]: Budget
              - button "Save to wishlist" [ref=f1e134] [cursor=pointer]
              - generic [ref=f1e137] [cursor=pointer]: Quick View
            - generic [ref=f1e139]:
              - generic [ref=f1e140]:
                - text: LE2-B004
                - heading "Serene Slate Flat" [level=3] [ref=f1e141]
                - paragraph [ref=f1e142]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e143]:
                - generic "Rustenburg Grey" [ref=f1e144]
                - generic "Rose Pink" [ref=f1e145]
              - generic [ref=f1e146]:
                - generic [ref=f1e147]:
                  - generic [ref=f1e148]: Installed Price
                  - generic [ref=f1e149]: R6 000
                - generic [ref=f1e150]:
                  - link "View Details" [ref=f1e151] [cursor=pointer]:
                    - /url: /catalogue/budget-serene-slate-flat
                  - link "Quote" [ref=f1e152] [cursor=pointer]:
                    - /url: /quote?product=LE2-B004
          - article [ref=f1e153]:
            - generic [ref=f1e154]:
              - img "Dignity Tribute" [ref=f1e155]
              - generic [ref=f1e156]: Budget
              - button "Save to wishlist" [ref=f1e158] [cursor=pointer]
              - generic [ref=f1e161] [cursor=pointer]: Quick View
            - generic [ref=f1e163]:
              - generic [ref=f1e164]:
                - text: LE2-B005
                - heading "Dignity Tribute" [level=3] [ref=f1e165]
                - paragraph [ref=f1e166]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e167]:
                - generic "Rustenburg Grey" [ref=f1e168]
                - generic "Belfast Black" [ref=f1e169]
              - generic [ref=f1e170]:
                - generic [ref=f1e171]:
                  - generic [ref=f1e172]: Installed Price
                  - generic [ref=f1e173]: R7 000
                - generic [ref=f1e174]:
                  - link "View Details" [ref=f1e175] [cursor=pointer]:
                    - /url: /catalogue/budget-dignity-tribute
                  - link "Quote" [ref=f1e176] [cursor=pointer]:
                    - /url: /quote?product=LE2-B005
          - article [ref=f1e177]:
            - generic [ref=f1e178]:
              - img "Rustenburg Classic" [ref=f1e179]
              - generic [ref=f1e180]: Budget
              - button "Save to wishlist" [ref=f1e182] [cursor=pointer]
              - generic [ref=f1e185] [cursor=pointer]: Quick View
            - generic [ref=f1e187]:
              - generic [ref=f1e188]:
                - text: LE2-B006
                - heading "Rustenburg Classic" [level=3] [ref=f1e189]
                - paragraph [ref=f1e190]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=f1e192]
              - generic [ref=f1e193]:
                - generic [ref=f1e194]:
                  - generic [ref=f1e195]: Installed Price
                  - generic [ref=f1e196]: R7 000
                - generic [ref=f1e197]:
                  - link "View Details" [ref=f1e198] [cursor=pointer]:
                    - /url: /catalogue/budget-rustenburg-classic
                  - link "Quote" [ref=f1e199] [cursor=pointer]:
                    - /url: /quote?product=LE2-B006
          - article [ref=f1e200]:
            - generic [ref=f1e201]:
              - img "Heritage Single" [ref=f1e202]
              - generic [ref=f1e203]: Budget
              - button "Save to wishlist" [ref=f1e205] [cursor=pointer]
              - generic [ref=f1e208] [cursor=pointer]: Quick View
            - generic [ref=f1e210]:
              - generic [ref=f1e211]:
                - text: LE2-B007
                - heading "Heritage Single" [level=3] [ref=f1e212]
                - paragraph [ref=f1e213]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e214]:
                - generic "Rustenburg Grey" [ref=f1e215]
                - generic "Dark Grey" [ref=f1e216]
              - generic [ref=f1e217]:
                - generic [ref=f1e218]:
                  - generic [ref=f1e219]: Installed Price
                  - generic [ref=f1e220]: R7 000
                - generic [ref=f1e221]:
                  - link "View Details" [ref=f1e222] [cursor=pointer]:
                    - /url: /catalogue/budget-heritage-single
                  - link "Quote" [ref=f1e223] [cursor=pointer]:
                    - /url: /quote?product=LE2-B007
          - article [ref=f1e224]:
            - generic [ref=f1e225]:
              - img "Stone Peace" [ref=f1e226]
              - generic [ref=f1e227]: Budget
              - button "Save to wishlist" [ref=f1e229] [cursor=pointer]
              - generic [ref=f1e232] [cursor=pointer]: Quick View
            - generic [ref=f1e234]:
              - generic [ref=f1e235]:
                - text: LE2-B008
                - heading "Stone Peace" [level=3] [ref=f1e236]
                - paragraph [ref=f1e237]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e238]:
                - generic "Belfast Black" [ref=f1e239]
                - generic "Rustenburg Grey" [ref=f1e240]
              - generic [ref=f1e241]:
                - generic [ref=f1e242]:
                  - generic [ref=f1e243]: Installed Price
                  - generic [ref=f1e244]: R7 000
                - generic [ref=f1e245]:
                  - link "View Details" [ref=f1e246] [cursor=pointer]:
                    - /url: /catalogue/budget-stone-peace
                  - link "Quote" [ref=f1e247] [cursor=pointer]:
                    - /url: /quote?product=LE2-B008
          - article [ref=f1e248]:
            - generic [ref=f1e249]:
              - img "Dignity Tribute 2" [ref=f1e250]
              - generic [ref=f1e251]: Budget
              - button "Save to wishlist" [ref=f1e253] [cursor=pointer]
              - generic [ref=f1e256] [cursor=pointer]: Quick View
            - generic [ref=f1e258]:
              - generic [ref=f1e259]:
                - text: LE2-B009
                - heading "Dignity Tribute 2" [level=3] [ref=f1e260]
                - paragraph [ref=f1e261]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e262]:
                - generic "Rustenburg Grey" [ref=f1e263]
                - generic "Rose Pink" [ref=f1e264]
              - generic [ref=f1e265]:
                - generic [ref=f1e266]:
                  - generic [ref=f1e267]: Installed Price
                  - generic [ref=f1e268]: R7 000
                - generic [ref=f1e269]:
                  - link "View Details" [ref=f1e270] [cursor=pointer]:
                    - /url: /catalogue/budget-dignity-tribute-2
                  - link "Quote" [ref=f1e271] [cursor=pointer]:
                    - /url: /quote?product=LE2-B009
          - article [ref=f1e272]:
            - generic [ref=f1e273]:
              - img "Rustenburg Classic 2" [ref=f1e274]
              - generic [ref=f1e275]: Budget
              - button "Save to wishlist" [ref=f1e277] [cursor=pointer]
              - generic [ref=f1e280] [cursor=pointer]: Quick View
            - generic [ref=f1e282]:
              - generic [ref=f1e283]:
                - text: LE2-B010
                - heading "Rustenburg Classic 2" [level=3] [ref=f1e284]
                - paragraph [ref=f1e285]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e286]:
                - generic "Rustenburg Grey" [ref=f1e287]
                - generic "Belfast Black" [ref=f1e288]
              - generic [ref=f1e289]:
                - generic [ref=f1e290]:
                  - generic [ref=f1e291]: Installed Price
                  - generic [ref=f1e292]: R7 000
                - generic [ref=f1e293]:
                  - link "View Details" [ref=f1e294] [cursor=pointer]:
                    - /url: /catalogue/budget-rustenburg-classic-2
                  - link "Quote" [ref=f1e295] [cursor=pointer]:
                    - /url: /quote?product=LE2-B010
          - article [ref=f1e296]:
            - generic [ref=f1e297]:
              - img "Heritage Single 2" [ref=f1e298]
              - generic [ref=f1e299]: Budget
              - button "Save to wishlist" [ref=f1e301] [cursor=pointer]
              - generic [ref=f1e304] [cursor=pointer]: Quick View
            - generic [ref=f1e306]:
              - generic [ref=f1e307]:
                - text: LE2-B011
                - heading "Heritage Single 2" [level=3] [ref=f1e308]
                - paragraph [ref=f1e309]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic "Rustenburg Grey" [ref=f1e311]
              - generic [ref=f1e312]:
                - generic [ref=f1e313]:
                  - generic [ref=f1e314]: Installed Price
                  - generic [ref=f1e315]: R7 000
                - generic [ref=f1e316]:
                  - link "View Details" [ref=f1e317] [cursor=pointer]:
                    - /url: /catalogue/budget-heritage-single-2
                  - link "Quote" [ref=f1e318] [cursor=pointer]:
                    - /url: /quote?product=LE2-B011
          - article [ref=f1e319]:
            - generic [ref=f1e320]:
              - img "Stone Peace 2" [ref=f1e321]
              - generic [ref=f1e322]: Budget
              - button "Save to wishlist" [ref=f1e324] [cursor=pointer]
              - generic [ref=f1e327] [cursor=pointer]: Quick View
            - generic [ref=f1e329]:
              - generic [ref=f1e330]:
                - text: LE2-B012
                - heading "Stone Peace 2" [level=3] [ref=f1e331]
                - paragraph [ref=f1e332]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
              - generic [ref=f1e333]:
                - generic "Rustenburg Grey" [ref=f1e334]
                - generic "Dark Grey" [ref=f1e335]
              - generic [ref=f1e336]:
                - generic [ref=f1e337]:
                  - generic [ref=f1e338]: Installed Price
                  - generic [ref=f1e339]: R7 000
                - generic [ref=f1e340]:
                  - link "View Details" [ref=f1e341] [cursor=pointer]:
                    - /url: /catalogue/budget-stone-peace-2
                  - link "Quote" [ref=f1e342] [cursor=pointer]:
                    - /url: /quote?product=LE2-B012
        - generic [ref=f1e343]:
          - button "Previous page" [disabled] [ref=f1e344] [cursor=pointer]: ‹
          - button "1" [ref=f1e345] [cursor=pointer]
          - button "2" [ref=f1e346] [cursor=pointer]
          - generic [ref=f1e347]: …
          - button "14" [ref=f1e348] [cursor=pointer]
          - button "Next page" [ref=f1e349] [cursor=pointer]: ›
  - button "Open AI Assistant" [ref=f1e351] [cursor=pointer]
  - link "Enquire via WhatsApp" [ref=f1e354] [cursor=pointer]:
    - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - contentinfo [ref=f1e357]:
    - generic [ref=f1e358]:
      - generic [ref=f1e359]:
        - generic [ref=f1e360]:
          - img "LE2 Memorials Logo" [ref=f1e362]
          - paragraph [ref=f1e363]: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
          - link "WhatsApp Business" [ref=f1e365] [cursor=pointer]:
            - /url: https://wa.me/27627336016
        - generic [ref=f1e368]:
          - heading "Quick Links" [level=4] [ref=f1e369]
          - list [ref=f1e370]:
            - listitem [ref=f1e371]:
              - link "Browse Catalogue" [ref=f1e372] [cursor=pointer]:
                - /url: /catalogue
            - listitem [ref=f1e373]:
              - link "Budget Monument Range" [ref=f1e374] [cursor=pointer]:
                - /url: /catalogue?range=budget
            - listitem [ref=f1e375]:
              - link "Premium Monument Range" [ref=f1e376] [cursor=pointer]:
                - /url: /catalogue?range=premium
            - listitem [ref=f1e377]:
              - link "Online Quote Builder" [ref=f1e378] [cursor=pointer]:
                - /url: /quote
            - listitem [ref=f1e379]:
              - link "Customer Portal & Order Tracking" [ref=f1e380] [cursor=pointer]:
                - /url: /portal/dashboard
        - generic [ref=f1e381]:
          - heading "Areas We Serve" [level=4] [ref=f1e382]
          - list [ref=f1e383]:
            - listitem [ref=f1e384]: Gauteng (Johannesburg, Pretoria, East Rand)
            - listitem [ref=f1e387]: KwaZulu-Natal (Durban, Pietermaritzburg)
            - listitem [ref=f1e390]: Limpopo (Polokwane, Tzaneen)
            - listitem [ref=f1e393]: Mpumalanga (Nelspruit, Witbank)
            - listitem [ref=f1e396]: North West (Rustenburg, Klerksdorp)
            - listitem [ref=f1e399]: Free State (Bloemfontein, Welkom)
        - generic [ref=f1e402]:
          - heading "Contact Us" [level=4] [ref=f1e403]
          - list [ref=f1e404]:
            - listitem [ref=f1e405]:
              - generic [ref=f1e409]: 12621 Mampho Street,Midrand, South Africa
            - listitem [ref=f1e410]:
              - link "info@le2memorials.co.za" [ref=f1e415] [cursor=pointer]:
                - /url: mailto:info@le2memorials.co.za
            - listitem [ref=f1e416]:
              - link "062 733 6016" [ref=f1e420] [cursor=pointer]:
                - /url: tel:0627336016
      - generic [ref=f1e421]:
        - generic [ref=f1e422]:
          - generic [ref=f1e423]: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved.
          - generic [ref=f1e424]:
            - text: Website designed and developed by
            - link "Awaitsi" [ref=f1e425] [cursor=pointer]:
              - /url: https://www.awaitsi.co.za
          - generic [ref=f1e426]:
            - text: "Contact:"
            - link "065 544 3979" [ref=f1e427] [cursor=pointer]:
              - /url: tel:0655443979
        - generic [ref=f1e428]:
          - generic [ref=f1e429]: "Secured by:"
          - generic [ref=f1e430]:
            - generic [ref=f1e431]: PayFast
            - generic [ref=f1e432]: Ozow
            - generic [ref=f1e433]: Yoco
            - generic [ref=f1e434]: EFT Secure
        - generic [ref=f1e435]:
          - link "Terms & Conditions" [ref=f1e436] [cursor=pointer]:
            - /url: /terms
          - link "Privacy Policy" [ref=f1e437] [cursor=pointer]:
            - /url: /privacy
  - button "Open Next.js Dev Tools" [ref=f1e443] [cursor=pointer]
  - alert [ref=f1e447]
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | const PUBLIC_ROUTES = [
  4   |   { path: "/home", title: "LE2 Memorials" },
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
> 89  |     await expect(page.locator("h1")).toBeVisible();
      |                                      ^ Error: expect(locator).toBeVisible() failed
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
  114 |       await page.goto(route);
  115 |       await expect(page).toHaveURL(/\/portal\/login/);
  116 |     }
  117 |   });
  118 | 
  119 | });
  120 | 
```