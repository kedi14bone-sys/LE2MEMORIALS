"use client";

import React, { useState } from "react";
import { usePortal } from "@/context/PortalContext";

export default function PaymentsAndLaybyPage() {
  const { orders, paymentHistory, makePayment, customer } = usePortal();
  const activeOrder = orders[0];

  const [selectedGateway, setSelectedGateway] = useState("payfast");
  const [customPayAmount, setCustomPayAmount] = useState(activeOrder ? activeOrder.nextPaymentAmount : 2000);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccessModal, setPaymentSuccessModal] = useState<any>(null);

  if (!activeOrder) return null;

  const totalContract = activeOrder.laybyTotal;
  const paidSoFar = activeOrder.laybyPaid;
  const remainingBalance = Math.max(0, totalContract - paidSoFar);
  const percentagePaid = Math.min(100, Math.round((paidSoFar / totalContract) * 100));

  const handleExecutePayment = async () => {
    if (customPayAmount <= 0) {
      alert("Please enter a valid payment amount.");
      return;
    }

    setIsProcessing(true);
    // Simulate gateway round-trip latency
    await new Promise((res) => setTimeout(res, 1000));
    await makePayment(activeOrder.id, customPayAmount, selectedGateway.toUpperCase());
    setIsProcessing(false);

    setPaymentSuccessModal({
      amount: customPayAmount,
      gateway: selectedGateway.toUpperCase(),
      ref: `LE2-${activeOrder.id}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString("en-ZA"),
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Financial Management</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Lay-by & Payment Portal
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Track lay-by monthly instalments, view official tax invoices, and pay securely via PayFast, Ozow, Yoco, or Instant EFT.
            </p>
          </div>

          <button onClick={() => alert("Generating full tax statement PDF...")} className="btn btn-secondary btn-sm">
            📥 Download Statement
          </button>
        </div>
      </div>

      {/* LAYBY PROGRESS & MAKE A PAYMENT (2 COLUMNS) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: "var(--space-6)" }} className="payments-layout">
        {/* LEFT: BALANCE & PAYMENT HISTORY */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {/* Balance Breakdown Card */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              Order #{activeOrder.id} Lay-by Overview
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
              <div style={{ backgroundColor: "var(--color-ivory)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)" }}>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Total Contract</div>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-obsidian)", marginTop: "4px" }}>
                  R {totalContract.toLocaleString()}
                </div>
              </div>

              <div style={{ backgroundColor: "var(--color-success-light)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)" }}>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-success)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Total Paid</div>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-success)", marginTop: "4px" }}>
                  R {paidSoFar.toLocaleString()}
                </div>
              </div>

              <div style={{ backgroundColor: "var(--color-gold-pale)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)" }}>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-gold-dark)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Remaining</div>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-gold-dark)", marginTop: "4px" }}>
                  R {remainingBalance.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Line Progress Bar */}
            <div style={{ marginBottom: "var(--space-4)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", marginBottom: "6px" }}>
                <span style={{ fontWeight: 600, color: "var(--color-obsidian)" }}>Lay-by Contract Progress</span>
                <span style={{ fontWeight: 700, color: "var(--color-gold)" }}>{percentagePaid}% Paid</span>
              </div>
              <div style={{ width: "100%", height: "12px", backgroundColor: "var(--color-ivory)", borderRadius: "999px", overflow: "hidden" }}>
                <div style={{ width: `${percentagePaid}%`, height: "100%", backgroundColor: "var(--color-gold)", transition: "width 500ms ease" }} />
              </div>
            </div>
          </div>

          {/* Payment History List */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              Payment Receipts & Log ({paymentHistory.length})
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {paymentHistory.map((pay) => (
                <div
                  key={pay.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "var(--space-3) var(--space-4)",
                    backgroundColor: "var(--color-ivory)",
                    borderRadius: "var(--radius-md)",
                    flexWrap: "wrap",
                    gap: "var(--space-2)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)" }}>
                      R {pay.amount.toLocaleString()} ({pay.method})
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--color-stone)" }}>
                      Ref: {pay.reference} · Date: {pay.date}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span className="badge badge-new" style={{ backgroundColor: "var(--color-success-light)", color: "var(--color-success)", fontSize: "10px" }}>
                      {pay.status}
                    </span>
                    <button
                      onClick={() => setPaymentSuccessModal({ amount: pay.amount, gateway: pay.method, ref: pay.reference, date: pay.date })}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: "10px" }}
                    >
                      Receipt PDF 📄
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: MAKE A PAYMENT GATEWAY BOX */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)", position: "sticky", top: "calc(var(--header-height) + 20px)" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Instant Payment</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginTop: "4px", marginBottom: "var(--space-4)" }}>
              Pay Instalment Online
            </h3>

            {/* Custom Amount Field */}
            <div style={{ marginBottom: "var(--space-4)" }}>
              <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Payment Amount (ZAR)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontWeight: 700, color: "var(--color-stone)" }}>R</span>
                <input
                  type="number"
                  className="form-input"
                  value={customPayAmount}
                  onChange={(e) => setCustomPayAmount(Number(e.target.value))}
                  style={{ paddingLeft: "32px", fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--color-gold)" }}
                />
              </div>
              <div style={{ fontSize: "11px", color: "var(--color-stone)", marginTop: "4px" }}>
                Scheduled Instalment: R {activeOrder.nextPaymentAmount.toLocaleString()} due {activeOrder.nextPaymentDate}
              </div>
            </div>

            {/* Payment Gateway Options */}
            <div style={{ marginBottom: "var(--space-5)" }}>
              <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700, marginBottom: "var(--space-2)", display: "block" }}>Select Payment Gateway</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {[
                  { id: "payfast", label: "PayFast (Credit/Debit Cards, Capitec Pay)", icon: "💳" },
                  { id: "ozow", label: "Ozow Instant EFT (Zero Fees)", icon: "⚡" },
                  { id: "yoco", label: "Yoco Pay", icon: "📲" },
                  { id: "bank_eft", label: "Direct Bank Transfer (Manual EFT)", icon: "🏦" },
                ].map((gw) => (
                  <label
                    key={gw.id}
                    onClick={() => setSelectedGateway(gw.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-3)",
                      padding: "var(--space-3) var(--space-4)",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: selectedGateway === gw.id ? "var(--color-gold-pale)" : "var(--color-ivory)",
                      border: selectedGateway === gw.id ? "1.5px solid var(--color-gold)" : "1.5px solid transparent",
                      cursor: "pointer",
                      fontSize: "var(--text-xs)",
                      fontWeight: 600,
                      color: "var(--color-obsidian)",
                    }}
                  >
                    <input type="radio" name="gateway" checked={selectedGateway === gw.id} onChange={() => {}} style={{ accentColor: "var(--color-gold)" }} />
                    <span>{gw.icon}</span>
                    <span>{gw.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Pay Button */}
            <button
              onClick={handleExecutePayment}
              disabled={isProcessing}
              className="btn btn-primary btn-sm"
              style={{ width: "100%", justifyContent: "center" }}
            >
              {isProcessing ? "🔒 Authorizing Gateway..." : "🔒 Authorize & Execute Payment"}
            </button>

            {/* Bank details preview if manual EFT selected */}
            {selectedGateway === "bank_eft" && (
              <div style={{ marginTop: "var(--space-4)", padding: "var(--space-4)", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-md)", fontSize: "11px", color: "var(--color-stone)", lineHeight: 1.6 }}>
                <strong>LE2 Memorials Bank Details:</strong><br />
                Bank: FNB / First National Bank<br />
                Account: 62849201948<br />
                Branch Code: 250655<br />
                Reference: <strong>LE2-{activeOrder.id}</strong>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PAYMENT SUCCESS / RECEIPT MODAL */}
      {paymentSuccessModal && (
        <div
          onClick={() => setPaymentSuccessModal(null)}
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
              maxWidth: "500px",
              width: "100%",
              padding: "var(--space-6)",
              boxShadow: "var(--shadow-2xl)",
              textAlign: "center",
              position: "relative",
            }}
          >
            <button
              onClick={() => setPaymentSuccessModal(null)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}
            >
              ✕
            </button>

            <div style={{ width: "54px", height: "54px", borderRadius: "50%", backgroundColor: "var(--color-success-light)", color: "var(--color-success)", fontSize: "24px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto var(--space-3)" }}>
              ✓
            </div>

            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Official Tax Receipt</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginTop: "4px" }}>
              Payment Confirmed
            </h3>

            <div style={{ margin: "var(--space-4) 0", padding: "var(--space-4)", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-md)", textAlign: "left", fontSize: "var(--text-xs)", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Customer:</span><strong>{customer.name}</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Transaction Ref:</span><strong>{paymentSuccessModal.ref}</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Gateway:</span><strong>{paymentSuccessModal.gateway}</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Date:</span><strong>{paymentSuccessModal.date}</strong></div>
              <div style={{ borderTop: "1px solid var(--color-sand)", paddingTop: "6px", display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", fontWeight: 700 }}>
                <span>Amount Paid:</span>
                <span style={{ color: "var(--color-success)" }}>R {paymentSuccessModal.amount.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => alert(`Official Receipt PDF downloaded for ${paymentSuccessModal.ref}!`)}
              className="btn btn-primary btn-sm"
              style={{ width: "100%", justifyContent: "center" }}
            >
              📄 Print / Download Receipt PDF
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1023px) {
          .payments-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
