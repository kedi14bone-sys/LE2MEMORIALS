"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Premium Natural Granite Only",
    body: "Every memorial is crafted from quarry-grade natural stone — Zimbabwe Black, African Red, Rustenburg Grey, and Capricorn Gold. No reconstituted stone, ever.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 10h10M7 6h10M7 14h4" /><rect x="3" y="3" width="18" height="18" rx="2" />
      </svg>
    ),
    title: "Handcrafted by Artisans",
    body: "Each monument is shaped and polished by our skilled stonemasons. Every chisel mark is intentional. Every edge is deliberate.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Precision Installation",
    body: "Our in-house teams handle every installation — level, stable, and sealed — never subcontracted. We stand behind every placement.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Family-First Compassion",
    body: "Our consultants are trained for compassion first. We walk with families from first enquiry to final unveiling, in your language, at your pace.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    title: "Up to 30-Year Warranty",
    body: "All monuments carry a minimum 10-year written granite warranty. Our Premium Range includes up to 30-year structural guarantees.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "WhatsApp-First Service",
    body: "Design proofs, payment confirmations, and installation updates are communicated directly on WhatsApp in your preferred language.",
  },
];

function RevealBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "var(--color-white)", overflowX: "hidden" }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          height: "clamp(420px, 60vh, 640px)",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <Image
          src="/images/PREMIUM/43k/43k(1).png"
          alt="LE2 Memorials craftsmanship"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Overlay gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.45) 100%)",
          }}
        />
        {/* Decorative gold line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
          }}
        />
        {/* Hero content */}
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span
            className="text-overline"
            style={{ color: "var(--color-gold)", marginBottom: "var(--space-3)", display: "block" }}
          >
            Our Story
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              color: "var(--color-white)",
              lineHeight: 1.15,
              maxWidth: "700px",
            }}
          >
            Honouring Lives.<br />
            <em style={{ fontStyle: "normal", color: "var(--color-gold)" }}>Preserving Legacies.</em>
          </h1>
          <div
            style={{
              width: "60px",
              height: "3px",
              background: "var(--color-gold)",
              borderRadius: "2px",
              margin: "var(--space-6) 0",
            }}
          />
          <p
            style={{
              color: "rgba(255,255,255,0.82)",
              fontSize: "var(--text-lg)",
              maxWidth: "560px",
              lineHeight: 1.7,
            }}
          >
            At LE2 Memorials, we believe every life deserves to be remembered with dignity, beauty, and respect.
          </p>
        </div>
      </section>

      {/* ── OUR STORY CONTENT ───────────────────────────────── */}
      <section style={{ padding: "var(--space-20) 0", backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gap: "var(--space-12)",
              alignItems: "center",
            }}
            className="story-grid"
          >
            {/* Left: Image */}
            <RevealBlock delay={0}>
              <div
                style={{
                  position: "relative",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  boxShadow: "0 30px 80px rgba(0,0,0,0.15)",
                }}
              >
                <Image
                  src="/images/PREMIUM/50k/50k(1).png"
                  alt="LE2 Memorials craftsmanship"
                  fill
                  style={{ objectFit: "cover" }}
                />
                {/* Gold accent badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "var(--space-6)",
                    left: "var(--space-6)",
                    background: "var(--color-gold)",
                    color: "var(--color-white)",
                    padding: "var(--space-3) var(--space-5)",
                    borderRadius: "var(--radius-md)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "var(--text-sm)",
                  }}
                >
                  Est. 2026 · South Africa
                </div>
              </div>
            </RevealBlock>

            {/* Right: Story Text */}
            <RevealBlock delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
                <div>
                  <span className="text-overline">Who We Are</span>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                      fontWeight: 700,
                      marginTop: "var(--space-3)",
                      lineHeight: 1.2,
                    }}
                  >
                    A Memorial Is More Than Stone
                  </h2>
                  <div
                    style={{
                      width: "50px",
                      height: "3px",
                      background: "var(--color-gold)",
                      borderRadius: "2px",
                      margin: "var(--space-4) 0",
                    }}
                  />
                </div>

                <p style={{ color: "var(--color-stone)", lineHeight: 1.85, fontSize: "var(--text-base)" }}>
                  A memorial is more than stone — it is a lasting symbol of love, a sacred place where families gather to remember, celebrate, and honour those who have left an everlasting impact on their lives.
                </p>

                <p style={{ color: "var(--color-stone)", lineHeight: 1.85, fontSize: "var(--text-base)" }}>
                  Our journey began with a simple vision: to provide South African families with memorials that combine exceptional craftsmanship, timeless elegance, and compassionate service. We understand that selecting a memorial is one of life's most emotional decisions, which is why we are committed to guiding every family with care, patience, professionalism, and understanding.
                </p>

                <p style={{ color: "var(--color-stone)", lineHeight: 1.85, fontSize: "var(--text-base)" }}>
                  Every memorial we create is thoughtfully designed to reflect the unique story of a loved one. Whether it is a traditional headstone, a custom monument, or a modern memorial, we use premium materials, expert craftsmanship, and meticulous attention to detail to ensure every tribute stands proudly for generations.
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "var(--space-4)",
                    flexWrap: "wrap",
                    marginTop: "var(--space-2)",
                  }}
                >
                  <Link href="/catalogue" className="btn btn-primary">
                    View Memorials
                  </Link>
                  <Link href="/contact" className="btn btn-secondary">
                    Contact Us
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ── MILESTONES TIMELINE ─────────────────────────────── */}
      <section style={{ padding: "var(--space-20) 0", backgroundColor: "#111111", color: "var(--color-white)" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <RevealBlock delay={0}>
            <div style={{ textAlign: "center", marginBottom: "var(--space-12)" }}>
              <span className="text-overline" style={{ color: "var(--color-gold)" }}>Our Journey</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--color-white)", marginTop: "var(--space-2)" }}>
                Milestones & Vision
              </h2>
              <div style={{ width: "60px", height: "3px", background: "var(--color-gold)", margin: "var(--space-4) auto" }} />
            </div>
          </RevealBlock>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
            {[
              {
                year: "2026",
                title: "Official Founding & Online Launch",
                desc: "LE2 Memorials founded in Midrand, South Africa by the Letsela family. Launched our flagship online showroom — bringing digital tombstone selection and instant quotes to families nationwide.",
              },
              {
                year: "2026",
                title: "WhatsApp-First Customer Support & National Coverage",
                desc: "Established dedicated stonemason installation teams across all 9 South African provinces with seamless WhatsApp-first order tracking and digital proof approvals.",
              },
              {
                year: "2026",
                title: "Flexible Lay-By Payment Plans",
                desc: "Introduced zero-interest 3 to 9 month lay-by payment plans to make premium Zimbabwe Black and Rustenburg Grey granite monuments accessible to all families.",
              },
              {
                year: "2026",
                title: "Budget & Executive Range Expansion",
                desc: "Expanded our digital catalogue to 160+ tombstone models — featuring precision picture engraving, forged perimeter fencing, and full-body ledger options.",
              },
            ].map((milestone, idx) => (
              <RevealBlock key={idx} delay={idx * 0.1}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "100px 1fr",
                    gap: "var(--space-6)",
                    alignItems: "flex-start",
                    padding: "var(--space-6)",
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-2xl)",
                        fontWeight: 700,
                        color: "var(--color-gold)",
                      }}
                    >
                      {milestone.year}
                    </span>
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: "var(--color-gold)",
                      }}
                    />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "var(--text-lg)", color: "var(--color-white)", marginBottom: "var(--space-2)" }}>
                      {milestone.title}
                    </h3>
                    <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", lineHeight: 1.7 }}>
                      {milestone.desc}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ───────────────────────────────────────── */}
      <section
        style={{
          padding: "var(--space-20) 0",
          background: "linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <RevealBlock delay={0}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "var(--color-white)",
                fontWeight: 700,
                marginBottom: "var(--space-4)",
              }}
            >
              Ready to Begin?
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.88)",
                fontSize: "var(--text-lg)",
                marginBottom: "var(--space-8)",
                maxWidth: "500px",
                margin: "0 auto var(--space-8)",
              }}
            >
              Let us guide you through every step of creating a beautiful, lasting tribute to your loved one.
            </p>
            <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/quote"
                className="btn btn-white btn-lg"
              >
                Request a Quote
              </Link>
              <Link
                href="/catalogue"
                className="btn btn-lg"
                style={{
                  border: "2px solid rgba(255,255,255,0.6)",
                  color: "var(--color-white)",
                  background: "transparent",
                }}
              >
                Browse Memorials
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

    </div>
  );
}
