# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production-qa.spec.ts >> LE2 Memorials Full Site Production QA Audit >> should load every public page without console errors or broken resources
- Location: e2e\production-qa.spec.ts:16:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.evaluate: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('img').nth(8)
    - locator resolved to visible <img loading="lazy" decoding="async" data-nimg="fill" alt="Stone Peace" src="/images/BUDGET/7k/7K(3).png"/>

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
      - navigation [ref=f1e7]:
        - link "Home" [ref=f1e8] [cursor=pointer]:
          - /url: /
        - link "About" [ref=f1e9] [cursor=pointer]:
          - /url: /about
        - link "Catalogue" [ref=f1e10] [cursor=pointer]:
          - /url: /catalogue
        - link "Portal" [ref=f1e11] [cursor=pointer]:
          - /url: /portal/dashboard
        - link "Contact" [ref=f1e12] [cursor=pointer]:
          - /url: /contact
        - generic [ref=f1e13]:
          - link "Facebook" [ref=f1e14] [cursor=pointer]:
            - /url: https://www.facebook.com/profile.php?id=100065134593243
          - link "TikTok" [ref=f1e17] [cursor=pointer]:
            - /url: https://www.tiktok.com/@le2memorials
        - link "Request Quote" [ref=f1e20] [cursor=pointer]:
          - /url: /quote
  - main [ref=f1e21]:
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
    - generic [ref=f1e22]:
      - generic [ref=f1e24]:
        - text: Stonemason Showroom
        - heading "Our Monument Catalogue" [level=1] [ref=f1e25]
        - paragraph [ref=f1e26]: Browse 168+ handcrafted granite memorials. Filter by range, colour, or price — and request an instant quote.
        - searchbox "Search by name or code (e.g. BM-01)…" [ref=f1e28]
      - generic [ref=f1e34]:
        - button "◈ All Monuments (168)" [ref=f1e35] [cursor=pointer]:
          - generic [ref=f1e36]: ◈
          - generic [ref=f1e37]: All Monuments
          - generic [ref=f1e38]: (168)
        - button "✦ Budget Range (89)" [ref=f1e39] [cursor=pointer]:
          - generic [ref=f1e40]: ✦
          - generic [ref=f1e41]: Budget Range
          - generic [ref=f1e42]: (89)
        - button "★ Executive Range (79)" [ref=f1e43] [cursor=pointer]:
          - generic [ref=f1e44]: ★
          - generic [ref=f1e45]: Executive Range
          - generic [ref=f1e46]: (79)
        - button "▲ Single Headstones (110)" [ref=f1e47] [cursor=pointer]:
          - generic [ref=f1e48]: ▲
          - generic [ref=f1e49]: Single Headstones
          - generic [ref=f1e50]: (110)
        - button "◆ Double Memorials (46)" [ref=f1e51] [cursor=pointer]:
          - generic [ref=f1e52]: ◆
          - generic [ref=f1e53]: Double Memorials
          - generic [ref=f1e54]: (46)
        - button "✿ Custom Designs (0)" [ref=f1e55] [cursor=pointer]:
          - generic [ref=f1e56]: ✿
          - generic [ref=f1e57]: Custom Designs
          - generic [ref=f1e58]: (0)
      - generic [ref=f1e60]:
        - complementary [ref=f1e61]:
          - generic [ref=f1e62]:
            - heading "Filters" [level=3] [ref=f1e64]
            - generic [ref=f1e65]:
              - generic [ref=f1e66]:
                - generic [ref=f1e67]: Max Price
                - generic [ref=f1e68]: R 100,000
              - slider [ref=f1e69]: "100000"
              - generic [ref=f1e70]:
                - generic [ref=f1e71]: R 5,000
                - generic [ref=f1e72]: R 100,000
            - generic [ref=f1e73]:
              - generic [ref=f1e74]: Granite Colour
              - combobox [ref=f1e75]:
                - option "All Colours" [selected]
                - option "Rustenburg Grey"
                - option "Dark Grey"
                - option "Belfast Black"
                - option "Rose Pink"
                - option "Zimbabwe Black"
                - option "African Red"
                - option "Capricorn Gold"
                - option "Paradiso"
            - generic [ref=f1e76]:
              - generic [ref=f1e77]: Sort By
              - combobox [ref=f1e78]:
                - option "Popularity" [selected]
                - 'option "Price: Low → High"'
                - 'option "Price: High → Low"'
                - option "Name A–Z"
        - generic [ref=f1e79]:
          - generic [ref=f1e81]:
            - text: Showing
            - strong [ref=f1e82]: "168"
            - text: monuments
          - generic [ref=f1e83]:
            - article [ref=f1e84]:
              - generic [ref=f1e85]:
                - img "Horizon Flat Single" [ref=f1e86]
                - generic [ref=f1e87]: Budget
                - button "Save to wishlist" [ref=f1e89] [cursor=pointer]
                - generic [ref=f1e92] [cursor=pointer]: Quick View
              - generic [ref=f1e94]:
                - generic [ref=f1e95]:
                  - text: LE2-B001
                  - heading "Horizon Flat Single" [level=3] [ref=f1e96]
                  - paragraph [ref=f1e97]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic "Rustenburg Grey" [ref=f1e99]
                - generic [ref=f1e100]:
                  - generic [ref=f1e101]:
                    - generic [ref=f1e102]: Installed Price
                    - generic [ref=f1e103]: R6 000
                  - generic [ref=f1e104]:
                    - link "View Details" [ref=f1e105] [cursor=pointer]:
                      - /url: /catalogue/budget-horizon-flat-single
                    - link "Quote" [ref=f1e106] [cursor=pointer]:
                      - /url: /quote?product=LE2-B001
            - article [ref=f1e107]:
              - generic [ref=f1e108]:
                - img "Prairie Rest Headstone" [ref=f1e109]
                - generic [ref=f1e110]: Budget
                - button "Save to wishlist" [ref=f1e112] [cursor=pointer]
                - generic [ref=f1e115] [cursor=pointer]: Quick View
              - generic [ref=f1e117]:
                - generic [ref=f1e118]:
                  - text: LE2-B002
                  - heading "Prairie Rest Headstone" [level=3] [ref=f1e119]
                  - paragraph [ref=f1e120]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e121]:
                  - generic "Rustenburg Grey" [ref=f1e122]
                  - generic "Dark Grey" [ref=f1e123]
                - generic [ref=f1e124]:
                  - generic [ref=f1e125]:
                    - generic [ref=f1e126]: Installed Price
                    - generic [ref=f1e127]: R6 000
                  - generic [ref=f1e128]:
                    - link "View Details" [ref=f1e129] [cursor=pointer]:
                      - /url: /catalogue/budget-prairie-rest-headstone
                    - link "Quote" [ref=f1e130] [cursor=pointer]:
                      - /url: /quote?product=LE2-B002
            - article [ref=f1e131]:
              - generic [ref=f1e132]:
                - img "Valley Tribute Flat" [ref=f1e133]
                - generic [ref=f1e134]: Budget
                - button "Save to wishlist" [ref=f1e136] [cursor=pointer]
                - generic [ref=f1e139] [cursor=pointer]: Quick View
              - generic [ref=f1e141]:
                - generic [ref=f1e142]:
                  - text: LE2-B003
                  - heading "Valley Tribute Flat" [level=3] [ref=f1e143]
                  - paragraph [ref=f1e144]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e145]:
                  - generic "Belfast Black" [ref=f1e146]
                  - generic "Rustenburg Grey" [ref=f1e147]
                - generic [ref=f1e148]:
                  - generic [ref=f1e149]:
                    - generic [ref=f1e150]: Installed Price
                    - generic [ref=f1e151]: R6 000
                  - generic [ref=f1e152]:
                    - link "View Details" [ref=f1e153] [cursor=pointer]:
                      - /url: /catalogue/budget-valley-tribute-flat
                    - link "Quote" [ref=f1e154] [cursor=pointer]:
                      - /url: /quote?product=LE2-B003
            - article [ref=f1e155]:
              - generic [ref=f1e156]:
                - img "Serene Slate Flat" [ref=f1e157]
                - generic [ref=f1e158]: Budget
                - button "Save to wishlist" [ref=f1e160] [cursor=pointer]
                - generic [ref=f1e163] [cursor=pointer]: Quick View
              - generic [ref=f1e165]:
                - generic [ref=f1e166]:
                  - text: LE2-B004
                  - heading "Serene Slate Flat" [level=3] [ref=f1e167]
                  - paragraph [ref=f1e168]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R6 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e169]:
                  - generic "Rustenburg Grey" [ref=f1e170]
                  - generic "Rose Pink" [ref=f1e171]
                - generic [ref=f1e172]:
                  - generic [ref=f1e173]:
                    - generic [ref=f1e174]: Installed Price
                    - generic [ref=f1e175]: R6 000
                  - generic [ref=f1e176]:
                    - link "View Details" [ref=f1e177] [cursor=pointer]:
                      - /url: /catalogue/budget-serene-slate-flat
                    - link "Quote" [ref=f1e178] [cursor=pointer]:
                      - /url: /quote?product=LE2-B004
            - article [ref=f1e179]:
              - generic [ref=f1e180]:
                - img "Dignity Tribute" [ref=f1e181]
                - generic [ref=f1e182]: Budget
                - button "Save to wishlist" [ref=f1e184] [cursor=pointer]
                - generic [ref=f1e187] [cursor=pointer]: Quick View
              - generic [ref=f1e189]:
                - generic [ref=f1e190]:
                  - text: LE2-B005
                  - heading "Dignity Tribute" [level=3] [ref=f1e191]
                  - paragraph [ref=f1e192]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e193]:
                  - generic "Rustenburg Grey" [ref=f1e194]
                  - generic "Belfast Black" [ref=f1e195]
                - generic [ref=f1e196]:
                  - generic [ref=f1e197]:
                    - generic [ref=f1e198]: Installed Price
                    - generic [ref=f1e199]: R7 000
                  - generic [ref=f1e200]:
                    - link "View Details" [ref=f1e201] [cursor=pointer]:
                      - /url: /catalogue/budget-dignity-tribute
                    - link "Quote" [ref=f1e202] [cursor=pointer]:
                      - /url: /quote?product=LE2-B005
            - article [ref=f1e203]:
              - generic [ref=f1e204]:
                - img "Rustenburg Classic" [ref=f1e205]
                - generic [ref=f1e206]: Budget
                - button "Save to wishlist" [ref=f1e208] [cursor=pointer]
                - generic [ref=f1e211] [cursor=pointer]: Quick View
              - generic [ref=f1e213]:
                - generic [ref=f1e214]:
                  - text: LE2-B006
                  - heading "Rustenburg Classic" [level=3] [ref=f1e215]
                  - paragraph [ref=f1e216]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic "Rustenburg Grey" [ref=f1e218]
                - generic [ref=f1e219]:
                  - generic [ref=f1e220]:
                    - generic [ref=f1e221]: Installed Price
                    - generic [ref=f1e222]: R7 000
                  - generic [ref=f1e223]:
                    - link "View Details" [ref=f1e224] [cursor=pointer]:
                      - /url: /catalogue/budget-rustenburg-classic
                    - link "Quote" [ref=f1e225] [cursor=pointer]:
                      - /url: /quote?product=LE2-B006
            - article [ref=f1e226]:
              - generic [ref=f1e227]:
                - img "Heritage Single" [ref=f1e228]
                - generic [ref=f1e229]: Budget
                - button "Save to wishlist" [ref=f1e231] [cursor=pointer]
                - generic [ref=f1e234] [cursor=pointer]: Quick View
              - generic [ref=f1e236]:
                - generic [ref=f1e237]:
                  - text: LE2-B007
                  - heading "Heritage Single" [level=3] [ref=f1e238]
                  - paragraph [ref=f1e239]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e240]:
                  - generic "Rustenburg Grey" [ref=f1e241]
                  - generic "Dark Grey" [ref=f1e242]
                - generic [ref=f1e243]:
                  - generic [ref=f1e244]:
                    - generic [ref=f1e245]: Installed Price
                    - generic [ref=f1e246]: R7 000
                  - generic [ref=f1e247]:
                    - link "View Details" [ref=f1e248] [cursor=pointer]:
                      - /url: /catalogue/budget-heritage-single
                    - link "Quote" [ref=f1e249] [cursor=pointer]:
                      - /url: /quote?product=LE2-B007
            - article [ref=f1e250]:
              - generic [ref=f1e251]:
                - img "Stone Peace" [ref=f1e252]
                - generic [ref=f1e253]: Budget
                - button "Save to wishlist" [ref=f1e255] [cursor=pointer]
                - generic [ref=f1e258] [cursor=pointer]: Quick View
              - generic [ref=f1e260]:
                - generic [ref=f1e261]:
                  - text: LE2-B008
                  - heading "Stone Peace" [level=3] [ref=f1e262]
                  - paragraph [ref=f1e263]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Belfast Black granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e264]:
                  - generic "Belfast Black" [ref=f1e265]
                  - generic "Rustenburg Grey" [ref=f1e266]
                - generic [ref=f1e267]:
                  - generic [ref=f1e268]:
                    - generic [ref=f1e269]: Installed Price
                    - generic [ref=f1e270]: R7 000
                  - generic [ref=f1e271]:
                    - link "View Details" [ref=f1e272] [cursor=pointer]:
                      - /url: /catalogue/budget-stone-peace
                    - link "Quote" [ref=f1e273] [cursor=pointer]:
                      - /url: /quote?product=LE2-B008
            - article [ref=f1e274]:
              - generic [ref=f1e275]:
                - img "Dignity Tribute 2" [ref=f1e276]
                - generic [ref=f1e277]: Budget
                - button "Save to wishlist" [ref=f1e279] [cursor=pointer]
                - generic [ref=f1e282] [cursor=pointer]: Quick View
              - generic [ref=f1e284]:
                - generic [ref=f1e285]:
                  - text: LE2-B009
                  - heading "Dignity Tribute 2" [level=3] [ref=f1e286]
                  - paragraph [ref=f1e287]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e288]:
                  - generic "Rustenburg Grey" [ref=f1e289]
                  - generic "Rose Pink" [ref=f1e290]
                - generic [ref=f1e291]:
                  - generic [ref=f1e292]:
                    - generic [ref=f1e293]: Installed Price
                    - generic [ref=f1e294]: R7 000
                  - generic [ref=f1e295]:
                    - link "View Details" [ref=f1e296] [cursor=pointer]:
                      - /url: /catalogue/budget-dignity-tribute-2
                    - link "Quote" [ref=f1e297] [cursor=pointer]:
                      - /url: /quote?product=LE2-B009
            - article [ref=f1e298]:
              - generic [ref=f1e299]:
                - img "Rustenburg Classic 2" [ref=f1e300]
                - generic [ref=f1e301]: Budget
                - button "Save to wishlist" [ref=f1e303] [cursor=pointer]
                - generic [ref=f1e306] [cursor=pointer]: Quick View
              - generic [ref=f1e308]:
                - generic [ref=f1e309]:
                  - text: LE2-B010
                  - heading "Rustenburg Classic 2" [level=3] [ref=f1e310]
                  - paragraph [ref=f1e311]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e312]:
                  - generic "Rustenburg Grey" [ref=f1e313]
                  - generic "Belfast Black" [ref=f1e314]
                - generic [ref=f1e315]:
                  - generic [ref=f1e316]:
                    - generic [ref=f1e317]: Installed Price
                    - generic [ref=f1e318]: R7 000
                  - generic [ref=f1e319]:
                    - link "View Details" [ref=f1e320] [cursor=pointer]:
                      - /url: /catalogue/budget-rustenburg-classic-2
                    - link "Quote" [ref=f1e321] [cursor=pointer]:
                      - /url: /quote?product=LE2-B010
            - article [ref=f1e322]:
              - generic [ref=f1e323]:
                - img "Heritage Single 2" [ref=f1e324]
                - generic [ref=f1e325]: Budget
                - button "Save to wishlist" [ref=f1e327] [cursor=pointer]
                - generic [ref=f1e330] [cursor=pointer]: Quick View
              - generic [ref=f1e332]:
                - generic [ref=f1e333]:
                  - text: LE2-B011
                  - heading "Heritage Single 2" [level=3] [ref=f1e334]
                  - paragraph [ref=f1e335]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic "Rustenburg Grey" [ref=f1e337]
                - generic [ref=f1e338]:
                  - generic [ref=f1e339]:
                    - generic [ref=f1e340]: Installed Price
                    - generic [ref=f1e341]: R7 000
                  - generic [ref=f1e342]:
                    - link "View Details" [ref=f1e343] [cursor=pointer]:
                      - /url: /catalogue/budget-heritage-single-2
                    - link "Quote" [ref=f1e344] [cursor=pointer]:
                      - /url: /quote?product=LE2-B011
            - article [ref=f1e345]:
              - generic [ref=f1e346]:
                - img "Stone Peace 2" [ref=f1e347]
                - generic [ref=f1e348]: Budget
                - button "Save to wishlist" [ref=f1e350] [cursor=pointer]
                - generic [ref=f1e353] [cursor=pointer]: Quick View
              - generic [ref=f1e355]:
                - generic [ref=f1e356]:
                  - text: LE2-B012
                  - heading "Stone Peace 2" [level=3] [ref=f1e357]
                  - paragraph [ref=f1e358]: A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R7 000. Made from premium Rustenburg Grey granite, polished to a mirror shine with clean edges and a dignified presence.
                - generic [ref=f1e359]:
                  - generic "Rustenburg Grey" [ref=f1e360]
                  - generic "Dark Grey" [ref=f1e361]
                - generic [ref=f1e362]:
                  - generic [ref=f1e363]:
                    - generic [ref=f1e364]: Installed Price
                    - generic [ref=f1e365]: R7 000
                  - generic [ref=f1e366]:
                    - link "View Details" [ref=f1e367] [cursor=pointer]:
                      - /url: /catalogue/budget-stone-peace-2
                    - link "Quote" [ref=f1e368] [cursor=pointer]:
                      - /url: /quote?product=LE2-B012
          - generic [ref=f1e369]:
            - button "Previous page" [disabled] [ref=f1e370] [cursor=pointer]: ‹
            - button "1" [ref=f1e371] [cursor=pointer]
            - button "2" [ref=f1e372] [cursor=pointer]
            - generic [ref=f1e373]: …
            - button "14" [ref=f1e374] [cursor=pointer]
            - button "Next page" [ref=f1e375] [cursor=pointer]: ›
  - button "Open AI Assistant" [ref=f1e377] [cursor=pointer]
  - link "Enquire via WhatsApp" [ref=f1e380] [cursor=pointer]:
    - /url: https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments.
  - contentinfo [ref=f1e383]:
    - generic [ref=f1e384]:
      - generic [ref=f1e385]:
        - generic [ref=f1e386]:
          - img "LE2 Memorials Logo" [ref=f1e388]
          - paragraph [ref=f1e389]: Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
          - link "WhatsApp Business" [ref=f1e391] [cursor=pointer]:
            - /url: https://wa.me/27627336016
        - generic [ref=f1e394]:
          - heading "Quick Links" [level=4] [ref=f1e395]
          - list [ref=f1e396]:
            - listitem [ref=f1e397]:
              - link "Browse Catalogue" [ref=f1e398] [cursor=pointer]:
                - /url: /catalogue
            - listitem [ref=f1e399]:
              - link "Budget Monument Range" [ref=f1e400] [cursor=pointer]:
                - /url: /catalogue?range=budget
            - listitem [ref=f1e401]:
              - link "Premium Monument Range" [ref=f1e402] [cursor=pointer]:
                - /url: /catalogue?range=premium
            - listitem [ref=f1e403]:
              - link "Online Quote Builder" [ref=f1e404] [cursor=pointer]:
                - /url: /quote
            - listitem [ref=f1e405]:
              - link "Customer Portal & Order Tracking" [ref=f1e406] [cursor=pointer]:
                - /url: /portal/dashboard
        - generic [ref=f1e407]:
          - heading "Areas We Serve" [level=4] [ref=f1e408]
          - list [ref=f1e409]:
            - listitem [ref=f1e410]: Gauteng (Johannesburg, Pretoria, East Rand)
            - listitem [ref=f1e413]: KwaZulu-Natal (Durban, Pietermaritzburg)
            - listitem [ref=f1e416]: Limpopo (Polokwane, Tzaneen)
            - listitem [ref=f1e419]: Mpumalanga (Nelspruit, Witbank)
            - listitem [ref=f1e422]: North West (Rustenburg, Klerksdorp)
            - listitem [ref=f1e425]: Free State (Bloemfontein, Welkom)
        - generic [ref=f1e428]:
          - heading "Contact Us" [level=4] [ref=f1e429]
          - list [ref=f1e430]:
            - listitem [ref=f1e431]:
              - generic [ref=f1e435]: 12621 Mampho Street,Midrand, South Africa
            - listitem [ref=f1e436]:
              - link "info@le2memorials.co.za" [ref=f1e441] [cursor=pointer]:
                - /url: mailto:info@le2memorials.co.za
            - listitem [ref=f1e442]:
              - link "062 733 6016" [ref=f1e446] [cursor=pointer]:
                - /url: tel:0627336016
      - generic [ref=f1e447]:
        - generic [ref=f1e448]:
          - generic [ref=f1e449]: © 2026 LE2 Memorials (Pty) Ltd. All Rights Reserved.
          - generic [ref=f1e450]:
            - text: Website designed and developed by
            - link "Awaitsi" [ref=f1e451] [cursor=pointer]:
              - /url: https://www.awaitsi.co.za
          - generic [ref=f1e452]:
            - text: "Contact:"
            - link "065 544 3979" [ref=f1e453] [cursor=pointer]:
              - /url: tel:0655443979
        - generic [ref=f1e454]:
          - generic [ref=f1e455]: "Secured by:"
          - generic [ref=f1e456]:
            - generic [ref=f1e457]: PayFast
            - generic [ref=f1e458]: Ozow
            - generic [ref=f1e459]: Yoco
            - generic [ref=f1e460]: EFT Secure
        - generic [ref=f1e461]:
          - link "Terms & Conditions" [ref=f1e462] [cursor=pointer]:
            - /url: /terms
          - link "Privacy Policy" [ref=f1e463] [cursor=pointer]:
            - /url: /privacy
  - alert [ref=f1e464]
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
> 37  |         const naturalWidth = await img.evaluate((node: HTMLImageElement) => node.naturalWidth);
      |                                        ^ Error: locator.evaluate: Test timeout of 30000ms exceeded.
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