"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePortal } from "@/context/PortalContext";

export default function CustomerPortalDashboard() {
  const { customer, consultant, orders, quotes, journeyStages, activityFeed } = usePortal();

  const activeOrder = orders[0]; // Active manufacturing order
  const activeStage = journeyStages.find((s) => s.status === "active") || journeyStages[6];
  const completedStagesCount = journeyStages.filter((s) => s.status === "completed").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* ── HERO WELCOME BANNER ────────────────────────────────────────── */}
      <div
        style={{
          backgroundColor: "var(--color-obsidian)",
          color: "var(--color-white)",
          borderRadius: "var(--radius-xl)",
          padding: "var(--space-8)",
          position: "relative",
          overflow: "hidden",
          boxShadow: "var(--shadow-md)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "35%",
            background: "radial-gradient(circle at 100% 0%, rgba(244,160,26,0.18), transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "var(--space-4)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-2)" }}>
              <span className="badge badge-premium" style={{ backgroundColor: "var(--color-gold-pale)", color: "var(--color-gold-dark)" }}>
                Memorial Portal
              </span>
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-sand)" }}>
                Ref: {customer.id}
              </span>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", lineHeight: 1.2 }}>
              Welcome back, {customer.firstName || customer.name}
            </h1>
            <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", marginTop: "var(--space-2)", maxWidth: "550px" }}>
              Track your memorial order in real-time, review workshop photo updates, upload cemetery permits, and manage lay-by payments seamlessly.
            </p>
          </div>

          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <Link href="/portal/designer" className="btn btn-primary btn-sm" style={{ borderRadius: "var(--radius-full)" }}>
              ✨ Custom Designer
            </Link>
            <Link href="/portal/journey" className="btn btn-secondary btn-sm" style={{ color: "var(--color-white)", borderColor: "rgba(255,255,255,0.3)", borderRadius: "var(--radius-full)" }}>
              View Timeline
            </Link>
          </div>
        </div>
      </div>

      {/* ── STATS CARDS GRID ───────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)" }}>
        {/* Card 1: Active Order */}
        <div style={{ backgroundColor: "var(--color-white)", padding: "var(--space-5)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
            Active Order
          </div>
          <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-obsidian)", marginTop: "var(--space-1)" }}>
            {activeOrder ? activeOrder.monument : "No active order"}
          </div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-2)", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "var(--color-gold)" }} />
            {activeOrder ? `${activeOrder.status} (${activeOrder.progress}%)` : "N/A"}
          </div>
        </div>

        {/* Card 2: Balance */}
        <div style={{ backgroundColor: "var(--color-white)", padding: "var(--space-5)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
            Outstanding Balance
          </div>
          <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-gold)", marginTop: "var(--space-1)" }}>
            R {activeOrder ? (activeOrder.laybyTotal - activeOrder.laybyPaid).toLocaleString() : "0"}
          </div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-2)" }}>
            Paid: R {activeOrder ? activeOrder.laybyPaid.toLocaleString() : "0"} of R {activeOrder ? activeOrder.laybyTotal.toLocaleString() : "0"}
          </div>
        </div>

        {/* Card 3: Next Payment */}
        <div style={{ backgroundColor: "var(--color-white)", padding: "var(--space-5)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
            Next Instalment
          </div>
          <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-obsidian)", marginTop: "var(--space-1)" }}>
            R {activeOrder ? activeOrder.nextPaymentAmount.toLocaleString() : "0"}
          </div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-warning)", fontWeight: 600, marginTop: "var(--space-2)" }}>
            Due {activeOrder ? activeOrder.nextPaymentDate : "N/A"}
          </div>
        </div>

        {/* Card 4: Warranty / Support */}
        <div style={{ backgroundColor: "var(--color-white)", padding: "var(--space-5)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
            Craftsmanship Guarantee
          </div>
          <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-success)", marginTop: "var(--space-1)" }}>
            {activeOrder ? activeOrder.warrantyYears : 10} Years Covered
          </div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-2)" }}>
            Full quarry & installation guarantee
          </div>
        </div>
      </div>

      {/* ── MAIN DASHBOARD GRID (2 COLUMNS) ────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "var(--space-6)" }} className="portal-dash-layout">
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {/* Active Memorial Order Progress Widget */}
          {activeOrder && (
            <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-4)", flexWrap: "wrap", gap: "var(--space-2)" }}>
                <div>
                  <span className="text-overline" style={{ color: "var(--color-gold)" }}>Order #{activeOrder.id}</span>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)" }}>
                    {activeOrder.monument} ({activeOrder.code})
                  </h2>
                </div>
                <Link href="/portal/journey" className="btn btn-secondary btn-sm" style={{ fontSize: "11px" }}>
                  Full 12-Stage Timeline →
                </Link>
              </div>

              <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginBottom: "var(--space-4)" }}>
                Cemetery: <strong style={{ color: "var(--color-obsidian)" }}>{activeOrder.cemetery}</strong> · Estimated completion: <strong>{activeOrder.estimatedCompletion}</strong>
              </p>

              {/* Progress Bar & Stage indicator */}
              <div style={{ backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-lg)", padding: "var(--space-4)", marginBottom: "var(--space-5)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-2)", fontSize: "var(--text-xs)" }}>
                  <span style={{ fontWeight: 600, color: "var(--color-obsidian)" }}>
                    Current Stage: {activeStage ? activeStage.label : "In Progress"} ({completedStagesCount} of {journeyStages.length} completed)
                  </span>
                  <span style={{ fontWeight: 700, color: "var(--color-gold)" }}>{activeOrder.progress}% Complete</span>
                </div>
                <div style={{ width: "100%", height: "10px", backgroundColor: "rgba(0,0,0,0.08)", borderRadius: "999px", overflow: "hidden" }}>
                  <div style={{ width: `${activeOrder.progress}%`, height: "100%", backgroundColor: "var(--color-gold)", transition: "width 500ms ease" }} />
                </div>
              </div>

              {/* Mini Stage Step Chips */}
              <div style={{ display: "flex", gap: "var(--space-2)", overflowX: "auto", paddingBottom: "var(--space-2)" }} className="chip-scroll">
                {journeyStages.slice(0, 8).map((stage) => (
                  <div
                    key={stage.id}
                    style={{
                      flexShrink: 0,
                      padding: "6px 12px",
                      borderRadius: "var(--radius-md)",
                      fontSize: "11px",
                      fontWeight: 600,
                      backgroundColor: stage.status === "completed" ? "var(--color-success-light)" : stage.status === "active" ? "var(--color-gold-pale)" : "var(--color-ivory)",
                      color: stage.status === "completed" ? "var(--color-success)" : stage.status === "active" ? "var(--color-gold-dark)" : "var(--color-stone)",
                      border: stage.status === "active" ? "1px solid var(--color-gold)" : "1px solid transparent",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <span>{stage.status === "completed" ? "✓" : stage.status === "active" ? "⚙" : "○"}</span>
                    <span>{stage.label}</span>
                  </div>
                ))}
              </div>

              {/* Actions Footer */}
              <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-4)", borderTop: "1px solid var(--color-ivory)", paddingTop: "var(--space-4)", flexWrap: "wrap" }}>
                <Link href="/portal/payments" className="btn btn-primary btn-sm">
                  Pay Instalment (R {activeOrder.nextPaymentAmount.toLocaleString()})
                </Link>
                <Link href="/portal/production" className="btn btn-secondary btn-sm">
                  📷 View Workshop Photos
                </Link>
              </div>
            </div>
          )}

          {/* Quick Actions Grid */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              Quick Actions
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "var(--space-3)" }}>
              {[
                { href: "/portal/designer", icon: "🎨", title: "Custom Designer", desc: "Build & preview custom memorial" },
                { href: "/portal/documents", icon: "📁", title: "Upload Permits", desc: "Upload grave & cemetery forms" },
                { href: "/portal/messages", icon: "💬", title: "Message Stonemason", desc: "Direct chat with Peter" },
                { href: "/portal/appointments", icon: "📅", title: "Book Consultation", desc: "Schedule office or cemetery meeting" },
                { href: "/portal/memorial", icon: "🕊️", title: "Digital Tribute", desc: "View & share online memorial" },
                { href: "/portal/warranty", icon: "🛡️", title: "Book Aftercare", desc: "Annual cleaning & repainting" },
              ].map((act) => (
                <Link
                  key={act.href}
                  href={act.href}
                  style={{
                    padding: "var(--space-4)",
                    borderRadius: "var(--radius-lg)",
                    backgroundColor: "var(--color-ivory)",
                    textDecoration: "none",
                    transition: "transform 200ms, box-shadow 200ms",
                    border: "1px solid transparent",
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--space-1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.borderColor = "var(--color-gold)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <div style={{ fontSize: "24px" }}>{act.icon}</div>
                  <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)", marginTop: "4px" }}>
                    {act.title}
                  </div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.4 }}>
                    {act.desc}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Quotations Summary Section */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-4)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)" }}>
                Quotation Enquiries ({quotes.length})
              </h3>
              <Link href="/portal/quotes" className="btn btn-secondary btn-sm" style={{ fontSize: "11px" }}>
                View All Quotes →
              </Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {quotes.map((q) => (
                <div
                  key={q.id}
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
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <div style={{ position: "relative", width: "44px", height: "44px", borderRadius: "var(--radius-sm)", overflow: "hidden", backgroundColor: "white", flexShrink: 0 }}>
                      <Image src={q.imageUrl} alt={q.product} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)" }}>{q.product}</div>
                      <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>Ref: {q.id} · {q.date}</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-gold)" }}>
                      R {q.amount.toLocaleString()}
                    </span>
                    <span
                      className="badge"
                      style={{
                        fontSize: "10px",
                        backgroundColor: q.status === "Quoted" ? "var(--color-warning-light)" : q.status === "In Production" ? "var(--color-success-light)" : "rgba(0,0,0,0.06)",
                        color: q.status === "Quoted" ? "var(--color-warning)" : q.status === "In Production" ? "var(--color-success)" : "var(--color-stone)",
                      }}
                    >
                      {q.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (SIDEBAR) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {/* Assigned Consultant Widget */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, marginBottom: "var(--space-3)" }}>
              Assigned Stonemason
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-4)" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "var(--color-gold)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "16px", flexShrink: 0 }}>
                {consultant.initials}
              </div>
              <div>
                <div style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)" }}>{consultant.name}</div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>{consultant.title}</div>
                <div style={{ fontSize: "10px", color: "var(--color-success)", fontWeight: 600, marginTop: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--color-success)" }} />
                  Available Online
                </div>
              </div>
            </div>

            <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.6, marginBottom: "var(--space-4)" }}>
              Peter manages your layout drafting, granite engraving, and installation schedule.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <Link href="/portal/messages" className="btn btn-primary btn-sm" style={{ justifyContent: "center", width: "100%" }}>
                💬 Chat in Messaging Centre
              </Link>
              <a
                href={`https://wa.me/${consultant.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ justifyContent: "center", width: "100%" }}
              >
                WhatsApp Direct
              </a>
            </div>
          </div>

          {/* Activity Feed */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              Recent Activity
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              {activityFeed.slice(0, 6).map((act) => (
                <div key={act.id} style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "16px", backgroundColor: "var(--color-ivory)", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {act.icon}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)" }}>{act.title}</div>
                    <div style={{ fontSize: "11px", color: "var(--color-stone)", marginTop: "2px", lineHeight: 1.4 }}>{act.detail}</div>
                    <div style={{ fontSize: "10px", color: "var(--color-stone)", opacity: 0.7, marginTop: "2px" }}>
                      {new Date(act.timestamp).toLocaleDateString("en-ZA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .portal-dash-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
