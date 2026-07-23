"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  const [activeValue, setActiveValue] = useState(0);

  const values = [
    {
      icon: "🪨",
      title: "Natural Granite Only",
      body: "We use exclusively premium natural granite — Zimbabwe Black, African Red, Rustenburg Grey, and Capricorn Gold. No reconstituted stone, ever.",
    },
    {
      icon: "✋",
      title: "Handcrafted by Artisans",
      body: "Each monument is shaped and polished by hand by our skilled stonemasons. Every chisel mark is intentional. Every edge is deliberate.",
    },
    {
      icon: "📐",
      title: "Precision Installation",
      body: "We do not sub-contract installation. Our own in-house teams install at the cemetery, ensuring the monument is level, stable, and sealed properly.",
    },
    {
      icon: "💛",
      title: "Family-First Service",
      body: "We understand bereavement is a difficult time. Our consultants are trained for compassion first — we walk with families from first enquiry to final unveiling.",
    },
    {
      icon: "🛡️",
      title: "Warranty & After-Sales",
      body: "All monuments come with a minimum 10-year written granite warranty. Premium range includes up to 30-year structural guarantees.",
    },
    {
      icon: "💬",
      title: "WhatsApp-First Communication",
      body: "We operate in the SA reality. All design proofs, payment confirmations, and installation updates are communicated directly on WhatsApp in your language.",
    },
  ];

  const milestones = [
    { year: "2009", event: "LE2 Memorials founded in Johannesburg by the Letsela family with a single workshop and two stonemasons." },
    { year: "2012", event: "Expanded to KwaZulu-Natal and Mpumalanga. First corporate supply agreement with a regional municipality." },
    { year: "2015", event: "Launched the Premium Executive Range. First Zimbabwe Black double monument installed at Westpark Cemetery." },
    { year: "2018", event: "Installed our 1,000th monument. Introduced lay-by payment plans to make quality accessible to all families." },
    { year: "2021", event: "Expanded installation teams to cover all 9 provinces. Launched WhatsApp-first customer service model." },
    { year: "2024", event: "Launched digital catalogue with 160+ monuments. Over 5,000 families served across Southern Africa." },
    { year: "2026", event: "Launched LE2 Memorials online showroom — the first tombstone e-commerce platform in South Africa." },
  ];

  const team = [
    {
      name: "Lebohang Letsela",
      role: "Founder & Master Stonemason",
      bio: "With over 20 years of granite craftsmanship, Lebo founded LE2 with a vision to bring affordable dignity to every family's memorial.",
      image: "/images/PREMIUM/43k/43k(1).png",
    },
    {
      name: "Eunice Mthembu",
      role: "Head of Client Relations",
      bio: "Eunice ensures every family feels heard and guided from first enquiry to final installation. She speaks isiZulu, Sesotho, and English.",
      image: "/images/PREMIUM/50k/50k(1).png",
    },
    {
      name: "Thabo Sithole",
      role: "Senior Installation Manager",
      bio: "Thabo leads our installation teams across Gauteng and KZN. He has personally overseen over 1,200 cemetery installations.",
      image: "/images/BUDGET/13k/13k(1).png",
    },
  ];

  return (
    <div style={{ backgroundColor: "var(--color-white)" }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          height: "55vh",
          minHeight: "420px",
          overflow: "hidden",
          backgroundColor: "var(--color-obsidian)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          src="/images/PREMIUM/92k/92k(1).png"
          alt="LE2 Memorials Craftsmanship"
          fill
          style={{ objectFit: "cover", opacity: 0.3 }}
          sizes="100vw"
        />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", color: "var(--color-white)", padding: "0 var(--space-6)" }}>
          <span className="text-overline" style={{ color: "var(--color-gold)" }}>Est. 2009 · Johannesburg</span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              lineHeight: 1.1,
              marginTop: "var(--space-3)",
              color: "var(--color-white)",
            }}
          >
            Crafted in Granite.<br />Built to Last Generations.
          </h1>
          <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
          <p style={{ fontSize: "var(--text-lg)", color: "var(--color-sand)", maxWidth: "540px", margin: "0 auto" }}>
            LE2 Memorials is South Africa's trusted manufacturer and installer of handcrafted granite monuments — serving over 5,000 families nationwide.
          </p>
        </div>
      </section>

      {/* ── STORY ────────────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-ivory)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-12)", alignItems: "center" }}>
            <div>
              <span className="text-overline">Our Story</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", marginTop: "var(--space-2)", lineHeight: 1.15 }}>
                A Family Business Built<br />on Dignity and Craftsmanship
              </h2>
              <div className="divider-gold" style={{ margin: "var(--space-4) 0" }} />
              <p style={{ color: "var(--color-stone)", lineHeight: 1.8, marginBottom: "var(--space-4)" }}>
                LE2 Memorials was born in 2009 from a simple but powerful belief: every family, regardless of budget, deserves a monument that truly honours their loved one. Founder Lebohang Letsela began with a single workshop, two stonemasons, and an obsession with quality that hasn't changed in 17 years.
              </p>
              <p style={{ color: "var(--color-stone)", lineHeight: 1.8, marginBottom: "var(--space-6)" }}>
                Today, LE2 Memorials operates installation teams across all 9 provinces of South Africa. We have manufactured and installed over 5,000 monuments for families from Limpopo to the Western Cape — from modest Budget Range headstones to multi-pillar Executive mausoleums.
              </p>
              <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
                <div style={{ textAlign: "center", padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", minWidth: "100px" }}>
                  <div style={{ fontSize: "var(--text-3xl)", fontWeight: "bold", color: "var(--color-gold)" }}>17+</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase" }}>Years Experience</div>
                </div>
                <div style={{ textAlign: "center", padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", minWidth: "100px" }}>
                  <div style={{ fontSize: "var(--text-3xl)", fontWeight: "bold", color: "var(--color-gold)" }}>5,000+</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase" }}>Families Served</div>
                </div>
                <div style={{ textAlign: "center", padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", minWidth: "100px" }}>
                  <div style={{ fontSize: "var(--text-3xl)", fontWeight: "bold", color: "var(--color-gold)" }}>9</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase" }}>Provinces Covered</div>
                </div>
                <div style={{ textAlign: "center", padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", minWidth: "100px" }}>
                  <div style={{ fontSize: "var(--text-3xl)", fontWeight: "bold", color: "var(--color-gold)" }}>30yr</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase" }}>Max Warranty</div>
                </div>
              </div>
            </div>
            <div style={{ position: "relative", height: "500px", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
              <Image
                src="/images/PREMIUM/43k/43k(1).png"
                alt="LE2 Memorials Workshop"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "var(--space-6)",
                  left: "var(--space-6)",
                  right: "var(--space-6)",
                  backgroundColor: "rgba(26,26,26,0.85)",
                  backdropFilter: "blur(8px)",
                  padding: "var(--space-4) var(--space-5)",
                  borderRadius: "var(--radius-md)",
                  borderLeft: "3px solid var(--color-gold)",
                  color: "var(--color-white)",
                }}
              >
                <div style={{ fontSize: "var(--text-sm)", fontStyle: "italic", lineHeight: 1.5 }}>
                  "We do not just make tombstones. We build the last monument a family will ever commission for someone they love. That responsibility never leaves us."
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-gold)", marginTop: "var(--space-2)", fontWeight: "bold" }}>
                  — Lebohang Letsela, Founder
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "var(--space-10)" }}>
            <span className="text-overline">What We Stand For</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", marginTop: "var(--space-2)" }}>
              Our Core Values
            </h2>
            <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-6)" }}>
            {values.map((val, idx) => (
              <div
                key={idx}
                onClick={() => setActiveValue(idx)}
                style={{
                  padding: "var(--space-6)",
                  borderRadius: "var(--radius-lg)",
                  border: activeValue === idx ? "2px solid var(--color-gold)" : "2px solid var(--color-ivory)",
                  backgroundColor: activeValue === idx ? "var(--color-gold-pale)" : "var(--color-ivory)",
                  cursor: "pointer",
                  transition: "all var(--duration-normal) var(--ease-out)",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "var(--space-3)" }}>{val.icon}</div>
                <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-semibold)", marginBottom: "var(--space-2)" }}>
                  {val.title}
                </h3>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", lineHeight: 1.7 }}>
                  {val.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-obsidian)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "var(--space-10)" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Our Journey</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", color: "var(--color-white)", marginTop: "var(--space-2)" }}>
              17 Years of Milestones
            </h2>
          </div>
          <div style={{ position: "relative", maxWidth: "700px", margin: "0 auto" }}>
            {/* Timeline vertical line */}
            <div
              style={{
                position: "absolute",
                left: "60px",
                top: 0,
                bottom: 0,
                width: "2px",
                backgroundColor: "var(--color-gold)",
                opacity: 0.4,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
              {milestones.map((m, idx) => (
                <div key={idx} style={{ display: "flex", gap: "var(--space-6)", alignItems: "flex-start" }}>
                  <div
                    style={{
                      minWidth: "60px",
                      textAlign: "right",
                      color: "var(--color-gold)",
                      fontWeight: "bold",
                      fontSize: "var(--text-sm)",
                      paddingTop: "var(--space-1)",
                    }}
                  >
                    {m.year}
                  </div>
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      minWidth: "12px",
                      borderRadius: "50%",
                      backgroundColor: "var(--color-gold)",
                      marginTop: "var(--space-1)",
                      position: "relative",
                      zIndex: 1,
                    }}
                  />
                  <p style={{ color: "var(--color-sand)", fontSize: "var(--text-sm)", lineHeight: 1.7 }}>
                    {m.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-ivory)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "var(--space-10)" }}>
            <span className="text-overline">The People Behind the Craftsmanship</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", marginTop: "var(--space-2)" }}>
              Meet the Team
            </h2>
            <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-8)" }}>
            {team.map((member, idx) => (
              <div key={idx} className="card" style={{ textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "relative", height: "280px" }}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(26,26,26,0.8) 0%, transparent 60%)",
                    }}
                  />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{member.name}</h3>
                  <span
                    className="badge badge-premium"
                    style={{ marginBottom: "var(--space-3)" }}
                  >
                    {member.role}
                  </span>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", lineHeight: 1.7 }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MATERIALS ────────────────────────────────────────── */}
      <section style={{ padding: "var(--space-16) 0", backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "var(--space-10)" }}>
            <span className="text-overline">Premium Materials</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", marginTop: "var(--space-2)" }}>
              Our Granite Selection
            </h2>
            <div className="divider-gold" style={{ margin: "var(--space-4) auto", width: "80px" }} />
            <p style={{ color: "var(--color-stone)", maxWidth: "560px", margin: "0 auto" }}>
              We source only the finest granite varieties, selected for their density, weather resistance, and visual beauty. Each stone is quarried, inspected, and polished to our exacting standards.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-6)" }}>
            {[
              { name: "Zimbabwe Black", origin: "Zimbabwe", trait: "Deep obsidian lustre, exceptional polish retention, finest international granite", hex: "#1a1a1a" },
              { name: "Rustenburg Grey", origin: "South Africa", trait: "Classic SA stone, solid grey with crystalline speckling, affordable and durable", hex: "#6b6b6b" },
              { name: "African Red", origin: "Zimbabwe / SA", trait: "Rich burgundy-red hues, bold statement colour, UV-stable for outdoor use", hex: "#7a2a2a" },
              { name: "Capricorn Gold", origin: "South Africa", trait: "Warm golden tones, luxury premium appearance, rare and prestigious", hex: "#b8962e" },
            ].map((granite, idx) => (
              <div
                key={idx}
                style={{
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-md)",
                  transition: "transform var(--duration-normal)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <div
                  style={{
                    height: "120px",
                    backgroundColor: granite.hex,
                    background: `radial-gradient(ellipse at 30% 40%, ${granite.hex}cc, ${granite.hex})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      backgroundColor: granite.hex,
                      border: "3px solid rgba(255,255,255,0.2)",
                      boxShadow: "inset 0 2px 8px rgba(255,255,255,0.1)",
                    }}
                  />
                </div>
                <div style={{ padding: "var(--space-5)", backgroundColor: "var(--color-ivory)" }}>
                  <h4 style={{ fontWeight: "bold", marginBottom: "var(--space-1)" }}>{granite.name}</h4>
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--color-gold)", textTransform: "uppercase", fontWeight: "bold" }}>
                    {granite.origin}
                  </span>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-2)", lineHeight: 1.6 }}>
                    {granite.trait}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section
        style={{
          padding: "var(--space-16) 0",
          backgroundColor: "var(--color-obsidian)",
          textAlign: "center",
        }}
      >
        <div className="container" style={{ maxWidth: "640px" }}>
          <span className="text-overline" style={{ color: "var(--color-gold)" }}>Begin Your Journey</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)", color: "var(--color-white)", marginTop: "var(--space-3)", marginBottom: "var(--space-4)" }}>
            Let Us Help You Create<br />a Lasting Tribute
          </h2>
          <p style={{ color: "var(--color-sand)", marginBottom: "var(--space-8)", lineHeight: 1.7 }}>
            Browse our full catalogue of 160+ monuments or speak directly with one of our stonemason consultants on WhatsApp.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/catalogue" className="btn btn-primary btn-lg">
              Browse Catalogue
            </Link>
            <a
              href="https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20a%20monument."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
