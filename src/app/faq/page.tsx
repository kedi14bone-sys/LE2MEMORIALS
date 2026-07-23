"use client";

import React, { useState } from "react";

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0); // Default first item open

  const categories = [
    {
      title: "Ordering & Lay-by Plans",
      questions: [
        {
          q: "What is your interest-free lay-by policy?",
          a: "You can purchase any tombstone model and pay off the cost over 3 to 9 months interest-free. We require a 30% deposit to lock in the granite block price. Once the final balance is cleared, we schedule headstone cutting and cemetery installation.",
        },
        {
          q: "Can I make payment changes during my lay-by term?",
          a: "Yes. You can manage and pay installments through our Customer Portal using PayFast or Ozow, or upload manual EFT proofs. If you need to skip a month, please notify your assigned administrator to request a grace extension.",
        },
      ],
    },
    {
      title: "Materials & Customization",
      questions: [
        {
          q: "Do you use real granite or concrete blends?",
          a: "All LE2 Memorials monuments are manufactured from premium, quarry-grade natural stone (primarily Zimbabwe Black, African Red, and local Rustenburg Grey granite). We do not manufacture synthetic or reconstituted stone headstones.",
        },
        {
          q: "Can I add custom artwork or a photo of the deceased?",
          a: "Yes. We offer high-quality ceramic portrait inserts, custom laser photo etchings, and hand-carved relief art (crosses, books, flowers) which can be selected during the Quote Builder configuration process.",
        },
      ],
    },
    {
      title: "Installation & Cemetery Regulations",
      questions: [
        {
          q: "What cemetery permits do I need?",
          a: "Each cemetery requires a municipal permit containing the exact grave number, dimension parameters, and municipal fee payment confirmations. Our team helps compile these documents for submission.",
        },
        {
          q: "Is foundation leveling included in the pricing?",
          a: "Yes. All our base prices include professional site preparation, laying standard reinforced concrete foundation bases, and leveling to prevent structural shifting over time.",
        },
      ],
    },
  ];

  return (
    <div style={{ backgroundColor: "var(--color-ivory)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container container-narrow">
        
        {/* Header */}
        <div style={{ marginBottom: "var(--space-10)", textAlign: "center" }}>
          <span className="text-overline">Support Hub</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", marginTop: "var(--space-2)" }}>
            Frequently Asked Questions
          </h1>
          <div className="divider-gold" style={{ margin: "var(--space-4) auto" }} />
          <p style={{ color: "var(--color-stone)", maxWidth: "600px", margin: "0 auto" }}>
            Have questions about ordering, stone finishes, permits, or payment schedules? Find clear answers below.
          </p>
        </div>

        {/* Categories Loop */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
          {categories.map((cat, catIdx) => (
            <div key={catIdx}>
              <h3
                style={{
                  fontSize: "var(--text-lg)",
                  fontWeight: "var(--weight-bold)",
                  marginBottom: "var(--space-4)",
                  color: "var(--color-gold)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-2)",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-gold)",
                  }}
                />
                {cat.title}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {cat.questions.map((faq, faqIdx) => {
                  const globalIdx = catIdx * 10 + faqIdx;
                  const isOpen = openIdx === globalIdx;

                  return (
                    <div
                      key={faqIdx}
                      className={`accordion-item ${isOpen ? "is-open" : ""}`}
                    >
                      <button
                        className="accordion-trigger"
                        onClick={() => setOpenIdx(isOpen ? null : globalIdx)}
                        aria-expanded={isOpen}
                      >
                        <span style={{ fontWeight: "var(--weight-semibold)", fontSize: "var(--text-base)" }}>
                          {faq.q}
                        </span>
                        <div className="accordion-icon">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </div>
                      </button>

                      <div className="accordion-body-wrapper">
                        <div className="accordion-body-inner">
                          <div className="accordion-content">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
