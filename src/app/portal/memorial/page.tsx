"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePortal } from "@/context/PortalContext";

export default function DigitalMemorialPage() {
  const { memorialData, addGuestbookTribute } = usePortal();
  const [newAuthor, setNewAuthor] = useState("");
  const [newRelation, setNewRelation] = useState("Family Member");
  const [newMessage, setNewMessage] = useState("");

  const handleAddTribute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newMessage.trim()) return;

    addGuestbookTribute(newAuthor.trim(), newRelation, newMessage.trim());
    setNewAuthor("");
    setNewMessage("");
    alert("Tribute entry posted to Digital Memorial Guestbook!");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HERO TRIBUTE CARD */}
      <div
        style={{
          backgroundColor: "var(--color-obsidian)",
          color: "var(--color-white)",
          borderRadius: "var(--radius-xl)",
          padding: "var(--space-10) var(--space-8)",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
          boxShadow: "var(--shadow-xl)",
        }}
      >
        <div style={{ position: "relative", width: "130px", height: "130px", borderRadius: "50%", margin: "0 auto var(--space-4)", border: "3px solid var(--color-gold)", overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
          <Image src="/images/BUDGET/10k/10k(1).png" alt={memorialData.deceasedName} fill style={{ objectFit: "cover" }} />
        </div>

        <span className="text-overline" style={{ color: "var(--color-gold)", letterSpacing: "0.15em" }}>In Loving Memory</span>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "4px", color: "white" }}>
          {memorialData.deceasedName}
        </h1>
        <p style={{ color: "var(--color-gold)", fontSize: "var(--text-md)", fontWeight: 600, marginTop: "4px" }}>
          {memorialData.born} — {memorialData.died}
        </p>

        <div style={{ maxWidth: "680px", margin: "var(--space-5) auto 0", fontSize: "var(--text-sm)", color: "var(--color-sand)", lineHeight: 1.8, fontStyle: "italic" }}>
          {memorialData.verse}
        </div>
      </div>

      {/* MEMORIAL DETAILS & GUESTBOOK (2 COLUMNS) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "var(--space-6)" }} className="memorial-layout">
        {/* LEFT COLUMN: BIOGRAPHY & GUESTBOOK */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {/* Biography */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginBottom: "var(--space-3)" }}>
              Life Story & Biography
            </h2>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", lineHeight: 1.8 }}>
              {memorialData.biography}
            </p>
          </div>

          {/* Guestbook Tributes */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginBottom: "var(--space-4)" }}>
              Family Guestbook & Tributes ({memorialData.guestbook.length})
            </h3>

            {/* Leave a tribute form */}
            <form onSubmit={handleAddTribute} style={{ backgroundColor: "var(--color-ivory)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)", marginBottom: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)" }}>Post a Condolence / Memory</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
                <input
                  type="text"
                  placeholder="Your Full Name"
                  className="form-input"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  style={{ fontSize: "var(--text-xs)" }}
                />
                <select className="form-select" value={newRelation} onChange={(e) => setNewRelation(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Family Member</option>
                  <option>Friend</option>
                  <option>Colleague</option>
                  <option>Community Member</option>
                </select>
              </div>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="Share a heartfelt memory or tribute..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                style={{ fontSize: "var(--text-xs)" }}
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-end" }}>
                Post Tribute 🕯️
              </button>
            </form>

            {/* Messages list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              {memorialData.guestbook.map((g, i) => (
                <div key={i} style={{ borderBottom: i < memorialData.guestbook.length - 1 ? "1px solid var(--color-ivory)" : "none", paddingBottom: "var(--space-3)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)" }}>
                      {g.author} <span style={{ fontSize: "11px", fontWeight: 400, color: "var(--color-stone)" }}>({g.relation})</span>
                    </div>
                    <span style={{ fontSize: "10px", color: "var(--color-stone)" }}>{g.date}</span>
                  </div>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "4px", lineHeight: 1.6, fontStyle: "italic" }}>
                    "{g.message}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LOCATION & QR CODE TRIBUTE SHARING */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {/* Grave Location Card */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Final Resting Place</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)", marginTop: "4px", marginBottom: "var(--space-3)" }}>
              Cemetery Directions
            </h3>

            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginBottom: "var(--space-4)", lineHeight: 1.6 }}>
              <strong>Cemetery:</strong> {memorialData.cemetery}<br />
              <strong>Plot Ref:</strong> {memorialData.plotNumber}
            </div>

            <button onClick={() => alert(`Opening Google Maps directions to ${memorialData.cemetery}...`)} className="btn btn-secondary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
              🗺️ Open in Google Maps
            </button>
          </div>

          {/* QR Code Memorial Plaque Card */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)", textAlign: "center" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Digital Memorial QR</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)", marginTop: "4px", marginBottom: "var(--space-3)" }}>
              Shareable Memorial QR Code
            </h3>

            <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.5, marginBottom: "var(--space-4)" }}>
              Scan to view this digital tribute on mobile or engrave directly onto ceramic headstone plaque.
            </p>

            <div style={{ width: "160px", height: "160px", backgroundColor: "#000", margin: "0 auto var(--space-4)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "12px", borderRadius: "var(--radius-md)", padding: "12px", boxShadow: "var(--shadow-sm)" }}>
              [QR CODE PLACEHOLDER]
            </div>

            <button onClick={() => alert("Digital QR Code image downloaded for ceramic engraving!")} className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
              📲 Download High-Res QR Code
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .memorial-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
