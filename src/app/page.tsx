"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

// Target date: August 1, 2026 00:00:00 SAST (GMT+2)
const TARGET_DATE = new Date("2026-08-01T00:00:00+02:00");

export default function WelcomePage() {
  const [visible, setVisible] = useState(false);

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
    honeypot: "",
  });

  const [formState, setFormState] = useState({
    status: "idle",
    errorMsg: "",
  });

  // Trigger entrance animations
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  // Countdown logic
  useEffect(() => {
    const calculateTime = () => {
      const difference = TARGET_DATE.getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft((prev) => ({ ...prev, isExpired: true }));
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

    const expired = calculateTime();
    if (expired) return;

    const interval = setInterval(() => {
      calculateTime();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) {
      setFormState({
        status: "error",
        errorMsg: "Spam submission detected.",
      });
      return;
    }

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
    } catch (err) {
      setFormState({
        status: "error",
        errorMsg: "Failed to connect to the server. Please check your network connection.",
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <style>{`
        @keyframes le2-float-1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33%       { transform: translate(12px, -18px) rotate(3deg); }
          66%       { transform: translate(-8px, 10px) rotate(-2deg); }
        }
        @keyframes le2-float-2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          40%       { transform: translate(-14px, 12px) rotate(-4deg); }
          70%       { transform: translate(10px, -8px) rotate(2deg); }
        }
        @keyframes le2-float-3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%       { transform: translate(6px, -14px) scale(1.06); }
        }
        @keyframes le2-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes le2-pulse-ring {
          0%   { transform: scale(1); opacity: 0.6; }
          70%  { transform: scale(1.35); opacity: 0; }
          100% { transform: scale(1.35); opacity: 0; }
        }

        .le2-glass-card {
          background: rgba(255, 255, 255, 0.035);
          backdrop-filter: blur(24px) saturate(130%);
          -webkit-backdrop-filter: blur(24px) saturate(130%);
          border: 1px solid rgba(184, 150, 46, 0.2);
          border-radius: 24px;
          box-shadow:
            0 8px 40px rgba(0, 0, 0, 0.55),
            0 0 0 1px rgba(255, 255, 255, 0.04) inset,
            0 1px 0 rgba(255, 255, 255, 0.08) inset;
        }

        .le2-gold-shimmer {
          background: linear-gradient(
            90deg,
            #c9a84c 0%,
            #f0d98a 35%,
            #d4af5a 55%,
            #c9a84c 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: le2-shimmer 4.5s linear infinite;
        }

        .le2-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        .le2-form-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: #ffffff;
          outline: none;
          transition: all 0.3s ease;
        }

        .le2-form-input:focus {
          border-color: #B8962E;
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 0 0 3px rgba(184, 150, 46, 0.15);
        }

        .le2-submit-btn {
          width: 100%;
          background: linear-gradient(90deg, #8A6F1E, #D4AF5A);
          border: none;
          border-radius: 8px;
          padding: 0.85rem;
          color: #ffffff;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(184, 150, 46, 0.2);
        }

        .le2-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(184, 150, 46, 0.35);
          background: linear-gradient(90deg, #B8962E, #f0d98a);
        }

        .le2-submit-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .le2-submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

      {/* Root Container */}
      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#111010",
          overflow: "hidden",
          fontFamily: "var(--font-body)",
        }}
      >
        {/* Gradient mesh background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(184,150,46,0.09) 0%, transparent 70%), " +
              "radial-gradient(ellipse 60% 50% at 85% 85%, rgba(184,150,46,0.06) 0%, transparent 55%), " +
              "radial-gradient(ellipse 45% 40% at 15% 65%, rgba(255,255,255,0.02) 0%, transparent 50%)",
            zIndex: 0,
          }}
        />

        {/* Floating ambient orbs */}
        <div
          className="le2-orb"
          style={{
            width: 520,
            height: 520,
            top: "-18%",
            left: "-12%",
            background: "rgba(184,150,46,0.07)",
            animation: "le2-float-1 16s ease-in-out infinite",
            zIndex: 0,
          }}
        />
        <div
          className="le2-orb"
          style={{
            width: 400,
            height: 400,
            bottom: "30%",
            right: "-10%",
            background: "rgba(184,150,46,0.055)",
            animation: "le2-float-2 20s ease-in-out infinite",
            zIndex: 0,
          }}
        />

        {/* Decor corner lines */}
        {[
          { top: 28, left: 28, transform: "rotate(0deg)" },
          { top: 28, right: 28, transform: "rotate(90deg)" },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              ...pos,
              width: 44,
              height: 44,
              borderTop: "1.5px solid rgba(184,150,46,0.28)",
              borderLeft: "1.5px solid rgba(184,150,46,0.28)",
              zIndex: 1,
              opacity: visible ? 1 : 0,
              transition: `opacity 1s ease ${0.9 + i * 0.12}s`,
            }}
          />
        ))}

        {/* Main Content Area */}
        <main
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "clamp(3rem, 8vw, 6rem) clamp(1.5rem, 5vw, 3rem) clamp(6rem, 12vw, 8rem) clamp(1.5rem, 5vw, 3rem)",
            maxWidth: 800,
            width: "100%",
          }}
        >
          {/* Overline Label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "2.5rem",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.85s ease 0.1s, transform 0.85s ease 0.1s",
            }}
          >
            <span style={{ display: "block", width: 40, height: 1, background: "linear-gradient(90deg, transparent, var(--color-gold))" }} />
            <span style={{ fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--color-gold)" }}>
              Est. 2026 &nbsp;·&nbsp; South Africa
            </span>
            <span style={{ display: "block", width: 40, height: 1, background: "linear-gradient(90deg, var(--color-gold), transparent)" }} />
          </div>

          {/* Logo Glassmorphism Card */}
          <div
            className="le2-glass-card"
            style={{
              position: "relative",
              padding: "clamp(2rem, 5vw, 3.5rem) clamp(2.5rem, 8vw, 5rem)",
              marginBottom: "3rem",
              opacity: visible ? 1 : 0,
              transform: visible ? "scale(1)" : "scale(0.86)",
              transition: "opacity 1s cubic-bezier(0.16,1,0.3,1) 0.25s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.25s",
              boxShadow: "0 10px 45px rgba(0,0,0,0.6), 0 0 30px rgba(244, 160, 26, 0.15)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 24,
                border: "1px solid rgba(244,160,26,0.25)",
                animation: "le2-pulse-ring 3.2s ease-out infinite",
                pointerEvents: "none",
              }}
            />
            <Image
              src="/Logo/Le2 Logo 2.png"
              alt="LE2 Memorials"
              width={360}
              height={135}
              style={{
                objectFit: "contain",
                width: "clamp(220px, 45vw, 360px)",
                height: "auto",
                filter: "drop-shadow(0 4px 24px rgba(244,160,26,0.25))",
              }}
              priority
            />
          </div>

          {/* Main Heading */}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.2rem, 6vw, 3.8rem)",
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
              color: "var(--color-white)",
              marginBottom: "1rem",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.9s ease 0.48s, transform 0.9s ease 0.48s",
            }}
          >
            Honouring Lives, <br />
            <em className="le2-gold-shimmer">Preserving Memories</em>
          </h1>

          {/* Supporting paragraph */}
          <p
            style={{
              color: "var(--color-sand)",
              fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)",
              lineHeight: 1.8,
              maxWidth: 580,
              margin: "0 auto 2.5rem auto",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(18px)",
              transition: "opacity 0.9s ease 0.65s, transform 0.9s ease 0.65s",
            }}
          >
            LE2 Memorials provides quality tombstones, memorials, and compassionate service to families across South Africa. We help celebrate and preserve the legacy of your loved ones with timeless craftsmanship.
          </p>

          {/* Countdown Grid or Live Status */}
          <div
            style={{
              width: "100%",
              maxWidth: 500,
              margin: "0 auto 3.5rem auto",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.9s ease 0.75s, transform 0.9s ease 0.75s",
            }}
          >
            {timeLeft.isExpired ? (
              <div
                style={{
                  padding: "1.25rem 2rem",
                  background: "rgba(184, 150, 46, 0.08)",
                  border: "1px solid var(--color-gold)",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(184, 150, 46, 0.15)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.2rem, 3.5vw, 1.6rem)",
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    color: "var(--color-gold-light)",
                    textTransform: "uppercase",
                  }}
                >
                  Our website is now live.
                </span>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--color-stone)",
                    fontWeight: 600,
                    marginBottom: "0.25rem",
                  }}
                >
                  Website Launch Countdown
                </span>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))",
                    gap: "clamp(0.25rem, 2vw, 0.75rem)",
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
                        border: "1px solid rgba(184, 150, 46, 0.25)",
                        borderRadius: "12px",
                        padding: "0.75rem 0.25rem",
                        boxShadow: "inset 0 0 10px rgba(184, 150, 46, 0.05)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
                          fontWeight: "bold",
                          color: "var(--color-gold-light)",
                          lineHeight: 1,
                        }}
                      >
                        {String(item.value).padStart(2, "0")}
                      </div>
                      <div
                        style={{
                          fontSize: "9px",
                          color: "var(--color-sand)",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          marginTop: "0.35rem",
                          fontWeight: 500,
                        }}
                      >
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Enquiry Form */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "24px",
              padding: "clamp(1.5rem, 5vw, 2.5rem)",
              maxWidth: 600,
              width: "100%",
              margin: "0 auto",
              textAlign: "left",
              boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.9s ease 0.85s, transform 0.9s ease 0.85s",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-2xl)",
                color: "var(--color-white)",
                marginBottom: "0.5rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                paddingBottom: "0.75rem",
              }}
            >
              Leave a Message / Enquiry
            </h3>
            <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", marginBottom: "1.5rem" }}>
              Need help or have questions? Get in touch with our team directly.
            </p>

            {formState.status === "success" ? (
              <div
                style={{
                  backgroundColor: "rgba(45, 106, 79, 0.1)",
                  border: "1px solid var(--color-success)",
                  borderRadius: "12px",
                  padding: "2rem",
                  textAlign: "center",
                }}
              >
                <svg width="48" height="48" fill="none" stroke="var(--color-success)" strokeWidth="2" viewBox="0 0 24 24" style={{ margin: "0 auto 1rem auto" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h4 style={{ color: "var(--color-white)", marginBottom: "0.5rem", fontWeight: 600 }}>Enquiry Sent Successfully</h4>
                <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", margin: 0, lineHeight: 1.5 }}>
                  Thank you for contacting LE2 Memorials. We will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Honeypot Spam Protection */}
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

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <label htmlFor="welcome-name" style={{ color: "var(--color-sand)", fontSize: "0.8rem", fontWeight: 500 }}>Full Name *</label>
                    <input
                      type="text"
                      id="welcome-name"
                      required
                      placeholder="e.g. Sipho Nkosi"
                      className="le2-form-input"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <label htmlFor="welcome-phone" style={{ color: "var(--color-sand)", fontSize: "0.8rem", fontWeight: 500 }}>Phone Number *</label>
                    <input
                      type="tel"
                      id="welcome-phone"
                      required
                      placeholder="e.g. 062 733 6016"
                      className="le2-form-input"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <label htmlFor="welcome-email" style={{ color: "var(--color-sand)", fontSize: "0.8rem", fontWeight: 500 }}>Email Address *</label>
                    <input
                      type="email"
                      id="welcome-email"
                      required
                      placeholder="e.g. name@example.com"
                      className="le2-form-input"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <label htmlFor="welcome-subject" style={{ color: "var(--color-sand)", fontSize: "0.8rem", fontWeight: 500 }}>Subject *</label>
                    <select
                      id="welcome-subject"
                      required
                      className="le2-form-input"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      style={{ color: formData.subject ? "#ffffff" : "#a1a1aa" }}
                    >
                      <option value="" disabled style={{ color: "rgba(255,255,255,0.4)" }}>Select a subject...</option>
                      <option value="Tombstone Quote Request" style={{ color: "#000000" }}>Tombstone Quote Request</option>
                      <option value="Lay-by Plan Enquiry" style={{ color: "#000000" }}>Lay-by Plan Enquiry</option>
                      <option value="Cemetery Installation Query" style={{ color: "#000000" }}>Cemetery Installation Query</option>
                      <option value="Other / General Enquiry" style={{ color: "#000000" }}>Other / General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  <label htmlFor="welcome-message" style={{ color: "var(--color-sand)", fontSize: "0.8rem", fontWeight: 500 }}>Message *</label>
                  <textarea
                    id="welcome-message"
                    required
                    placeholder="How can we help you? Let us know the details..."
                    className="le2-form-input"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    style={{ minHeight: "110px", resize: "vertical" }}
                  />
                </div>

                {formState.status === "error" && (
                  <div
                    style={{
                      color: "var(--color-error)",
                      fontSize: "var(--text-sm)",
                      padding: "0.75rem",
                      backgroundColor: "rgba(139, 26, 26, 0.1)",
                      border: "1px solid var(--color-error)",
                      borderRadius: "8px",
                    }}
                  >
                    {formState.errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="le2-submit-btn"
                  disabled={formState.status === "loading"}
                >
                  {formState.status === "loading" ? "Sending Enquiry..." : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer
          style={{
            position: "relative",
            width: "100%",
            zIndex: 10,
            padding: "1.5rem clamp(1.5rem, 5vw, 3rem)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            borderTop: "1px solid rgba(255,255,255,0.04)",
            fontSize: "0.7rem",
            color: "var(--color-stone)",
            backgroundColor: "#0d0c0c",
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 1.1s",
          }}
        >
          <span>
            &copy; 2026 LE2 Memorials (Pty) Ltd. &nbsp;&middot;&nbsp; Phone: 062 733 6016 &nbsp;&middot;&nbsp; Email: info@le2memorials.co.za
          </span>
          <span>
            Website designed and developed by <a href="https://www.awaitsi.co.za" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold)", textDecoration: "none" }}>Awaitsi</a> &nbsp;&middot;&nbsp; Contact: <a href="tel:0655443979" style={{ color: "inherit", textDecoration: "none" }}>065 544 3979</a>
          </span>
        </footer>
      </div>
    </>
  );
}