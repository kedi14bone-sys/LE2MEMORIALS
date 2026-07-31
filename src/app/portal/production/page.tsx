"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePortal } from "@/context/PortalContext";
import { ProductionUpdate } from "@/data/portalData";

export default function ProductionTrackingPage() {
  const { orders, productionUpdates, consultant } = usePortal();
  const activeOrder = orders[0];
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeModalUpdate, setActiveModalUpdate] = useState<ProductionUpdate | null>(null);

  if (!activeOrder) return null;

  const categories = ["all", "Granite Arrival", "Polishing", "Engraving", "Design"];

  const filteredUpdates = productionUpdates.filter(
    (up) => selectedCategory === "all" || up.category === selectedCategory
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Live Workshop Feed</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Production Photo & Video Updates
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Real-time updates posted directly by your assigned stonemasons for order <strong style={{ color: "var(--color-obsidian)" }}>{activeOrder.monument} ({activeOrder.code})</strong>.
            </p>
          </div>

          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <Link href="/portal/journey" className="btn btn-secondary btn-sm">
              View Timeline →
            </Link>
          </div>
        </div>

        {/* Category Filters */}
        <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-5)", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`category-chip ${selectedCategory === cat ? "active" : ""}`}
              style={{
                fontSize: "12px",
                padding: "6px 14px",
                borderRadius: "var(--radius-full)",
                border: selectedCategory === cat ? "1.5px solid var(--color-gold)" : "1.5px solid rgba(0,0,0,0.1)",
                backgroundColor: selectedCategory === cat ? "var(--color-gold)" : "white",
                color: selectedCategory === cat ? "white" : "var(--color-obsidian)",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {cat === "all" ? "All Updates" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* UPDATES FEED GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "var(--space-5)" }}>
        {filteredUpdates.map((update) => (
          <div
            key={update.id}
            style={{
              backgroundColor: "var(--color-white)",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              boxShadow: "var(--shadow-xs)",
              border: "1px solid rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, box-shadow 200ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow-xs)";
            }}
          >
            {/* Image Preview */}
            <div
              style={{ position: "relative", height: "220px", backgroundColor: "var(--color-ivory)", cursor: update.imageUrl ? "pointer" : "default" }}
              onClick={() => update.imageUrl && setActiveModalUpdate(update)}
            >
              {update.imageUrl ? (
                <Image src={update.imageUrl} alt={update.title} fill style={{ objectFit: "cover" }} />
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--color-stone)", fontSize: "var(--text-sm)", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "32px" }}>📋</span>
                  <span>Workshop Text Announcement</span>
                </div>
              )}

              {/* Category Badge Overlay */}
              <div style={{ position: "absolute", top: "var(--space-3)", left: "var(--space-3)" }}>
                <span className="badge badge-premium" style={{ backgroundColor: "var(--color-obsidian)", color: "var(--color-gold)", fontSize: "10px" }}>
                  {update.category}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: "var(--space-5)", display: "flex", flexDirection: "column", flexGrow: 1, gap: "var(--space-2)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "var(--color-stone)" }}>
                  Posted by <strong>{update.author}</strong>
                </span>
                <span style={{ fontSize: "11px", color: "var(--color-stone)" }}>
                  {update.date}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--color-obsidian)" }}>
                {update.title}
              </h3>

              <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.6 }}>
                {update.description}
              </p>

              {/* Footer CTA */}
              <div style={{ marginTop: "auto", paddingTop: "var(--space-3)", borderTop: "1px solid var(--color-ivory)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {update.imageUrl ? (
                  <button
                    onClick={() => setActiveModalUpdate(update)}
                    style={{ background: "none", border: "none", color: "var(--color-gold)", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
                  >
                    View Full Image 🔍
                  </button>
                ) : (
                  <span style={{ fontSize: "11px", color: "var(--color-stone)" }}>Official Log Entry</span>
                )}
                <Link href="/portal/messages" style={{ fontSize: "11px", color: "var(--color-obsidian)", textDecoration: "none", fontWeight: 600 }}>
                  Ask {consultant.name.split(" ")[0]} →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULL PHOTO MODAL */}
      {activeModalUpdate && activeModalUpdate.imageUrl && (
        <div
          onClick={() => setActiveModalUpdate(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(6px)",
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
              maxWidth: "700px",
              width: "100%",
              overflow: "hidden",
              boxShadow: "var(--shadow-2xl)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setActiveModalUpdate(null)}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                zIndex: 10,
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "rgba(0,0,0,0.6)",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              ✕
            </button>

            <div style={{ position: "relative", width: "100%", height: "400px", backgroundColor: "#000" }}>
              <Image src={activeModalUpdate.imageUrl} alt={activeModalUpdate.title} fill style={{ objectFit: "contain" }} />
            </div>

            <div style={{ padding: "var(--space-6)" }}>
              <span className="badge badge-premium" style={{ fontSize: "10px", marginBottom: "8px" }}>
                {activeModalUpdate.category}
              </span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)" }}>
                {activeModalUpdate.title}
              </h3>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginTop: "4px" }}>
                {activeModalUpdate.description}
              </p>
              <div style={{ fontSize: "11px", color: "var(--color-stone)", marginTop: "var(--space-4)" }}>
                Logged by <strong>{activeModalUpdate.author}</strong> on {activeModalUpdate.date}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
