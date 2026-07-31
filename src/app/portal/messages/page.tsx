"use client";

import React, { useState } from "react";
import { usePortal } from "@/context/PortalContext";

export default function MessagesCentrePage() {
  const { messages, sendMessage, consultant } = usePortal();
  const [inputText, setInputText] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendMessage(inputText.trim());
    setInputText("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Direct Support</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Customer Communication Centre
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Secure direct messaging with your dedicated stonemason planner, <strong style={{ color: "var(--color-obsidian)" }}>{consultant.name}</strong>.
            </p>
          </div>

          <a
            href={`https://wa.me/${consultant.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            WhatsApp Backup Chat
          </a>
        </div>
      </div>

      {/* MESSAGING INTERFACE */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)", display: "flex", flexDirection: "column", minHeight: "500px" }}>
        {/* Chat Header */}
        <div style={{ padding: "var(--space-4) var(--space-6)", backgroundColor: "var(--color-obsidian)", color: "var(--color-white)", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "var(--color-gold)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
            {consultant.initials}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "var(--text-sm)" }}>{consultant.name}</div>
            <div style={{ fontSize: "11px", color: "var(--color-sand)" }}>{consultant.title} · <span style={{ color: "#4ADE80" }}>Online</span></div>
          </div>
        </div>

        {/* Chat Messages Feed */}
        <div style={{ flex: 1, padding: "var(--space-6)", backgroundColor: "var(--color-ivory)", overflowY: "auto", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          {messages.map((msg) => {
            const isCustomer = msg.sender === "customer";
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isCustomer ? "flex-end" : "flex-start",
                  maxWidth: "75%",
                  backgroundColor: isCustomer ? "var(--color-gold)" : "var(--color-white)",
                  color: isCustomer ? "white" : "var(--color-obsidian)",
                  padding: "var(--space-3) var(--space-4)",
                  borderRadius: isCustomer ? "16px 16px 2px 16px" : "16px 16px 16px 2px",
                  boxShadow: "var(--shadow-xs)",
                }}
              >
                <div style={{ fontSize: "var(--text-xs)", lineHeight: 1.6 }}>{msg.text}</div>
                <div style={{ fontSize: "9px", opacity: 0.8, textAlign: "right", marginTop: "4px" }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Chat Input Form */}
        <form onSubmit={handleSendMessage} style={{ padding: "var(--space-4) var(--space-6)", backgroundColor: "var(--color-white)", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
          <button
            type="button"
            onClick={() => alert("Image & PDF attachment option.")}
            style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "var(--color-stone)" }}
            title="Attach File or Image"
          >
            📎
          </button>
          <input
            type="text"
            placeholder="Type your message to Peter..."
            className="form-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            style={{ flex: 1, fontSize: "var(--text-xs)" }}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Send ✉️
          </button>
        </form>
      </div>
    </div>
  );
}
