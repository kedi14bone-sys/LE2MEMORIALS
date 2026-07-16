"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Target date: August 1, 2026 00:00:00 SAST
const TARGET_DATE = new Date("2026-08-01T00:00:00+02:00");

export default function WelcomePage() {
  const router = useRouter();
  
  // Countdown state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "", // hidden field for basic spam protection
  });

  const [formState, setFormState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    errorMsg: string;
  }>({
    status: "idle",
    errorMsg: "",
  });

  // 1. Calculate time left and check expiration
  useEffect(() => {
    const calculateTime = () => {
      const difference = TARGET_DATE.getTime() - Date.now();
      
      if (difference <= 0) {
        setTimeLeft((prev) => ({ ...prev, isExpired: true }));
        // Automatic redirect to main website when target reached
        router.replace("/home");
        return true;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isExpired: false,
      });
      return false;
    };

    // Run immediately on mount
    const expired = calculateTime();
    if (expired) return;

    // Tick every second
    const interval = setInterval(() => {
      calculateTime();
    }, 1000);

    return () => clearInterval(interval);
  }, [router]);

  // 2. Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Honeypot spam protection check
    if (formData.honeypot) {
      // Silently ignore or show error
      setFormState({
        status: "error",
        errorMsg: "Spam submission detected.",
      });
      return;
    }

    // Client-side Validation
    if (formData.fullName.trim().length < 2) {
      setFormState({ status: "error", errorMsg: "Name must be at least 2 characters long." });
      return;
    }
    if (formData.phone.trim().length < 9) {
      setFormState({ status: "error", errorMsg: "Please enter a valid phone number." });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setFormState({ status: "error", errorMsg: "Please enter a valid email address." });
      return;
    }
    if (!formData.subject) {
      setFormState({ status: "error", errorMsg: "Please select a subject." });
      return;
    }
    if (formData.message.trim().length < 5) {
      setFormState({ status: "error", errorMsg: "Message must be at least 5 characters long." });
      return;
    }

    setFormState({ status: "loading", errorMsg: "" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormState({ status: "success", errorMsg: "" });
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
          honeypot: "",
        });
      } else {
        setFormState({
          status: "error",
          errorMsg: result.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setFormState({
        status: "error",
        errorMsg: "Failed to connect to the server. Please check your network connection.",
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // If already expired, render loading or redirecting to avoid layout flash
  if (timeLeft.isExpired) {
    return (
      <div 
        style={{
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center", 
          justifyContent: "center", 
          height: "100vh", 
          backgroundColor: "var(--color-obsidian)",
          color: "var(--color-white)",
          fontFamily: "var(--font-body)"
        }}
      >
        <div className="spinner" style={{ marginBottom: "20px" }}></div>
        <p>Redirecting to LE2 Memorials website...</p>
      </div>
    );
  }

  return (
    <div 
      style={{
        backgroundColor: "var(--color-obsidian)",
        color: "var(--color-white)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "var(--space-8) var(--space-4)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Background Granite Texture Overlay */}
      <div 
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle at 50% 50%, rgba(44, 44, 44, 0.4) 0%, rgba(26, 26, 26, 0.95) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* ── TOP NAV ─────────────────────────────────────────── */}
      <header 
        style={{ 
          width: "100%", 
          maxWidth: "1200px", 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          zIndex: 10,
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          paddingBottom: "var(--space-4)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image
            src="/Logo/Le2 Logo.png"
            alt="LE2 Memorials Logo"
            width={120}
            height={36}
            style={{ objectFit: "contain" }}
            priority
          />
        </div>
        <Link href="/home" className="btn btn-primary btn-sm">
          Enter Website →
        </Link>
      </header>

      {/* ── HERO & COUNTDOWN ───────────────────────────────── */}
      <main 
        style={{ 
          zIndex: 10, 
          width: "100%", 
          maxWidth: "720px", 
          textAlign: "center", 
          margin: "auto 0",
          padding: "var(--space-8) 0"
        }}
      >
        <span className="text-overline" style={{ color: "var(--color-gold)", letterSpacing: "var(--tracking-widest)" }}>
          Coming Soon
        </span>
        <h1 
          style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)", 
            color: "var(--color-white)", 
            lineHeight: 1.1,
            marginTop: "var(--space-2)",
            marginBottom: "var(--space-3)",
          }}
        >
          Welcome to LE2 Memorials
        </h1>
        <p 
          style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "var(--text-xl)", 
            color: "var(--color-gold-light)",
            fontStyle: "italic",
            marginBottom: "var(--space-6)"
          }}
        >
          Honouring Lives, Preserving Memories.
        </p>

        <p 
          style={{ 
            color: "var(--color-sand)", 
            fontSize: "var(--text-base)", 
            lineHeight: 1.6, 
            maxWidth: "600px", 
            margin: "0 auto var(--space-8) auto" 
          }}
        >
          Our new website is almost ready. We are preparing a beautiful online experience to help families honour and celebrate the lives of their loved ones.
        </p>

        {/* ── COUNTDOWN GRID ────────────────────────────────── */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(4, 1fr)", 
            gap: "var(--space-4)", 
            maxWidth: "500px", 
            margin: "0 auto var(--space-12) auto" 
          }}
        >
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map((item, index) => (
            <div 
              key={index} 
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid var(--color-gold-dark)",
                borderRadius: "var(--radius-md)",
                padding: "var(--space-4) var(--space-2)",
                boxShadow: "inset 0 0 10px rgba(184, 150, 46, 0.05)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div 
                style={{ 
                  fontFamily: "var(--font-display)", 
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)", 
                  fontWeight: "bold",
                  color: "var(--color-gold-light)",
                  lineHeight: 1
                }}
              >
                {String(item.value).padStart(2, "0")}
              </div>
              <div 
                style={{ 
                  fontSize: "10px", 
                  color: "var(--color-sand)", 
                  textTransform: "uppercase", 
                  letterSpacing: "1px",
                  marginTop: "var(--space-2)" 
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── ENQUIRY FORM ───────────────────────────────────── */}
        <div 
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-8)",
            maxWidth: "600px",
            margin: "0 auto",
            textAlign: "left",
            boxShadow: "var(--shadow-xl)"
          }}
        >
          <h3 
            style={{ 
              fontFamily: "var(--font-display)", 
              fontSize: "var(--text-2xl)", 
              color: "var(--color-white)",
              marginBottom: "var(--space-2)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
              paddingBottom: "var(--space-3)" 
            }}
          >
            Leave a Message / Enquiry
          </h3>
          <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", marginBottom: "var(--space-6)" }}>
            Need help or have questions? Get in touch with our team directly.
          </p>

          {formState.status === "success" ? (
            <div 
              style={{ 
                backgroundColor: "rgba(45, 106, 79, 0.1)", 
                border: "1px solid var(--color-success)", 
                borderRadius: "var(--radius-md)", 
                padding: "var(--space-6)",
                textAlign: "center"
              }}
            >
              <svg width="48" height="48" fill="none" stroke="var(--color-success)" strokeWidth="2" viewBox="0 0 24 24" style={{ margin: "0 auto var(--space-4) auto" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h4 style={{ color: "var(--color-white)", marginBottom: "var(--space-2)" }}>Enquiry Sent Successfully</h4>
              <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", margin: 0 }}>
                Thank you for contacting LE2 Memorials. We will get back to you as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              {/* Honeypot Spam Protection (Hidden) */}
              <div style={{ display: "none" }}>
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => handleInputChange("honeypot", e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Name & Phone in grid on larger screens */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--space-4)" }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="welcome-name" style={{ color: "var(--color-sand)" }}>Full Name *</label>
                  <input
                    type="text"
                    id="welcome-name"
                    required
                    placeholder="e.g. Sipho Nkosi"
                    className="form-input"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    style={{ backgroundColor: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.15)", color: "white" }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="welcome-phone" style={{ color: "var(--color-sand)" }}>Phone Number *</label>
                  <input
                    type="tel"
                    id="welcome-phone"
                    required
                    placeholder="e.g. 062 733 6016"
                    className="form-input"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    style={{ backgroundColor: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.15)", color: "white" }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--space-4)" }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="welcome-email" style={{ color: "var(--color-sand)" }}>Email Address *</label>
                  <input
                    type="email"
                    id="welcome-email"
                    required
                    placeholder="e.g. name@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    style={{ backgroundColor: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.15)", color: "white" }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="welcome-subject" style={{ color: "var(--color-sand)" }}>Subject *</label>
                  <select
                    id="welcome-subject"
                    required
                    className="form-select"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    style={{ backgroundColor: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.15)", color: "white" }}
                  >
                    <option value="" disabled style={{ color: "#7a7067" }}>Select a subject...</option>
                    <option value="Tombstone Quote Request" style={{ color: "black" }}>Tombstone Quote Request</option>
                    <option value="Lay-by Plan Enquiry" style={{ color: "black" }}>Lay-by Plan Enquiry</option>
                    <option value="Cemetery Installation Query" style={{ color: "black" }}>Cemetery Installation Query</option>
                    <option value="Other / General Enquiry" style={{ color: "black" }}>Other / General Enquiry</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="welcome-message" style={{ color: "var(--color-sand)" }}>Message *</label>
                <textarea
                  id="welcome-message"
                  required
                  placeholder="How can we help you? Let us know the details..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  style={{ 
                    backgroundColor: "rgba(0,0,0,0.2)", 
                    border: "1px solid rgba(255,255,255,0.15)", 
                    color: "white",
                    minHeight: "100px"
                  }}
                />
              </div>

              {formState.status === "error" && (
                <div 
                  style={{ 
                    color: "var(--color-error)", 
                    fontSize: "var(--text-sm)", 
                    padding: "var(--space-3)", 
                    backgroundColor: "rgba(139, 26, 26, 0.1)", 
                    border: "1px solid var(--color-error)", 
                    borderRadius: "var(--radius-sm)" 
                  }}
                >
                  {formState.errorMsg}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary btn-lg" 
                disabled={formState.status === "loading"}
                style={{ width: "100%", marginTop: "var(--space-2)" }}
              >
                {formState.status === "loading" ? "Sending Enquiry..." : "Send Enquiry"}
              </button>
            </form>
          )}
        </div>
      </main>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer 
        style={{ 
          width: "100%", 
          maxWidth: "1200px", 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          flexWrap: "wrap",
          gap: "var(--space-4)",
          zIndex: 10,
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          paddingTop: "var(--space-4)",
          fontSize: "var(--text-xs)",
          color: "var(--color-stone)"
        }}
      >
        <div>
          © {new Date().getFullYear()} LE2 Memorials (Pty) Ltd. Phone: 062 733 6016 | Email: info@le2memorials.co.za
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-end" }}>
          <div>
            Website designed and developed by <a href="https://www.awaitsi.co.za" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold)", textDecoration: "none" }}>Awaitsi</a>
          </div>
          <div>
            Contact: <a href="tel:0655443979" style={{ color: "inherit", textDecoration: "none" }}>065 544 3979</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
