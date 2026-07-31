"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePortal } from "@/context/PortalContext";
import { JourneyStage } from "@/data/portalData";

export default function MemorialJourneyPage() {
  const { orders, journeyStages, consultant } = usePortal();
  const activeOrder = orders[0];
  const [selectedStage, setSelectedStage] = useState<JourneyStage | null>(journeyStages[6] || journeyStages[0]);

  if (!activeOrder) return null;

  const completedCount = journeyStages.filter((s) => s.status === "completed").length;
  const totalCount = journeyStages.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* ── HEADER CARD ──────────────────────────────────────────────── */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)", marginBottom: "var(--space-4)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Production Roadmap</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Memorial Journey Timeline
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Tracking order <strong style={{ color: "var(--color-obsidian)" }}>{activeOrder.monument} ({activeOrder.id})</strong> for {activeOrder.cemetery}.
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--color-gold)" }}>
              {progressPercentage}%
            </div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>
              {completedCount} of {totalCount} Stages Completed
            </div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div style={{ width: "100%", height: "12px", backgroundColor: "var(--color-ivory)", borderRadius: "999px", overflow: "hidden", marginBottom: "var(--space-2)" }}>
          <div style={{ width: `${progressPercentage}%`, height: "100%", backgroundColor: "var(--color-gold)", transition: "width 500ms ease" }} />
        </div>
      </div>

      {/* ── TIMELINE + STAGE DETAILS (2 COLUMNS) ─────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "var(--space-6)" }} className="journey-layout">
        {/* LEFT: 12-STAGE INTERACTIVE TIMELINE */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-6)", color: "var(--color-obsidian)" }}>
            Production & Delivery Stages
          </h2>

          <div style={{ position: "relative", paddingLeft: "32px" }}>
            {/* Vertical Connector Line */}
            <div style={{ position: "absolute", left: "15px", top: "12px", bottom: "24px", width: "3px", backgroundColor: "var(--color-ivory)", zIndex: 0 }} />

            {journeyStages.map((stage) => {
              const isSelected = selectedStage?.id === stage.id;
              return (
                <div
                  key={stage.id}
                  onClick={() => setSelectedStage(stage)}
                  style={{
                    position: "relative",
                    marginBottom: "var(--space-5)",
                    cursor: "pointer",
                    padding: "var(--space-3) var(--space-4)",
                    borderRadius: "var(--radius-lg)",
                    backgroundColor: isSelected ? "var(--color-gold-pale)" : "transparent",
                    border: isSelected ? "1px solid var(--color-gold)" : "1px solid transparent",
                    transition: "all 150ms ease",
                  }}
                >
                  {/* Circle Indicator */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-25px",
                      top: "16px",
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      backgroundColor: stage.status === "completed" ? "var(--color-success)" : stage.status === "active" ? "var(--color-gold)" : "var(--color-sand)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: 700,
                      boxShadow: stage.status === "active" ? "0 0 0 4px var(--color-gold-pale)" : "none",
                      zIndex: 2,
                    }}
                  >
                    {stage.status === "completed" ? "✓" : stage.id}
                  </div>

                  {/* Stage Info Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                      <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)" }}>
                        Stage {stage.id}: {stage.label}
                      </h3>
                      {stage.status === "active" && (
                        <span className="badge" style={{ backgroundColor: "var(--color-gold-pale)", color: "var(--color-gold-dark)", fontSize: "10px" }}>
                          In Progress
                        </span>
                      )}
                      {stage.status === "completed" && (
                        <span className="badge" style={{ backgroundColor: "var(--color-success-light)", color: "var(--color-success)", fontSize: "10px" }}>
                          Done
                        </span>
                      )}
                    </div>

                    <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", fontWeight: 500 }}>
                      {stage.date ? stage.date : stage.estimatedDate ? `Est. ${stage.estimatedDate}` : "Pending"}
                    </span>
                  </div>

                  {/* Brief note snippet */}
                  {stage.notes && (
                    <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "4px", lineHeight: 1.5 }}>
                      {stage.notes}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: SELECTED STAGE DETAIL PANEL */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {selectedStage ? (
            <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)", position: "sticky", top: "calc(var(--header-height) + 20px)" }}>
              <span className="text-overline" style={{ color: "var(--color-gold)" }}>Stage Details</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginTop: "4px", marginBottom: "var(--space-4)" }}>
                {selectedStage.label}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", marginBottom: "var(--space-5)", fontSize: "var(--text-xs)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-md)" }}>
                  <span style={{ color: "var(--color-stone)" }}>Status</span>
                  <span style={{ fontWeight: 700, color: selectedStage.status === "completed" ? "var(--color-success)" : selectedStage.status === "active" ? "var(--color-gold-dark)" : "var(--color-stone)", textTransform: "capitalize" }}>
                    {selectedStage.status}
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-md)" }}>
                  <span style={{ color: "var(--color-stone)" }}>Completion Date</span>
                  <span style={{ fontWeight: 600, color: "var(--color-obsidian)" }}>
                    {selectedStage.date ?? (selectedStage.estimatedDate ? `Est. ${selectedStage.estimatedDate}` : "TBD")}
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-md)" }}>
                  <span style={{ color: "var(--color-stone)" }}>Staff Responsible</span>
                  <span style={{ fontWeight: 600, color: "var(--color-obsidian)" }}>
                    {selectedStage.staffMember ?? consultant.name}
                  </span>
                </div>
              </div>

              {/* Stage Notes */}
              <div style={{ marginBottom: "var(--space-5)" }}>
                <h4 style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-2)" }}>
                  Workshop Notes & Remarks
                </h4>
                <div style={{ padding: "var(--space-4)", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-md)", fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.6 }}>
                  {selectedStage.notes || "No notes posted yet for this stage. Updates will appear as work progresses."}
                </div>
              </div>

              {/* CTAs */}
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                <Link href="/portal/production" className="btn btn-primary btn-sm" style={{ justifyContent: "center", width: "100%" }}>
                  📷 View Production Feed
                </Link>
                <Link href="/portal/messages" className="btn btn-secondary btn-sm" style={{ justifyContent: "center", width: "100%" }}>
                  💬 Enquire About This Stage
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .journey-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
