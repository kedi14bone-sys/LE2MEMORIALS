"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

export interface FaqItem {
  id: string;
  category: "Ordering & Lay-by" | "Materials & Granite" | "Installation & Permits" | "Warranty & Aftercare" | "Delivery & Regions";
  q: string;
  a: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-1",
    category: "Ordering & Lay-by",
    q: "What is included in the tombstone price?",
    a: "Our listed prices include the complete granite tombstone structure, standard headstone lettering (engraving up to 100 characters), concrete foundation leveling, professional installation at the cemetery, and an official 10 to 30 year quarry granite warranty.",
  },
  {
    id: "faq-2",
    category: "Ordering & Lay-by",
    q: "How does the 0% interest lay-by plan work?",
    a: "You can lock in any monument's granite block price with a 30% deposit. The remaining balance can be paid over 3 to 9 months interest-free via PayFast, Ozow, Yoco, or EFT. Manufacturing and cemetery installation commence as soon as your balance is cleared.",
  },
  {
    id: "faq-3",
    category: "Ordering & Lay-by",
    q: "Can I manage lay-by payments online?",
    a: "Yes! Our Customer Portal lets you view remaining lay-by balances, pay instalments online via PayFast/Ozow, download official tax receipts, and track your payment progress in real-time.",
  },
  {
    id: "faq-4",
    category: "Materials & Granite",
    q: "What materials do you use for your tombstones?",
    a: "We manufacture exclusively using 100% natural, weather-resistant quarry granite. Options include Rustenburg Grey, Executive Zimbabwe Black, African Red, Belfast Black, and Multi-Colour granite. We never use cheap reconstituted stone or hollow concrete.",
  },
  {
    id: "faq-5",
    category: "Materials & Granite",
    q: "Can I add a custom ceramic photo plaque or laser portrait?",
    a: "Yes! You can customize your monument with A4/A3 ceramic photo plaques, 24k gold leaf lettering inlay, laser-etched portraits, granite flower vases, and hand-carved religious crosses using our online Quote Builder & Designer.",
  },
  {
    id: "faq-6",
    category: "Installation & Permits",
    q: "Do you assist with cemetery permits and municipal letters?",
    a: "Yes. Every cemetery requires municipal approval, grave number verification, and grave permit letters. Our experienced compliance team assists you in completing and submitting these documents directly through our Digital Document Centre.",
  },
  {
    id: "faq-7",
    category: "Installation & Permits",
    q: "How long does manufacturing and installation take?",
    a: "For our Budget Range, production and installation take approximately 14 days from layout approval. Executive and Premium custom double tombstones take 21 to 28 days due to specialized carving, polishing, and architectural detailing.",
  },
  {
    id: "faq-8",
    category: "Warranty & Aftercare",
    q: "What warranty coverage do you provide?",
    a: "Every LE2 Memorial is backed by an official 10-Year Craftsmanship Guarantee covering stone integrity, foundation stability, and weather protection. We also offer annual care subscriptions for granite deep cleaning and gold letter repainting.",
  },
  {
    id: "faq-9",
    category: "Delivery & Regions",
    q: "Which areas in South Africa do you cover?",
    a: "We operate fully equipped installation teams serving Gauteng, KwaZulu-Natal, Limpopo, Mpumalanga, North West, and Free State cemeteries. We also coordinate remote orders for families living abroad.",
  },
];

export default function InteractiveFaq({ limit }: { limit?: number }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [showAll, setShowAll] = useState(false);

  const categories = ["All", "Ordering & Lay-by", "Materials & Granite", "Installation & Permits", "Warranty & Aftercare", "Delivery & Regions"];

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesSearch =
        search.trim() === "" ||
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const displayedFaqs = limit && !showAll ? filteredFaqs.slice(0, limit) : filteredFaqs;

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* Search & Filter Header */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", alignItems: "center" }}>
        {/* Search Input Bar */}
        <div style={{ position: "relative", width: "100%", maxWidth: "600px" }}>
          <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", color: "var(--color-stone)" }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Search questions (e.g. lay-by, granite, cemetery permits, warranty)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
            style={{
              paddingLeft: "44px",
              borderRadius: "var(--radius-full)",
              backgroundColor: "white",
              boxShadow: "var(--shadow-xs)",
              border: "1px solid rgba(0,0,0,0.1)",
              fontSize: "var(--text-sm)",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--color-stone)" }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", justifyContent: "center" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                fontSize: "12px",
                padding: "6px 14px",
                borderRadius: "var(--radius-full)",
                border: selectedCategory === cat ? "1.5px solid var(--color-gold)" : "1px solid rgba(0,0,0,0.08)",
                backgroundColor: selectedCategory === cat ? "var(--color-gold)" : "white",
                color: selectedCategory === cat ? "white" : "var(--color-obsidian)",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 150ms ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion FAQ Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        {displayedFaqs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "var(--space-8)", color: "var(--color-stone)", backgroundColor: "white", borderRadius: "var(--radius-lg)" }}>
            No questions found matching "<strong>{search}</strong>". Try searching for another term or click "All".
          </div>
        ) : (
          displayedFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                style={{
                  backgroundColor: "white",
                  borderRadius: "var(--radius-lg)",
                  border: isOpen ? "1.5px solid var(--color-gold)" : "1px solid rgba(0,0,0,0.06)",
                  boxShadow: isOpen ? "var(--shadow-sm)" : "none",
                  overflow: "hidden",
                  transition: "all 200ms ease",
                }}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  style={{
                    width: "100%",
                    padding: "var(--space-4) var(--space-5)",
                    backgroundColor: "transparent",
                    border: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: "var(--space-3)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span className="badge" style={{ fontSize: "10px", backgroundColor: "var(--color-ivory)", color: "var(--color-obsidian)", flexShrink: 0 }}>
                      {faq.category}
                    </span>
                    <span style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)", fontFamily: "var(--font-display)" }}>
                      {faq.q}
                    </span>
                  </div>
                  <span style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-gold)", transition: "transform 200ms ease", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 var(--space-5) var(--space-5) var(--space-5)", fontSize: "var(--text-sm)", color: "var(--color-stone)", lineHeight: 1.7, borderTop: "1px solid var(--color-ivory)", paddingTop: "var(--space-3)" }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Show All / Expand Button if limited */}
      {limit && filteredFaqs.length > limit && !showAll && (
        <div style={{ textAlign: "center", marginTop: "var(--space-4)" }}>
          <button
            onClick={() => setShowAll(true)}
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: "var(--radius-full)" }}
          >
            View All FAQs ({filteredFaqs.length}) ↓
          </button>
        </div>
      )}

      {/* Bottom CTA Box */}
      <div style={{ textAlign: "center", marginTop: "var(--space-4)", backgroundColor: "var(--color-ivory)", padding: "var(--space-6)", borderRadius: "var(--radius-xl)", maxWidth: "800px", margin: "var(--space-4) auto 0", width: "100%" }}>
        <h4 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)", marginBottom: "4px" }}>
          Have a question not listed here?
        </h4>
        <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginBottom: "var(--space-4)" }}>
          Our team is available 7 days a week to assist your family.
        </p>
        <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/contact" className="btn btn-primary btn-sm">
            Contact Support →
          </Link>
          <a href="https://wa.me/27627336016" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
            WhatsApp Direct
          </a>
        </div>
      </div>
    </div>
  );
}
