"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePortal } from "@/context/PortalContext";
import { Quote } from "@/data/portalData";

export default function QuotesManagementPage() {
  const { quotes, acceptQuote } = usePortal();
  const router = useRouter();

  const [selectedQuotesForCompare, setSelectedQuotesForCompare] = useState<string[]>([]);
  const [activeQuoteModal, setActiveQuoteModal] = useState<Quote | null>(null);

  const toggleCompare = (id: string) => {
    setSelectedQuotesForCompare((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const comparedQuotesList = quotes.filter((q) => selectedQuotesForCompare.includes(q.id));

  const handleAcceptAndDeposit = (quoteId: string) => {
    acceptQuote(quoteId);
    alert(`Quotation ${quoteId} Accepted!\n\nRedirecting to Lay-by & Payment Portal to process your deposit.`);
    router.push("/portal/payments");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Estimates & Drafts</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Quotation Enquiries & Comparisons
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Review saved estimates, request official price adjustments from estimators, or compare monument options side-by-side.
            </p>
          </div>

          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <Link href="/portal/designer" className="btn btn-primary btn-sm">
              + New Quote Build
            </Link>
          </div>
        </div>
      </div>

      {/* QUOTES LIST */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-4)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)" }}>
            Your Quotation History ({quotes.length})
          </h2>
          {selectedQuotesForCompare.length > 0 && (
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-gold)", fontWeight: 700 }}>
              {selectedQuotesForCompare.length} selected for comparison
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          {quotes.map((q) => {
            const isSelected = selectedQuotesForCompare.includes(q.id);
            return (
              <div
                key={q.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "var(--space-4) var(--space-5)",
                  backgroundColor: "var(--color-ivory)",
                  borderRadius: "var(--radius-lg)",
                  border: isSelected ? "2px solid var(--color-gold)" : "1px solid transparent",
                  flexWrap: "wrap",
                  gap: "var(--space-3)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleCompare(q.id)}
                    style={{ width: "18px", height: "18px", accentColor: "var(--color-gold)", cursor: "pointer" }}
                  />
                  <div style={{ position: "relative", width: "60px", height: "60px", borderRadius: "var(--radius-md)", overflow: "hidden", backgroundColor: "white", flexShrink: 0 }}>
                    <Image src={q.imageUrl} alt={q.product} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)" }}>{q.product} ({q.code})</div>
                    <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "2px" }}>Ref: {q.id} · Created: {q.date}</div>
                    <div style={{ fontSize: "11px", color: "var(--color-stone)", marginTop: "2px" }}>{q.notes}</div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--color-gold)" }}>
                      R {q.amount.toLocaleString()}
                    </div>
                    <span
                      className="badge"
                      style={{
                        fontSize: "10px",
                        backgroundColor: q.status === "Quoted" ? "var(--color-warning-light)" : q.status === "Accepted" || q.status === "In Production" ? "var(--color-success-light)" : "rgba(0,0,0,0.06)",
                        color: q.status === "Quoted" ? "var(--color-warning)" : q.status === "Accepted" || q.status === "In Production" ? "var(--color-success)" : "var(--color-stone)",
                      }}
                    >
                      {q.status}
                    </span>
                  </div>

                  <button onClick={() => setActiveQuoteModal(q)} className="btn btn-secondary btn-sm" style={{ fontSize: "11px" }}>
                    View Breakup PDF
                  </button>

                  {q.status === "Quoted" && (
                    <button
                      onClick={() => handleAcceptAndDeposit(q.id)}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: "11px" }}
                    >
                      Accept & Deposit
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* COMPARISON TOOL (IF SELECTED) */}
      {comparedQuotesList.length > 0 && (
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-4)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)" }}>
              Side-by-Side Monument Comparison
            </h3>
            <button onClick={() => setSelectedQuotesForCompare([])} style={{ background: "none", border: "none", color: "var(--color-stone)", fontSize: "12px", cursor: "pointer" }}>
              Clear Comparison ✕
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: `repeat(${comparedQuotesList.length}, 1fr)`, gap: "var(--space-4)" }}>
            {comparedQuotesList.map((q) => (
              <div key={q.id} style={{ backgroundColor: "var(--color-ivory)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)" }}>
                <div style={{ position: "relative", width: "100%", height: "140px", borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: "var(--space-3)" }}>
                  <Image src={q.imageUrl} alt={q.product} fill style={{ objectFit: "cover" }} />
                </div>
                <h4 style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)" }}>{q.product}</h4>
                <div style={{ fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--color-gold)", margin: "4px 0" }}>
                  R {q.amount.toLocaleString()}
                </div>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.4 }}>{q.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QUOTE BREAKDOWN MODAL */}
      {activeQuoteModal && (
        <div
          onClick={() => setActiveQuoteModal(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(4px)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "var(--space-4)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--color-white)",
              borderRadius: "var(--radius-xl)",
              maxWidth: "600px",
              width: "100%",
              padding: "var(--space-6)",
              boxShadow: "var(--shadow-2xl)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setActiveQuoteModal(null)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}
            >
              ✕
            </button>

            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Official Estimate</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginTop: "4px" }}>
              {activeQuoteModal.product} ({activeQuoteModal.id})
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", margin: "var(--space-4) 0", fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Quarry Granite Base:</span><strong>R {Math.round(activeQuoteModal.amount * 0.65).toLocaleString()}</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Custom Gold Lettering Engraving:</span><strong>R {Math.round(activeQuoteModal.amount * 0.15).toLocaleString()}</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Cemetery Foundation & Transport:</span><strong>R {Math.round(activeQuoteModal.amount * 0.12).toLocaleString()}</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>10-Year Craftsmanship Guarantee:</span><strong>Included (R 0)</strong></div>
              <div style={{ borderTop: "1px solid var(--color-sand)", paddingTop: "8px", display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)" }}>
                <span>Total Installed Cost:</span>
                <span style={{ color: "var(--color-gold)" }}>R {activeQuoteModal.amount.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-5)" }}>
              <button onClick={() => alert("Downloading official PDF quote breakdown...")} className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: "center" }}>
                📥 Download PDF Breakdown
              </button>
              {activeQuoteModal.status === "Quoted" && (
                <button
                  onClick={() => {
                    setActiveQuoteModal(null);
                    handleAcceptAndDeposit(activeQuoteModal.id);
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  Accept & Deposit
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
