"use client";

import React, { useState } from "react";
import Link from "next/link";
import InteractiveFaq from "@/components/ui/InteractiveFaq";

const BUSINESS = {
  phone: "062 733 6016",
  whatsapp: "27627336016",
  email: "info@le2memorials.co.za",
  address: "12621 Mampho Street, Midrand, Gauteng, 1685",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3582.0!2d28.12!3d-25.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDU5JzI0LjAiUyAyOMKwMDcnMTIuMCJF!5e0!3m2!1sen!2sza!4v1609459200000!5m2!1sen!2sza",
  provinces: ["Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "North West", "Free State"],
};

const CONTACT_FAQS = [
  { q: "How quickly will you respond to my enquiry?", a: "We respond to all web form submissions within 24 hours. For urgent matters, WhatsApp us directly for an instant response during office hours." },
  { q: "Can I schedule a site visit to your showroom?", a: "Yes! You can book an in-person showroom appointment by calling us, using the form above, or WhatsApping us your preferred date and time." },
  { q: "Do you offer consultations for families living abroad?", a: "Absolutely. We specialize in remote monument orders for South African families living abroad. Our team coordinates everything via WhatsApp video call, photo updates, and the Customer Portal." },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", cemetery: "", subject: "", memorialType: "",
    contactMethod: "WhatsApp", message: "", honeypot: "",
  });
  const [fileAttached, setFileAttached] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [apptType, setApptType] = useState("");
  const [apptDate, setApptDate] = useState("");
  const [apptBooked, setApptBooked] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.email.trim() || !formData.email.includes("@")) newErrors.email = "A valid email address is required.";
    if (!formData.message.trim()) newErrors.message = "Please enter a message.";
    if (formData.honeypot) newErrors.honeypot = "Spam detected.";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName: formData.name,
          contactPhone: formData.phone,
          contactEmail: formData.email,
          productCode: "ENQUIRY",
          productName: `Contact Form: ${formData.subject || "General Enquiry"}`,
          cemeteryLocation: formData.cemetery || "Not specified",
          installationProvince: "Not specified",
          expectedUnveilingDate: "",
          amount: 0,
          additionalNotes: `Memorial Type: ${formData.memorialType || "N/A"}\nPreferred Contact: ${formData.contactMethod}\n\n${formData.message}`,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.error || "Failed to send. Please try WhatsApp.");
      }
    } catch {
      setError("Network error. Please contact us via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApptBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apptType || !apptDate) { alert("Please select a consultation type and preferred date."); return; }
    setApptBooked(true);
  };

  const trustStats = [
    { val: "17+", label: "Years of Experience" },
    { val: "15,000+", label: "Memorials Completed" },
    { val: "98%", label: "Customer Satisfaction" },
    { val: "6", label: "Provinces Covered" },
  ];

  const quickActions = [
    { icon: "💬", label: "Request a Quote", desc: "Instant online quote builder", href: "/quote", btn: "Start Quote", variant: "btn-primary" },
    { icon: "📱", label: "WhatsApp Chat", desc: "Fastest way to reach us", href: `https://wa.me/${BUSINESS.whatsapp}?text=Hello%20LE2%20Memorials`, btn: "Chat Now", variant: "btn-whatsapp" },
    { icon: "📞", label: "Call Us", desc: BUSINESS.phone, href: `tel:+${BUSINESS.whatsapp}`, btn: "Call Now", variant: "btn-secondary" },
    { icon: "🔐", label: "Customer Portal", desc: "Track your order & pay lay-by", href: "/portal/dashboard", btn: "Login", variant: "btn-secondary" },
  ];

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh" }}>

      {/* ── HERO BANNER ────────────────────────────────────────── */}
      <div
        style={{
          background: "linear-gradient(135deg, var(--color-obsidian) 0%, #1a2230 60%, #0d1a27 100%)",
          padding: "var(--space-16) 0 var(--space-12)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative gold ring */}
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "320px", height: "320px", borderRadius: "50%", border: "1px solid rgba(197,160,78,0.12)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "240px", height: "240px", borderRadius: "50%", border: "1px solid rgba(197,160,78,0.08)", pointerEvents: "none" }} />

        <div className="container" style={{ maxWidth: "700px", position: "relative" }}>
          <span className="text-overline" style={{ color: "var(--color-gold)" }}>We&apos;re Here For Your Family</span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "var(--color-white)",
              marginTop: "var(--space-3)",
              lineHeight: 1.2,
            }}
          >
            Every Conversation Starts with Compassion
          </h1>
          <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
          <p style={{ color: "var(--color-sand)", lineHeight: 1.8, fontSize: "var(--text-base)", maxWidth: "540px", margin: "0 auto var(--space-8)" }}>
            Reach out in any way that feels comfortable. Our consultants are ready to guide your family through every step of the memorial planning journey — in English, isiZulu, Sesotho, Setswana, and Afrikaans.
          </p>

          {/* Contact method quick links */}
          <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center", flexWrap: "wrap" }}>
            <a href={`tel:+${BUSINESS.whatsapp}`} className="btn btn-outline-gold btn-sm">
              📞 Call {BUSINESS.phone}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20a%20monument.`}
              target="_blank" rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              💬 WhatsApp Us Now
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="btn btn-outline-gold btn-sm">
              ✉️ {BUSINESS.email}
            </a>
          </div>
        </div>
      </div>

      {/* ── CONTACT OPTION CARDS ────────────────────────────────── */}
      <div style={{ backgroundColor: "var(--color-gold)", padding: "var(--space-1) 0" }} />
      <section style={{ padding: "var(--space-12) 0", backgroundColor: "var(--color-ivory)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-5)" }}>
            {[
              {
                icon: "📞", title: "Call Us Directly", body: BUSINESS.phone,
                link: `tel:+${BUSINESS.whatsapp}`, linkLabel: "Call Now",
                sub: "Mon–Fri 08:00–17:00 · Sat 09:00–13:00",
              },
              {
                icon: "💬", title: "WhatsApp Support", body: "Instant response",
                link: `https://wa.me/${BUSINESS.whatsapp}?text=Hello%20LE2%20Memorials`, linkLabel: "Open WhatsApp",
                sub: "7 days a week · Multilingual support",
              },
              {
                icon: "✉️", title: "Email Enquiries", body: BUSINESS.email,
                link: `mailto:${BUSINESS.email}`, linkLabel: "Send Email",
                sub: "Responses within 24 hours",
              },
              {
                icon: "📍", title: "Head Office", body: BUSINESS.address,
                link: "https://maps.google.com/?q=12621+Mampho+Street+Midrand", linkLabel: "Get Directions",
                sub: "Midrand, Gauteng · 1685",
              },
            ].map((card, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "var(--color-white)",
                  borderRadius: "var(--radius-xl)",
                  padding: "var(--space-6)",
                  boxShadow: "var(--shadow-sm)",
                  border: "1px solid rgba(0,0,0,0.04)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-2)",
                  transition: "transform 150ms ease, box-shadow 150ms ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)"; }}
              >
                <div style={{ fontSize: "2rem" }}>{card.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--color-obsidian)" }}>{card.title}</div>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--color-obsidian)", fontWeight: 600 }}>{card.body}</div>
                <div style={{ fontSize: "11px", color: "var(--color-stone)" }}>{card.sub}</div>
                <a
                  href={card.link}
                  target={card.link.startsWith("http") ? "_blank" : undefined}
                  rel={card.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: "var(--space-2)", alignSelf: "flex-start" }}
                >
                  {card.linkLabel} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN FORM + INFO ────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div className="grid-2" style={{ gap: "var(--space-12)", alignItems: "start" }}>

            {/* LEFT: Info + Appointment + Map */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>

              {/* Info block */}
              <div>
                <span className="text-overline" style={{ color: "var(--color-gold)" }}>Our Office</span>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginTop: "var(--space-2)" }}>
                  Visit Us or Schedule a Consultation
                </h2>
                <p style={{ color: "var(--color-stone)", lineHeight: 1.8, marginTop: "var(--space-3)", fontSize: "var(--text-sm)" }}>
                  Whether you&apos;re coming in to view granite samples or prefer a comfortable home visit, we adapt to your needs. Our team serves families across Gauteng and South Africa.
                </p>
              </div>

              {/* Business Hours */}
              <div style={{ backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-lg)", padding: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                <h3 style={{ fontWeight: 700, fontSize: "var(--text-sm)", color: "var(--color-obsidian)" }}>🕐 Business Hours</h3>
                {[
                  { day: "Monday – Friday", hours: "08:00 – 17:00" },
                  { day: "Saturday", hours: "09:00 – 13:00" },
                  { day: "Sunday", hours: "Closed" },
                  { day: "Public Holidays", hours: "By appointment only" },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", borderBottom: i < 3 ? "1px solid rgba(0,0,0,0.05)" : "none", paddingBottom: i < 3 ? "var(--space-2)" : 0 }}>
                    <span style={{ color: "var(--color-obsidian)", fontWeight: 600 }}>{r.day}</span>
                    <span style={{ color: r.day === "Sunday" ? "var(--color-error)" : "var(--color-stone)" }}>{r.hours}</span>
                  </div>
                ))}
                <div style={{ backgroundColor: "#FFF3CD", borderRadius: "var(--radius-md)", padding: "var(--space-3)", fontSize: "11px", color: "#856404" }}>
                  ⚡ <strong>Emergency support:</strong> WhatsApp 062 733 6016 (available 24/7 for urgent cemetery permit assistance)
                </div>
              </div>

              {/* Appointment Booking */}
              <div style={{ backgroundColor: "var(--color-white)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-obsidian)", marginBottom: "var(--space-1)" }}>
                  📅 Book a Consultation
                </h3>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginBottom: "var(--space-4)" }}>
                  Choose your preferred consultation format and a date, and we will confirm within 2 hours.
                </p>
                {apptBooked ? (
                  <div style={{ textAlign: "center", padding: "var(--space-6) 0" }}>
                    <div style={{ fontSize: "2.5rem", marginBottom: "var(--space-3)" }}>✅</div>
                    <h4 style={{ fontWeight: 700, color: "var(--color-obsidian)", marginBottom: "var(--space-2)" }}>Appointment Request Sent!</h4>
                    <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>
                      We&apos;ll confirm your <strong>{apptType}</strong> consultation on <strong>{apptDate}</strong> via WhatsApp within 2 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApptBook} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
                      {["Office Visit", "Home Consultation", "Video Call", "Cemetery Site Visit"].map((type) => (
                        <label
                          key={type}
                          style={{
                            display: "flex", alignItems: "center", gap: "var(--space-2)",
                            padding: "var(--space-3)", borderRadius: "var(--radius-md)",
                            border: apptType === type ? "1.5px solid var(--color-gold)" : "1px solid rgba(0,0,0,0.08)",
                            backgroundColor: apptType === type ? "rgba(197,160,78,0.08)" : "white",
                            cursor: "pointer", fontSize: "12px", fontWeight: 600,
                          }}
                        >
                          <input type="radio" name="apptType" value={type} checked={apptType === type} onChange={() => setApptType(type)} style={{ accentColor: "var(--color-gold)" }} />
                          {type}
                        </label>
                      ))}
                    </div>
                    <div>
                      <label className="form-label" style={{ fontSize: "11px" }}>Preferred Date</label>
                      <input
                        type="date"
                        className="form-input"
                        value={apptDate}
                        onChange={(e) => setApptDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        style={{ fontSize: "var(--text-sm)" }}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">Confirm Appointment Request →</button>
                  </form>
                )}
              </div>

              {/* Google Maps embed */}
              <div style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-sm)", border: "1px solid rgba(0,0,0,0.06)" }}>
                <div style={{ backgroundColor: "var(--color-obsidian)", padding: "var(--space-3) var(--space-5)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "var(--color-white)", fontSize: "var(--text-sm)", fontWeight: 600 }}>📍 {BUSINESS.address}</span>
                  <a href="https://maps.google.com/?q=12621+Mampho+Street+Midrand+South+Africa" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold)", fontSize: "11px", textDecoration: "none" }}>
                    Open in Maps ↗
                  </a>
                </div>
                <iframe
                  title="LE2 Memorials Office Location"
                  src="https://maps.google.com/maps?q=Midrand,+Gauteng,+South+Africa&z=14&output=embed"
                  width="100%"
                  height="260"
                  style={{ border: 0, display: "block" }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* RIGHT: Contact Form */}
            <div
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-8)",
                borderRadius: "var(--radius-xl)",
                boxShadow: "var(--shadow-lg)",
                border: "1px solid rgba(0,0,0,0.04)",
                position: "sticky",
                top: "calc(var(--header-height) + var(--space-6))",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "var(--space-12) 0" }}>
                  <div style={{ width: "72px", height: "72px", borderRadius: "50%", backgroundColor: "#D1FAE5", color: "#059669", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto var(--space-6)", fontSize: "2rem" }}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: "var(--text-2xl)", fontWeight: "bold", marginBottom: "var(--space-3)", fontFamily: "var(--font-display)" }}>
                    Message Received!
                  </h3>
                  <p style={{ color: "var(--color-stone)", maxWidth: "360px", margin: "0 auto var(--space-6)", lineHeight: 1.7, fontSize: "var(--text-sm)" }}>
                    Thank you, <strong>{formData.name}</strong>! A consultant will contact you within 24 hours via {formData.contactMethod}.
                  </p>
                  <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link href="/catalogue" className="btn btn-secondary btn-sm">Browse Catalogue</Link>
                    <Link href="/quote" className="btn btn-primary btn-sm">Build a Quote →</Link>
                  </div>
                </div>
              ) : (
                <>
                  <span className="text-overline" style={{ color: "var(--color-gold)" }}>Send a Message</span>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginTop: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                    Get in Touch With Our Team
                  </h2>
                  <p style={{ color: "var(--color-stone)", fontSize: "var(--text-xs)", marginBottom: "var(--space-5)" }}>
                    Fields marked <span style={{ color: "var(--color-error)" }}>*</span> are required. We respond within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }} noValidate>
                    {/* Honeypot */}
                    <input type="text" name="website" value={formData.honeypot} onChange={(e) => handleChange("honeypot", e.target.value)} style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

                    {/* Name */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-name">Full Name <span style={{ color: "var(--color-error)" }}>*</span></label>
                      <input id="c-name" type="text" className={`form-input${errors.name ? " input-error" : ""}`} placeholder="e.g. Sipho Nkosi" value={formData.name} onChange={(e) => handleChange("name", e.target.value)} />
                      {errors.name && <span style={{ fontSize: "11px", color: "var(--color-error)" }}>{errors.name}</span>}
                    </div>

                    {/* Phone + Email */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }} className="grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="c-phone">Phone <span style={{ color: "var(--color-error)" }}>*</span></label>
                        <input id="c-phone" type="tel" className={`form-input${errors.phone ? " input-error" : ""}`} placeholder="082 000 0000" value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                        {errors.phone && <span style={{ fontSize: "11px", color: "var(--color-error)" }}>{errors.phone}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="c-email">Email <span style={{ color: "var(--color-error)" }}>*</span></label>
                        <input id="c-email" type="email" className={`form-input${errors.email ? " input-error" : ""}`} placeholder="your@email.co.za" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} />
                        {errors.email && <span style={{ fontSize: "11px", color: "var(--color-error)" }}>{errors.email}</span>}
                      </div>
                    </div>

                    {/* Subject + Memorial Type */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }} className="grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="c-subject">Subject</label>
                        <select id="c-subject" className="form-select" value={formData.subject} onChange={(e) => handleChange("subject", e.target.value)}>
                          <option value="">Select topic...</option>
                          <option>Quote Request</option>
                          <option>Installation Booking</option>
                          <option>Lay-by / Payment Query</option>
                          <option>Product Information</option>
                          <option>Order Status</option>
                          <option>Cemetery Permit Help</option>
                          <option>General Enquiry</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="c-memorial">Memorial Type</label>
                        <select id="c-memorial" className="form-select" value={formData.memorialType} onChange={(e) => handleChange("memorialType", e.target.value)}>
                          <option value="">Select type...</option>
                          <option>Budget Headstone</option>
                          <option>Premium Monument</option>
                          <option>Double Headstone</option>
                          <option>Children&apos;s Memorial</option>
                          <option>Custom Bespoke Design</option>
                          <option>Not yet decided</option>
                        </select>
                      </div>
                    </div>

                    {/* Cemetery Location */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-cemetery">Cemetery Location (optional)</label>
                      <input id="c-cemetery" type="text" className="form-input" placeholder="e.g. Avalon Cemetery, Soweto" value={formData.cemetery} onChange={(e) => handleChange("cemetery", e.target.value)} />
                    </div>

                    {/* Message */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-message">Message <span style={{ color: "var(--color-error)" }}>*</span></label>
                      <textarea id="c-message" className={`form-textarea${errors.message ? " input-error" : ""}`} placeholder="Tell us how we can help. Include any details about the memorial, budget, or timeline..." value={formData.message} onChange={(e) => handleChange("message", e.target.value)} style={{ minHeight: "100px" }} />
                      {errors.message && <span style={{ fontSize: "11px", color: "var(--color-error)" }}>{errors.message}</span>}
                    </div>

                    {/* File attachment */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-file">Attach a File (optional)</label>
                      <input
                        id="c-file"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => setFileAttached(e.target.files?.[0] || null)}
                        style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}
                      />
                      {fileAttached && <span style={{ fontSize: "11px", color: "var(--color-success)" }}>✓ {fileAttached.name} attached</span>}
                    </div>

                    {/* Preferred Contact Method */}
                    <div>
                      <label className="form-label">Preferred Contact Method</label>
                      <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
                        {["WhatsApp", "Phone Call", "Email"].map((m) => (
                          <label key={m} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "var(--text-xs)", cursor: "pointer" }}>
                            <input type="radio" name="contactMethod" value={m} checked={formData.contactMethod === m} onChange={() => handleChange("contactMethod", m)} style={{ accentColor: "var(--color-gold)" }} />
                            {m}
                          </label>
                        ))}
                      </div>
                    </div>

                    {error && (
                      <div style={{ color: "var(--color-error)", fontSize: "var(--text-xs)", padding: "var(--space-3)", backgroundColor: "#FFF5F5", borderRadius: "var(--radius-sm)", border: "1px solid #FFC1C1" }}>
                        {error}
                      </div>
                    )}

                    <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting} style={{ marginTop: "var(--space-2)" }}>
                      {isSubmitting ? "Sending..." : "Send Message →"}
                    </button>
                    <p style={{ fontSize: "10px", color: "var(--color-stone)", textAlign: "center" }}>
                      Or{" "}
                      <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-whatsapp)", fontWeight: 700 }}>
                        WhatsApp us directly
                      </a>{" "}
                      for instant support.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK ACTIONS ─────────────────────────────────────── */}
      <section style={{ padding: "var(--space-12) 0", backgroundColor: "var(--color-ivory)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "var(--space-8)" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Quick Access</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginTop: "var(--space-2)" }}>
              What Would You Like to Do?
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--space-4)" }}>
            {quickActions.map((a, i) => (
              <a
                key={i}
                href={a.href}
                target={a.href.startsWith("http") ? "_blank" : undefined}
                rel={a.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)",
                  display: "flex", flexDirection: "column", gap: "var(--space-2)", textDecoration: "none",
                  boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)",
                  transition: "transform 150ms ease, box-shadow 150ms ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-xs)"; }}
              >
                <span style={{ fontSize: "2rem" }}>{a.icon}</span>
                <span style={{ fontWeight: 700, color: "var(--color-obsidian)", fontSize: "var(--text-base)" }}>{a.label}</span>
                <span style={{ fontSize: "11px", color: "var(--color-stone)" }}>{a.desc}</span>
                <span className={`btn ${a.variant} btn-sm`} style={{ marginTop: "var(--space-2)", alignSelf: "flex-start" }}>{a.btn} →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST STATS ───────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg, var(--color-obsidian) 0%, #1a2332 100%)", padding: "var(--space-12) 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "var(--space-6)" }}>
            {trustStats.map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 3rem)", color: "var(--color-gold)", fontWeight: 900 }}>{s.val}</div>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--color-sand)", marginTop: "var(--space-1)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT FAQ ───────────────────────────────────────── */}
      <section style={{ padding: "var(--space-12) 0", backgroundColor: "var(--color-ivory)" }}>
        <div className="container container-narrow">
          <div style={{ textAlign: "center", marginBottom: "var(--space-8)" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Common Questions</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginTop: "var(--space-2)" }}>
              Frequently Asked About Contacting Us
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {CONTACT_FAQS.map((faq, i) => (
              <details
                key={i}
                style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-lg)", border: "1px solid rgba(0,0,0,0.06)", overflow: "hidden" }}
              >
                <summary style={{ padding: "var(--space-4) var(--space-5)", cursor: "pointer", fontWeight: 700, color: "var(--color-obsidian)", fontSize: "var(--text-sm)", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  {faq.q}
                  <span style={{ color: "var(--color-gold)", fontSize: "1.2rem" }}>+</span>
                </summary>
                <div style={{ padding: "0 var(--space-5) var(--space-4)", fontSize: "var(--text-sm)", color: "var(--color-stone)", lineHeight: 1.7 }}>
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "var(--space-8)" }}>
            <Link href="/#faq" className="btn btn-secondary btn-sm">
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
