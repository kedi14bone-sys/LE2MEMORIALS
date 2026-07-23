"use client";

import React, { useState } from "react";
import Link from "next/link";

const BUSINESS = {
  phone: "062 733 6016",
  whatsapp: "27627336016",
  email: "info@le2memorials.co.za",
  address: "Johannesburg, Gauteng, South Africa",
  hours: "Mon–Fri: 08:00–17:00 | Sat: 09:00–13:00 | Sun: Closed",
  provinces: ["Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "North West", "Free State"],
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    province: "",
    subject: "",
    message: "",
    preferWhatsApp: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Save as a general enquiry to bookings database
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName: formData.name,
          contactPhone: formData.phone,
          contactEmail: formData.email,
          productCode: "ENQUIRY",
          productName: `General Enquiry: ${formData.subject || "Contact Form"}`,
          cemeteryLocation: "Not specified",
          installationProvince: formData.province || "Not specified",
          expectedUnveilingDate: "",
          amount: 0,
          additionalNotes: formData.message,
        }),
      });

      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.error || "Failed to send message. Please try WhatsApp instead.");
      }
    } catch {
      setError("Failed to send. Please contact us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh" }}>

      {/* ── PAGE HEADER ──────────────────────────────────────── */}
      <div
        style={{
          backgroundColor: "var(--color-obsidian)",
          padding: "var(--space-16) 0 var(--space-10)",
          textAlign: "center",
        }}
      >
        <div className="container" style={{ maxWidth: "640px" }}>
          <span className="text-overline" style={{ color: "var(--color-gold)" }}>Connect With Us</span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-4xl)",
              color: "var(--color-white)",
              marginTop: "var(--space-3)",
            }}
          >
            Contact Our Stonemasons
          </h1>
          <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
          <p style={{ color: "var(--color-sand)", lineHeight: 1.7 }}>
            Reach out to schedule a cemetery site evaluation, request a custom design, or ask any question. Our consultants respond within 24 hours.
          </p>
        </div>
      </div>

      {/* ── QUICK CONTACT STRIP ──────────────────────────────── */}
      <div style={{ backgroundColor: "var(--color-gold)", padding: "var(--space-5) 0" }}>
        <div className="container" style={{ display: "flex", gap: "var(--space-8)", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { icon: "📞", label: "Call Us", val: BUSINESS.phone, href: `tel:${BUSINESS.phone.replace(/\s/g, "")}` },
            { icon: "💬", label: "WhatsApp", val: "Chat Now", href: `https://wa.me/${BUSINESS.whatsapp}?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20make%20an%20enquiry.` },
            { icon: "📧", label: "Email", val: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
                color: "var(--color-obsidian)",
                textDecoration: "none",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--weight-semibold)",
                transition: "opacity var(--duration-fast)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <span style={{ fontSize: "1.4rem" }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: "10px", textTransform: "uppercase", opacity: 0.7 }}>{item.label}</div>
                <div>{item.val}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ─────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-ivory)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "var(--space-12)", alignItems: "start" }}>

            {/* ── LEFT: Info ───────────────────────────────── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)" }}>
                  How Can We Help?
                </h2>
                <p style={{ color: "var(--color-stone)", lineHeight: 1.8, marginTop: "var(--space-3)" }}>
                  Whether you are planning a monument for a recent passing or preparing for an upcoming unveiling ceremony, our team is ready to guide you — in English, isiZulu, Afrikaans, Sesotho, Setswana, or isiXhosa.
                </p>
              </div>

              {/* Office Info Cards */}
              {[
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  title: "Head Office",
                  body: BUSINESS.address,
                },
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                      <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  ),
                  title: "Email Enquiries",
                  body: BUSINESS.email,
                },
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                  title: "Business Hours",
                  body: BUSINESS.hours,
                },
              ].map((info, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: "var(--space-4)",
                    alignItems: "flex-start",
                    padding: "var(--space-5)",
                    backgroundColor: "var(--color-white)",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div style={{ marginTop: "2px", minWidth: "22px" }}>{info.icon}</div>
                  <div>
                    <h4 style={{ fontWeight: "bold", fontSize: "var(--text-sm)", marginBottom: "var(--space-1)" }}>{info.title}</h4>
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>{info.body}</span>
                  </div>
                </div>
              ))}

              {/* Areas We Serve */}
              <div
                style={{
                  padding: "var(--space-5)",
                  backgroundColor: "var(--color-white)",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <h4 style={{ fontWeight: "bold", fontSize: "var(--text-sm)", marginBottom: "var(--space-3)" }}>
                  📍 Provinces We Serve
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                  {BUSINESS.provinces.map((p) => (
                    <span
                      key={p}
                      className="badge"
                      style={{
                        backgroundColor: "var(--color-ivory)",
                        color: "var(--color-granite)",
                        border: "1px solid var(--color-sand)",
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA Card */}
              <div
                style={{
                  padding: "var(--space-6)",
                  backgroundColor: "#1B4332",
                  borderRadius: "var(--radius-lg)",
                  color: "var(--color-white)",
                }}
              >
                <h4 style={{ color: "var(--color-white)", fontWeight: "bold", marginBottom: "var(--space-2)", display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                  WhatsApp Live Support
                </h4>
                <p style={{ fontSize: "var(--text-sm)", color: "#a7f3d0", marginBottom: "var(--space-4)", lineHeight: 1.6 }}>
                  The fastest way to reach us. Send photos, grave location details, and preferred dates directly via WhatsApp.
                </p>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20a%20monument.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  Open WhatsApp Chat
                </a>
              </div>
            </div>

            {/* ── RIGHT: Contact Form ───────────────────────── */}
            <div
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-8)",
                borderRadius: "var(--radius-xl)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "var(--space-12) 0" }}>
                  <div
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "50%",
                      backgroundColor: "var(--color-success-light)",
                      color: "var(--color-success)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto var(--space-6)",
                    }}
                  >
                    <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: "var(--text-2xl)", fontWeight: "bold", marginBottom: "var(--space-3)" }}>
                    Message Received!
                  </h3>
                  <p style={{ color: "var(--color-stone)", maxWidth: "360px", margin: "0 auto var(--space-6)", lineHeight: 1.7 }}>
                    Thank you for contacting LE2 Memorials. Our team will reach out to you within 24 hours — on WhatsApp if preferred.
                  </p>
                  <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center" }}>
                    <Link href="/catalogue" className="btn btn-secondary">Browse Catalogue</Link>
                    <Link href="/quote" className="btn btn-primary">Build a Quote</Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
                    Send Us a Message
                  </h2>
                  <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginBottom: "var(--space-6)" }}>
                    Fill in the form and our team will respond within 24 hours. All fields marked * are required.
                  </p>
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">Full Name *</label>
                      <input
                        type="text"
                        className="form-input"
                        id="contact-name"
                        required
                        placeholder="e.g. Sipho Nkosi"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                      />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-phone">Phone Number *</label>
                        <input
                          type="tel"
                          className="form-input"
                          id="contact-phone"
                          required
                          placeholder="082 000 0000"
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-email">Email Address *</label>
                        <input
                          type="email"
                          className="form-input"
                          id="contact-email"
                          required
                          placeholder="your@email.co.za"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                        />
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-province">Your Province</label>
                        <select
                          className="form-select"
                          id="contact-province"
                          value={formData.province}
                          onChange={(e) => handleChange("province", e.target.value)}
                        >
                          <option value="">Select province...</option>
                          {BUSINESS.provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                          <option value="Western Cape">Western Cape</option>
                          <option value="Eastern Cape">Eastern Cape</option>
                          <option value="Northern Cape">Northern Cape</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-subject">Subject</label>
                        <select
                          className="form-select"
                          id="contact-subject"
                          value={formData.subject}
                          onChange={(e) => handleChange("subject", e.target.value)}
                        >
                          <option value="">Select enquiry type...</option>
                          <option value="Quote Request">Quote Request</option>
                          <option value="Installation Booking">Installation Booking</option>
                          <option value="Lay-by Payment">Lay-by / Payment Query</option>
                          <option value="Product Information">Product Information</option>
                          <option value="Order Status">Order Status Update</option>
                          <option value="Other">General Enquiry</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-message">Message *</label>
                      <textarea
                        className="form-textarea"
                        id="contact-message"
                        required
                        placeholder="Tell us how we can help. Include any relevant details about the monument, cemetery location, or timeline."
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        style={{ minHeight: "120px" }}
                      />
                    </div>
                    <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                      <input
                        type="checkbox"
                        id="prefer-whatsapp"
                        checked={formData.preferWhatsApp}
                        onChange={(e) => handleChange("preferWhatsApp", e.target.checked)}
                        style={{ width: "16px", height: "16px", accentColor: "var(--color-gold)" }}
                      />
                      <label htmlFor="prefer-whatsapp" style={{ fontSize: "var(--text-sm)" }}>
                        I prefer to receive replies via WhatsApp
                      </label>
                    </div>
                    {error && (
                      <div style={{ color: "var(--color-error)", fontSize: "var(--text-sm)", padding: "var(--space-3)", backgroundColor: "#FFF5F5", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-error-light)" }}>
                        {error}
                      </div>
                    )}
                    <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting} style={{ marginTop: "var(--space-2)" }}>
                      {isSubmitting ? "Sending Message..." : "Send Message"}
                    </button>
                    <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textAlign: "center" }}>
                      Or skip the form — WhatsApp us directly for instant response:&nbsp;
                      <a
                        href={`https://wa.me/${BUSINESS.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--color-whatsapp)", fontWeight: "bold" }}
                      >
                        Chat Now →
                      </a>
                    </p>
                  </form>
                </>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
