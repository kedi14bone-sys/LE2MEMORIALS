"use client";

import React from "react";
import Link from "next/link";
import InteractiveFaq from "@/components/ui/InteractiveFaq";

export default function FaqPage() {
  return (
    <div style={{ backgroundColor: "var(--color-ivory)", minHeight: "100vh" }}>
      {/* HERO */}
      <div
        style={{
          background: "linear-gradient(135deg, var(--color-obsidian) 0%, #1a2332 100%)",
          padding: "var(--space-16) 0 var(--space-10)",
          textAlign: "center",
        }}
      >
        <div className="container" style={{ maxWidth: "640px" }}>
          <span className="text-overline" style={{ color: "var(--color-gold)" }}>Support Hub</span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-4xl)",
              color: "var(--color-white)",
              marginTop: "var(--space-3)",
            }}
          >
            Frequently Asked Questions
          </h1>
          <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
          <p style={{ color: "var(--color-sand)", lineHeight: 1.7, fontSize: "var(--text-base)" }}>
            Browse by category or search for a specific question about pricing, lay-by plans, granite materials, installation, and cemetery permits.
          </p>
        </div>
      </div>

      {/* INTERACTIVE FAQ */}
      <section style={{ padding: "var(--space-12) 0 var(--space-16)" }}>
        <div className="container container-narrow">
          <InteractiveFaq />
        </div>
      </section>

      {/* STILL NEED HELP CTA STRIP */}
      <div style={{ backgroundColor: "var(--color-obsidian)", padding: "var(--space-10) 0" }}>
        <div
          className="container"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-6)" }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-2xl)",
                color: "var(--color-white)",
                marginBottom: "var(--space-2)",
              }}
            >
              Can&apos;t find your answer?
            </h2>
            <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)" }}>
              Our specialist consultants are available 7 days a week.
            </p>
          </div>
          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary">
              Contact Us
            </Link>
            <a
              href="https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20have%20a%20question%20about%20a%20tombstone."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
