"use client";

import React, { useState } from "react";
import { usePortal } from "@/context/PortalContext";

export default function SettingsAndFamilyPage() {
  const { customer, updateCustomerProfile, familyMembers, inviteFamilyMember, resetAllPortalData } = usePortal();

  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [address, setAddress] = useState(customer.address);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Viewer");

  const handleInviteFamily = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    inviteFamilyMember(inviteEmail.trim(), inviteRole);
    setInviteEmail("");
    alert(`Invitation sent to ${inviteEmail} as ${inviteRole}!`);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({ name, email, phone, address });
    alert("Profile details updated successfully across the portal!");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Account & Collaboration</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Profile & Family Collaboration Settings
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Manage personal details, notification preferences, and invite family members to contribute payments or review design proofs.
            </p>
          </div>

          <button
            onClick={() => {
              if (confirm("Reset all portal demo state to defaults?")) {
                resetAllPortalData();
                window.location.reload();
              }
            }}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: "11px" }}
          >
            🔄 Reset Demo Data
          </button>
        </div>
      </div>

      {/* SETTINGS SPLIT LAYOUT (PROFILE LEFT, FAMILY COLLABORATION RIGHT) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "var(--space-6)" }} className="settings-layout">
        {/* PERSONAL PROFILE FORM */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginBottom: "var(--space-4)" }}>
            Personal Account Details
          </h2>

          <form onSubmit={handleSaveProfile} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }} className="grid-2">
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Full Name</label>
                <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} style={{ fontSize: "var(--text-xs)" }} />
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Email Address</label>
                <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} style={{ fontSize: "var(--text-xs)" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }} className="grid-2">
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Phone Number</label>
                <input type="tel" className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ fontSize: "var(--text-xs)" }} />
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Physical Address</label>
                <input type="text" className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} style={{ fontSize: "var(--text-xs)" }} />
              </div>
            </div>

            {/* Notification Preferences */}
            <div style={{ marginTop: "var(--space-4)", paddingTop: "var(--space-4)", borderTop: "1px solid var(--color-ivory)" }}>
              <h3 style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-obsidian)", marginBottom: "var(--space-3)" }}>
                Smart Notification Preferences
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {[
                  "SMS & WhatsApp alerts when workshop posts new photos",
                  "Email receipt notification whenever lay-by payment is processed",
                  "Cemetery permit & document status update alerts",
                  "Installation date confirmation notifications",
                ].map((pref, i) => (
                  <label key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-xs)", color: "var(--color-stone)", cursor: "pointer" }}>
                    <input type="checkbox" defaultChecked style={{ accentColor: "var(--color-gold)" }} />
                    <span>{pref}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start", marginTop: "var(--space-2)" }}>
              Save Profile Changes 💾
            </button>
          </form>
        </div>

        {/* FAMILY COLLABORATION ROLES */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <span className="text-overline" style={{ color: "var(--color-gold)" }}>Shared Access</span>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-obsidian)", marginTop: "4px", marginBottom: "var(--space-4)" }}>
            Family Collaboration
          </h3>

          <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.5, marginBottom: "var(--space-4)" }}>
            Invite family members to view workshop photos, contribute lay-by payments, or approve inscription proofs.
          </p>

          {/* Invite form */}
          <form onSubmit={handleInviteFamily} style={{ backgroundColor: "var(--color-ivory)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)", marginBottom: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)" }}>Invite Family Member</div>
            <input
              type="email"
              placeholder="Family member email address..."
              className="form-input"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              style={{ fontSize: "var(--text-xs)" }}
            />
            <select className="form-select" value={inviteRole} onChange={(e) => setInviteRole(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
              <option>Viewer (Read-only status & photos)</option>
              <option>Payer & Approver (Can pay lay-by & approve proof)</option>
            </select>
            <button type="submit" className="btn btn-primary btn-sm">
              Send Invite ✉️
            </button>
          </form>

          {/* Family members list */}
          <h4 style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)", textTransform: "uppercase", marginBottom: "var(--space-3)" }}>
            Active Family Members ({familyMembers.length})
          </h4>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {familyMembers.map((m) => (
              <div
                key={m.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "var(--space-3) var(--space-4)",
                  backgroundColor: "var(--color-ivory)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "var(--text-xs)",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: "var(--color-obsidian)" }}>{m.name}</div>
                  <div style={{ fontSize: "10px", color: "var(--color-stone)" }}>{m.email}</div>
                </div>
                <span className="badge badge-premium" style={{ fontSize: "9px" }}>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .settings-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
