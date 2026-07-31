"use client";

import React, { useState } from "react";
import Link from "next/link";
import { authService } from "@/lib/auth/authService";

export default function CustomerRegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quoteReference, setQuoteReference] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !quoteReference) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setIsSubmitting(true);

    try {
      const res = await authService.registerPlaceholder({
        fullName,
        email,
        phone,
        quoteReference,
      });
      if (res.success) {
        setSubmitted(true);
      }
    } catch {
      setError("Failed to submit account request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--color-ivory, #FAF8F5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "var(--space-6, 1.5rem)",
        fontFamily: "var(--font-body, system-ui, sans-serif)",
      }}
    >
      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <Link href="/home" style={{ textDecoration: "none" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem" }}>
            <span
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "#1A2530",
                color: "#D4AF37",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "1.25rem",
                border: "2px solid #D4AF37",
              }}
            >
              LE2
            </span>
            <span
              style={{
                fontFamily: "var(--font-display, Georgia, serif)",
                fontSize: "1.75rem",
                fontWeight: "700",
                color: "#1A2530",
              }}
            >
              LE2 MEMORIALS
            </span>
          </div>
        </Link>
        <p style={{ color: "#64748B", fontSize: "0.95rem", marginTop: "0.5rem" }}>
          Customer Account Access Request
        </p>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "2.5rem 2rem",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.06)",
          border: "1px solid rgba(212, 175, 55, 0.25)",
        }}
      >
        {!submitted ? (
          <>
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <h1
                style={{
                  fontFamily: "var(--font-display, Georgia, serif)",
                  fontSize: "1.6rem",
                  color: "#1A2530",
                  marginBottom: "0.5rem",
                  fontWeight: "700",
                }}
              >
                Request Account Setup
              </h1>
              <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: "1.5" }}>
                Online customer registration is verified by quote or invoice reference to ensure private tracking of your memorial.
              </p>
            </div>

            {error && (
              <div
                style={{
                  backgroundColor: "#FEF2F2",
                  color: "#991B1B",
                  padding: "0.75rem 1rem",
                  borderRadius: "6px",
                  fontSize: "0.85rem",
                  marginBottom: "1rem",
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#1A2530", marginBottom: "0.375rem" }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sipho Nkosi"
                  style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }}
                />
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#1A2530", marginBottom: "0.375rem" }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sipho@example.co.za"
                  style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }}
                />
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#1A2530", marginBottom: "0.375rem" }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 082 123 4567"
                  style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }}
                />
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#1A2530", marginBottom: "0.375rem" }}>
                  Quote / Order Reference Number *
                </label>
                <input
                  type="text"
                  required
                  value={quoteReference}
                  onChange={(e) => setQuoteReference(e.target.value)}
                  placeholder="e.g. QT-2026-8812"
                  style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #CBD5E1" }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  width: "100%",
                  padding: "0.875rem",
                  borderRadius: "8px",
                  backgroundColor: "#D4AF37",
                  color: "#1A2530",
                  fontWeight: "700",
                  fontSize: "1rem",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {isSubmitting ? "Submitting Access Request..." : "Submit Access Request"}
              </button>
            </form>

            <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
              <Link href="/portal/login" style={{ color: "#1A2530", fontSize: "0.875rem", fontWeight: "600" }}>
                ← Return to Client Login
              </Link>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "#D1FAE5",
                color: "#059669",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem auto",
                fontSize: "1.75rem",
              }}
            >
              ✓
            </div>
            <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.5rem", color: "#1A2530", marginBottom: "0.5rem" }}>
              Request Received
            </h2>
            <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "1.5rem" }}>
              Thank you, {fullName}. Our memorial consultant will verify reference <strong>{quoteReference}</strong> and send your portal setup credentials via email within 24 hours.
            </p>
            <Link
              href="/portal/login"
              style={{
                display: "inline-block",
                padding: "0.75rem 1.5rem",
                borderRadius: "8px",
                backgroundColor: "#1A2530",
                color: "#FFFFFF",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
