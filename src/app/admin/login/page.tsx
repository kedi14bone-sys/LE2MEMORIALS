"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") || "/admin/dashboard";

  const { loginAdmin, user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already authenticated as admin, redirect to admin dashboard
  useEffect(() => {
    if (!isAuthLoading && isAuthenticated && user?.role === "admin") {
      router.push(redirectTo);
    }
  }, [isAuthenticated, isAuthLoading, user, redirectTo, router]);

  const validateForm = (): boolean => {
    let isValid = true;
    setEmailError("");
    setPasswordError("");
    setAuthError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError("Please enter admin email.");
      isValid = false;
    }
    if (!password) {
      setPasswordError("Please enter admin password.");
      isValid = false;
    }
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setAuthError("");

    try {
      const response = await loginAdmin(email.trim(), password);
      if (response.success) {
        router.push(redirectTo);
      } else {
        setAuthError(response.error || "Invalid email or password");
      }
    } catch (err) {
      setAuthError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const autofillCredentials = () => {
    setEmail("admin@le2memorials.co.za");
    setPassword("Admin@123");
    setEmailError("");
    setPasswordError("");
    setAuthError("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0F172A", // Dark Slate executive theme
        color: "#F8FAFC",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "1.5rem",
        fontFamily: "var(--font-body, system-ui, sans-serif)",
      }}
    >
      {/* Brand Header */}
      <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
        <Link href="/home" style={{ textDecoration: "none" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem" }}>
            <span
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "#1E293B",
                color: "#D4AF37",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "1.25rem",
                border: "2px solid #D4AF37",
                boxShadow: "0 0 15px rgba(212, 175, 55, 0.3)",
              }}
            >
              LE2
            </span>
            <span
              style={{
                fontFamily: "var(--font-display, Georgia, serif)",
                fontSize: "1.85rem",
                fontWeight: "700",
                color: "#FFFFFF",
                letterSpacing: "0.03em",
              }}
            >
              LE2 MEMORIALS
            </span>
          </div>
        </Link>
        <p style={{ color: "#94A3B8", fontSize: "0.9rem", marginTop: "0.5rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Executive Operations & Management System
        </p>
      </div>

      {/* Admin Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#1E293B",
          borderRadius: "16px",
          padding: "2.5rem 2rem",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(212, 175, 55, 0.3)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              backgroundColor: "rgba(212, 175, 55, 0.1)",
              color: "#D4AF37",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 0.75rem auto",
              border: "1px solid rgba(212, 175, 55, 0.3)",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display, Georgia, serif)",
              fontSize: "1.6rem",
              color: "#FFFFFF",
              marginBottom: "0.375rem",
              fontWeight: "700",
            }}
          >
            Administrator Login
          </h1>
          <p style={{ color: "#94A3B8", fontSize: "0.85rem" }}>
            Restricted access for LE2 Memorials authorized staff only.
          </p>
        </div>

        {/* Global Error Banner */}
        {authError && (
          <div
            id="admin-auth-error-banner"
            role="alert"
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              borderLeft: "4px solid #EF4444",
              padding: "0.875rem 1rem",
              borderRadius: "6px",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span style={{ color: "#FCA5A5", fontSize: "0.875rem", fontWeight: "500" }}>
              {authError}
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              htmlFor="admin-email"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#CBD5E1",
                marginBottom: "0.375rem",
              }}
            >
              Administrator Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
              }}
              placeholder="admin@le2memorials.co.za"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                backgroundColor: "#0F172A",
                border: emailError ? "1.5px solid #EF4444" : "1px solid #334155",
                color: "#FFFFFF",
                fontSize: "0.95rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            {emailError && (
              <span style={{ color: "#EF4444", fontSize: "0.8rem", marginTop: "0.25rem", display: "block" }}>
                {emailError}
              </span>
            )}
          </div>

          {/* Password */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label
              htmlFor="admin-password"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#CBD5E1",
                marginBottom: "0.375rem",
              }}
            >
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError("");
              }}
              placeholder="••••••••••••"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                backgroundColor: "#0F172A",
                border: passwordError ? "1.5px solid #EF4444" : "1px solid #334155",
                color: "#FFFFFF",
                fontSize: "0.95rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            {passwordError && (
              <span style={{ color: "#EF4444", fontSize: "0.8rem", marginTop: "0.25rem", display: "block" }}>
                {passwordError}
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            id="admin-login-btn"
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "0.875rem",
              borderRadius: "8px",
              backgroundColor: isSubmitting ? "#64748B" : "#D4AF37",
              color: "#0F172A",
              fontWeight: "700",
              fontSize: "1rem",
              border: "none",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              transition: "all 0.2s ease",
              boxShadow: "0 4px 14px rgba(212, 175, 55, 0.25)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {isSubmitting ? "Verifying Credentials..." : "Authenticate as Admin"}
          </button>
        </form>

        {/* Quick Credentials autofill for testing / initial deployment */}
        <div style={{ marginTop: "1.75rem", paddingTop: "1.25rem", borderTop: "1px solid #334155", textAlign: "center" }}>
          <button
            id="autofill-admin-btn"
            type="button"
            onClick={autofillCredentials}
            style={{
              background: "none",
              border: "1px stroke rgba(212, 175, 55, 0.4)",
              color: "#D4AF37",
              fontSize: "0.8rem",
              cursor: "pointer",
              textDecoration: "underline",
              opacity: 0.9,
            }}
          >
            🔑 Autofill Initial Deployment Admin Credentials
          </button>
        </div>
      </div>

      <div style={{ marginTop: "2rem", color: "#64748B", fontSize: "0.8rem" }}>
        LE2 Executive Portal • Restricted Access
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "100vh", backgroundColor: "#0F172A", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ color: "#D4AF37" }}>Loading Executive Portal...</p>
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}

