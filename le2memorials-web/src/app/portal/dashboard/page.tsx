"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function CustomerPortalDashboard() {
  // Simulating custom mock data for a logged-in user tracking their orders
  const customer = {
    name: "Sipho Nkosi",
    email: "sipho@example.co.za",
    phone: "082 123 4567",
  };

  const quotes = [
    {
      id: "LE2-948274",
      product: "Executive Zimbabwe Black (PM-01)",
      date: "2026/07/11",
      amount: 24500,
      status: "Quoted", // Pending, Quoted, Accepted, Production
    },
    {
      id: "LE2-748392",
      product: "Classic Grey Single (BM-01)",
      date: "2026/05/20",
      amount: 10000,
      status: "Accepted",
    }
  ];

  const activeOrders = [
    {
      id: "ORD-57392",
      monument: "Classic Grey Single",
      status: "In Production", // Confirmed, In Production, Scheduled, Installed
      progress: 60,
      laybyAmountPaid: 6000,
      laybyTotal: 10000,
      nextPaymentDate: "2026/08/01",
      nextPaymentAmount: 2000,
      cemetery: "Westpark Cemetery, JHB",
    }
  ];

  return (
    <div style={{ backgroundColor: "var(--color-ivory)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container">
        
        {/* Portal Header */}
        <div
          style={{
            backgroundColor: "var(--color-white)",
            padding: "var(--space-6) var(--space-8)",
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-sm)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "var(--space-4)",
            marginBottom: "var(--space-8)",
          }}
        >
          <div>
            <span className="text-overline">Customer Area</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", marginTop: "var(--space-1)" }}>
              Welcome back, {customer.name}
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)" }}>
              Manage quotation drafts, review production progress, and pay monthly lay-by installments.
            </p>
          </div>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <Link href="/quote" className="btn btn-primary btn-sm">
              New Quote Build
            </Link>
            <button
              onClick={() => alert("Logout simulated successfully.")}
              className="btn btn-secondary btn-sm"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Outer Portal layout grid */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "var(--space-8)" }}>
          
          {/* Main Area: Orders & Quotes */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            
            {/* Active Orders Section */}
            <section
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-8)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-4)" }}>
                Active Memorial Orders
              </h2>
              
              {activeOrders.length === 0 ? (
                <p style={{ color: "var(--color-stone)" }}>You have no active manufacturing orders.</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
                  {activeOrders.map((order) => (
                    <div
                      key={order.id}
                      style={{
                        border: "1px solid var(--color-sand)",
                        borderRadius: "var(--radius-md)",
                        padding: "var(--space-6)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: "var(--space-3)",
                          flexWrap: "wrap",
                          gap: "var(--space-2)",
                        }}
                      >
                        <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "bold" }}>
                          {order.monument} ({order.id})
                        </h3>
                        <span className="badge badge-new" style={{ backgroundColor: "var(--color-info-light)", color: "var(--color-info)" }}>
                          {order.status}
                        </span>
                      </div>

                      <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginBottom: "var(--space-4)" }}>
                        Cemetery: <strong>{order.cemetery}</strong>
                      </p>

                      {/* Progress bar */}
                      <div style={{ marginBottom: "var(--space-6)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", marginBottom: "4px" }}>
                          <span>Production & Sourcing stage</span>
                          <span style={{ fontWeight: "bold" }}>{order.progress}%</span>
                        </div>
                        <div style={{ width: "100%", height: "8px", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                          <div style={{ width: `${order.progress}%`, height: "100%", backgroundColor: "var(--color-gold)" }} />
                        </div>
                      </div>

                      {/* Layby tracker info */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "var(--space-4)",
                          backgroundColor: "var(--color-ivory)",
                          padding: "var(--space-4)",
                          borderRadius: "var(--radius-md)",
                          fontSize: "var(--text-sm)",
                        }}
                      >
                        <div>
                          <div style={{ color: "var(--color-stone)" }}>Lay-by Paid:</div>
                          <div style={{ fontWeight: "bold", fontSize: "var(--text-md)" }}>
                            R {order.laybyAmountPaid.toLocaleString()} / R {order.laybyTotal.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div style={{ color: "var(--color-stone)" }}>Next Installment:</div>
                          <div style={{ fontWeight: "bold", fontSize: "var(--text-md)", color: "var(--color-gold)" }}>
                            R {order.nextPaymentAmount.toLocaleString()} due {order.nextPaymentDate}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
                        <button
                          onClick={() => alert("Redirecting to PayFast payment sandbox...")}
                          className="btn btn-primary btn-sm"
                        >
                          Pay Installment
                        </button>
                        <button
                          onClick={() => alert("Downloading spec PDF...")}
                          className="btn btn-secondary btn-sm"
                        >
                          View Invoices
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Quotations Queue section */}
            <section
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-8)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-4)" }}>
                Quotation Enquiries
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                {quotes.map((quote) => (
                  <div
                    key={quote.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid var(--color-ivory)",
                      paddingBottom: "var(--space-4)",
                      flexWrap: "wrap",
                      gap: "var(--space-2)",
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: "var(--text-sm)", fontWeight: "bold" }}>{quote.product}</h4>
                      <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>
                        Ref: {quote.id} | Created: {quote.date}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
                      <span style={{ fontWeight: "bold", fontSize: "var(--text-sm)" }}>
                        R {quote.amount.toLocaleString()}
                      </span>
                      <span
                        className="badge"
                        style={{
                          backgroundColor: quote.status === "Quoted" ? "var(--color-warning-light)" : "var(--color-success-light)",
                          color: quote.status === "Quoted" ? "var(--color-warning)" : "var(--color-success)",
                        }}
                      >
                        {quote.status}
                      </span>
                      <button
                        onClick={() => {
                          if (quote.status === "Quoted") {
                            alert(`Invoice Details:\n\nRef: ${quote.id}\nItem: ${quote.product}\nAmount: R${quote.amount}\nStatus: Approved by Estimator`);
                          } else {
                            alert("This quotation has already been accepted and pushed to production.");
                          }
                        }}
                        className="btn btn-secondary btn-sm"
                      >
                        View Quote
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Area: Contact Stonemason & Upload grave permits */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            
            {/* File upload box */}
            <section
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-6)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "bold" }}>Upload Documents</h3>
              <p style={{ color: "var(--color-stone)", fontSize: "var(--text-xs)", lineHeight: "1.5" }}>
                Upload cemetery approval letters, grave permits, or layouts so we can proceed with engraving.
              </p>
              
              <div
                style={{
                  border: "2px dashed var(--color-sand)",
                  borderRadius: "var(--radius-md)",
                  padding: "var(--space-6)",
                  textAlign: "center",
                  cursor: "pointer",
                }}
                onClick={() => alert("File selector mockup triggered.")}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2" style={{ margin: "0 auto var(--space-2) auto" }}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                </svg>
                <span style={{ fontSize: "var(--text-xs)", fontWeight: "bold", display: "block" }}>
                  Select Grave Permit File
                </span>
                <span style={{ fontSize: "10px", color: "var(--color-stone)" }}>
                  PDF, PNG, JPG up to 10MB
                </span>
              </div>
            </section>

            {/* Assistance details */}
            <section
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-6)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "bold" }}>Assigned Consultant</h3>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "50%", backgroundColor: "var(--color-gold)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
                  PM
                </div>
                <div>
                  <h4 style={{ fontSize: "var(--text-sm)", fontWeight: "bold" }}>Peter Mashigo</h4>
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>Senior Stonemason Planner</span>
                </div>
              </div>
              <p style={{ color: "var(--color-stone)", fontSize: "var(--text-xs)", lineHeight: "1.5" }}>
                Peter manages the layout drafting and cemetery installer teams for your projects. You can chat with him directly.
              </p>
              <a
                href="https://wa.me/27627336016"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ width: "100%" }}
              >
                Chat on WhatsApp
              </a>
            </section>

          </div>

        </div>

      </div>
    </div>
  );
}
