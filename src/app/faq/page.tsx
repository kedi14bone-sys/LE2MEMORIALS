"use client";

import React, { useState } from "react";

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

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
        
        {/* Title */}
        <div style={{ marginBottom: "var(--space-8)", textAlign: "center" }}>
          <span className="text-overline">Support Hub</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)" }}>Frequently Asked Questions</h1>
          <div className="divider-gold" />
          <p style={{ color: "var(--color-stone)" }}>
            Have questions about ordering, stone finishes, permits, or payment schedules? Find structured answers below.
          </p>
        </div>

        {/* Categories Loop */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
          {categories.map((cat, catIdx) => (
            <div key={catIdx}>
              <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "bold", marginBottom: "var(--space-4)", color: "var(--color-gold)" }}>
                {cat.title}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {cat.questions.map((faq, faqIdx) => {
                  const globalIdx = catIdx * 10 + faqIdx;
                  const isOpen = openIdx === globalIdx;

                  return (
                    <div
                      key={faqIdx}
                      style={{
                        backgroundColor: "var(--color-white)",
                        border: "1px solid var(--color-sand)",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        boxShadow: "var(--shadow-xs)",
                      }}
                    >
                      <button
                        onClick={() => setOpenIdx(isOpen ? null : globalIdx)}
                        style={{
                          width: "100%",
                          padding: "var(--space-4)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        <span style={{ fontWeight: "bold", fontSize: "var(--text-sm)" }}>{faq.q}</span>
                        <span style={{ fontSize: "var(--text-md)", color: "var(--color-gold)" }}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div
                          style={{
                            padding: "0 var(--space-4) var(--space-4) var(--space-4)",
                            fontSize: "var(--text-sm)",
                            color: "var(--color-granite)",
                            lineHeight: "1.6",
                            borderTop: "1px solid var(--color-ivory)",
                            paddingTop: "var(--space-3)",
                          }}
                        >
                          {faq.a}
                        </div>
                      )}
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
