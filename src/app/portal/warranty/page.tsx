"use client";

import React, { useState } from "react";
import { usePortal } from "@/context/PortalContext";

export default function WarrantyAndAftercarePage() {
  const { warrantyData, orders, subscribeCarePlan, bookOneOffService } = usePortal();
  const activeOrder = orders[0];
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  if (!activeOrder) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Quarry & Installation Guarantee</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Warranty & Memorial Aftercare
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Every LE2 Memorial is covered by our official 10-year granite stone and foundation guarantee. Book annual cleaning and letter restoration online.
            </p>
          </div>

          <button onClick={() => alert("Downloading official 10-Year Warranty Certificate PDF...")} className="btn btn-secondary btn-sm">
            📜 Download Certificate PDF
          </button>
        </div>
      </div>

      {/* WARRANTY CERTIFICATE CARD */}
      <div style={{ backgroundColor: "var(--color-obsidian)", color: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-8)", boxShadow: "var(--shadow-lg)", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-4)" }}>
          <div>
            <span className="badge badge-premium" style={{ backgroundColor: "var(--color-gold-pale)", color: "var(--color-gold-dark)", marginBottom: "var(--space-2)" }}>
              Active Warranty Certificate
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "white" }}>
              10-Year Craftsmanship Guarantee
            </h2>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-sand)", marginTop: "4px" }}>
              Covered Monument: <strong style={{ color: "white" }}>{activeOrder.monument} ({activeOrder.code})</strong> (Order #{activeOrder.id})
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(255,255,255,0.08)", padding: "var(--space-4) var(--space-6)", borderRadius: "var(--radius-lg)", textAlign: "right" }}>
            <div style={{ fontSize: "11px", color: "var(--color-sand)", textTransform: "uppercase" }}>Guarantee Expiry</div>
            <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-gold)" }}>
              {warrantyData.expiryDate}
            </div>
          </div>
        </div>
      </div>

      {/* AFTERCARE CARE PLANS & SERVICES (2 COLUMNS) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "var(--space-6)" }} className="warranty-layout">
        {/* CARE PLAN SUBSCRIPTIONS */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginBottom: "var(--space-4)" }}>
            Annual Memorial Maintenance Subscriptions
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--space-4)" }}>
            {warrantyData.carePlans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  backgroundColor: "var(--color-ivory)",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-5)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  border: selectedPlan === plan.id ? "2px solid var(--color-gold)" : "1px solid transparent",
                }}
              >
                <div>
                  <h4 style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)" }}>{plan.name}</h4>
                  <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-gold)", margin: "var(--space-2) 0" }}>
                    R {plan.price.toLocaleString()} <span style={{ fontSize: "11px", fontWeight: 400, color: "var(--color-stone)" }}>/ {plan.period}</span>
                  </div>

                  <ul style={{ paddingLeft: "16px", fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.6, marginBottom: "var(--space-4)" }}>
                    {plan.features.map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    subscribeCarePlan(plan.id);
                    alert(`Subscribed to ${plan.name} Plan (R${plan.price}/year)!\n\nOur maintenance team will schedule your first annual clean.`);
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Select Plan 🛠️
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ONE-OFF SERVICE BOOKING */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginBottom: "var(--space-4)" }}>
            Book One-Off Service
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {[
              { title: "Granite Deep Clean & Moss Removal", price: 650 },
              { title: "Gold Lettering Repaint & Inlay", price: 950 },
              { title: "Cemetery Foundation Leveling Check", price: 800 },
              { title: "Granite Flower Vase Replacement", price: 550 },
            ].map((srv, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "var(--space-3) var(--space-4)",
                  backgroundColor: "var(--color-ivory)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <div>
                  <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)" }}>{srv.title}</div>
                  <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-gold)" }}>R {srv.price.toLocaleString()}</div>
                </div>

                <button
                  onClick={() => {
                    bookOneOffService(srv.title, srv.price);
                    alert(`Service Booked: ${srv.title} (R${srv.price.toLocaleString()})!\n\nOur aftercare team will contact you to confirm cemetery access.`);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: "10px" }}
                >
                  Book Service 📅
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .warranty-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
