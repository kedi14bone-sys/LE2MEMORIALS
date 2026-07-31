"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function CustomerLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") || "/portal/dashboard";
  
  const { loginCustomer, user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already authenticated as customer, redirect
  useEffect(() => {
    if (!isAuthLoading && isAuthenticated && user?.role === "customer") {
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
      setEmailError("Please enter your email address.");
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        setEmailError("Please enter a valid email address.");
        isValid = false;
      }
    }

    if (!password) {
      setPasswordError("Please enter your password.");
      isValid = false;
    } else if (password.length < 4) {
      setPasswordError("Password must be at least 4 characters.");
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
      const response = await loginCustomer(email.trim(), password);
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
      {/* Header / Logo bar */}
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
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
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
                letterSpacing: "0.02em",
              }}
            >
              LE2 MEMORIALS
            </span>
          </div>
        </Link>
        <p style={{ color: "#64748B", fontSize: "0.95rem", marginTop: "0.5rem" }}>
          Client Portal • Track Orders, Production & Memorial Designs
        </p>
      </div>

      {/* Main Login Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "2.5rem 2rem",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)",
          border: "1px solid rgba(212, 175, 55, 0.25)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-display, Georgia, serif)",
              fontSize: "1.75rem",
              color: "#1A2530",
              marginBottom: "0.5rem",
              fontWeight: "700",
            }}
          >
            Customer Sign In
          </h1>
          <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: "1.5" }}>
            Access your memorial portal to view quote updates, installation schedules & warranties.
          </p>
        </div>

        {/* Global Error Alert Banner */}
        {authError && (
          <div
            id="auth-error-banner"
            role="alert"
            style={{
              backgroundColor: "#FEF2F2",
              borderLeft: "4px solid #EF4444",
              padding: "0.875rem 1rem",
              borderRadius: "6px",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span style={{ color: "#991B1B", fontSize: "0.875rem", fontWeight: "500" }}>
              {authError}
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email Input */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              htmlFor="customer-email"
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#1A2530",
                marginBottom: "0.375rem",
              }}
            >
              Email Address
            </label>
            <input
              id="customer-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
              }}
              placeholder="e.g. name@example.co.za"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                border: emailError ? "1.5px solid #EF4444" : "1px solid #CBD5E1",
                fontSize: "0.95rem",
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
            />
            {emailError && (
              <span style={{ color: "#EF4444", fontSize: "0.8rem", marginTop: "0.25rem", display: "block" }}>
                {emailError}
              </span>
            )}
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.375rem" }}>
              <label
                htmlFor="customer-password"
                style={{
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  color: "#1A2530",
                }}
              >
                Password
              </label>
              <Link
                href="/contact"
                style={{ fontSize: "0.8rem", color: "#D4AF37", textDecoration: "none", fontWeight: "500" }}
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="customer-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError("");
              }}
              placeholder="Enter your password"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                border: passwordError ? "1.5px solid #EF4444" : "1px solid #CBD5E1",
                fontSize: "0.95rem",
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
            />
            {passwordError && (
              <span style={{ color: "#EF4444", fontSize: "0.8rem", marginTop: "0.25rem", display: "block" }}>
                {passwordError}
              </span>
            )}
          </div>

          {/* Remember Me checkbox */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ accentColor: "#D4AF37", width: "16px", height: "16px", cursor: "pointer" }}
            />
            <label htmlFor="remember-me" style={{ fontSize: "0.85rem", color: "#475569", cursor: "pointer" }}>
              Remember this device for 30 days
            </label>
          </div>

          {/* Submit Button */}
          <button
            id="customer-login-btn"
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "0.875rem",
              borderRadius: "8px",
              backgroundColor: isSubmitting ? "#94A3B8" : "#1A2530",
              color: "#FFFFFF",
              fontWeight: "600",
              fontSize: "1rem",
              border: "none",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              transition: "all 0.2s ease",
              boxShadow: "0 4px 12px rgba(26, 37, 48, 0.2)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {isSubmitting ? (
              <>
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid #FFFFFF",
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                Signing in...
              </>
            ) : (
              "Sign In to Customer Portal"
            )}
          </button>
        </form>

        {/* Separator */}
        <div
          style={{
            margin: "1.75rem 0",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div style={{ flex: 1, height: "1px", backgroundColor: "#E2E8F0" }} />
          <span style={{ color: "#94A3B8", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            New Customer
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#E2E8F0" }} />
        </div>

        {/* Placeholder Registration link / Callout */}
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "0.875rem", color: "#475569", marginBottom: "0.75rem" }}>
            Don't have an online customer account yet?
          </p>
          <Link
            id="register-link"
            href="/portal/register"
            style={{
              display: "inline-block",
              width: "100%",
              padding: "0.75rem",
              borderRadius: "8px",
              border: "1px solid #D4AF37",
              backgroundColor: "#FFFDF5",
              color: "#854D0E",
              fontWeight: "600",
              fontSize: "0.9rem",
              textDecoration: "none",
              transition: "all 0.2s ease",
              boxSizing: "border-box",
            }}
          >
            Request Customer Account Access
          </Link>
        </div>
      </div>

      {/* Footer Info */}
      <div style={{ marginTop: "2rem", textAlign: "center", color: "#94A3B8", fontSize: "0.8rem" }}>
        <p>© 2026 LE2 Memorials (Pty) Ltd • Secure 256-Bit SSL Encrypted</p>
        <p style={{ marginTop: "0.25rem" }}>
          Need assistance? Call us at <a href="tel:0627336016" style={{ color: "#D4AF37", textDecoration: "none" }}>062 733 6016</a>
        </p>
      </div>

      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default function CustomerLoginPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "100vh", backgroundColor: "#FAF8F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p>Loading Portal...</p>
        </div>
      }
    >
      <CustomerLoginForm />
    </Suspense>
  );
}

