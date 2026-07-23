"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export default function Home() {
  // Hero slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [
    {
      image: "/images/PREMIUM/43k/43k(1).png",
      title: "Honoring Legacies with Dignity & Precision",
      subtitle: "South Africa's Premium Manufacturer of Handcrafted Granite Monuments",
    },
    {
      image: "/images/PREMIUM/92k/92k(1).png",
      title: "Exquisite Craftsmanship, Timeless Beauty",
      subtitle: "Our Executive Range monuments are designed to tell a unique story for eternity.",
    },
    {
      image: "/images/BUDGET/13k/13k(1).png",
      title: "Dignified Memorials for Every Family",
      subtitle: "Browse our Budget Range tombstones — high quality polished granite at affordable prices.",
    },
    {
      image: "/images/PREMIUM/50k/50k(1).png",
      title: "Premium Monuments. Installed with Care.",
      subtitle: "From R6,000 to R92,000 — we have a monument for every family and every budget.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Testimonials state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      quote: "LE2 Memorials handled my late father's tombstone with absolute care and respect. The Zimbabwe Black granite has a brilliant shine and the engraving was perfectly detailed in gold leaf. Thank you so much for the exceptional installation.",
      author: "Nomvula Khumalo",
      location: "Soweto, Johannesburg",
      rating: 5,
    },
    {
      quote: "I was worried about ordering from overseas, but their WhatsApp support made it so easy. They sent photos of the headstone during manufacture and after installation in Nelspruit. Highly recommended for their professional remote service.",
      author: "David Botha",
      location: "London, UK (Family in Mpumalanga)",
      rating: 5,
    },
    {
      quote: "Their lay-by payment option was a lifesaver. We were able to pay off the monument over 6 months with zero interest. The installation team was punctual and respectful at the cemetery. God bless LE2.",
      author: "Lerato Mokoena",
      location: "Bloemfontein, Free State",
      rating: 5,
    },
  ];

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const faqs = [
    {
      q: "What is included in the tombstone price?",
      a: "Our listed prices include the tombstone, standard headstone lettering (engraving up to 100 characters), professional installation at the cemetery, and a 10 to 30 year granite warranty depending on the range selected. Accessories are optional add-ons.",
    },
    {
      q: "How does the lay-by payment option work?",
      a: "We offer an interest-free lay-by payment plan. You pay a minimum deposit of 30% to secure the order and material price, then pay off the balance over 3 to 9 months. Manufacturing and installation commence once the final payment is cleared.",
    },
    {
      q: "What materials do you use for your tombstones?",
      a: "We manufacture our monuments exclusively using premium, weather-resistant natural granite. Popular options include local Rustenburg Grey, Zimbabwe Black, African Red, and luxury Capricorn Gold. We do not use low-quality reconstituted stone.",
    },
    {
      q: "How long does manufacturing and installation take?",
      a: "For our Budget Range, delivery and installation take approximately 14 days from design approval. Premium and custom monuments take 21 to 28 days due to the specialized carving, polishing, and architectural details required.",
    },
    {
      q: "Can you assist with cemetery permits and documentation?",
      a: "Yes, we guide you through the process. Our customer support team helps you obtain and fill out the cemetery permission letters, grave number verifications, and municipal installation permits.",
    },
    {
      q: "Which areas in South African do you install tombstones in?",
      a: "We have fully equipped installation teams serving Gauteng, KwaZulu-Natal, Limpopo, Mpumalanga, North West, and Free State. Contact us to verify your local cemetery's coverage.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Filter products for homepage previews
  const budgetProducts = products.filter((p) => p.range === "budget").slice(0, 3);
  const premiumProducts = products.filter((p) => p.range === "premium").slice(0, 3);

  return (
    <div style={{ position: "relative" }}>
      {/* 1. HERO SLIDER */}
      <section
        style={{
          position: "relative",
          height: "calc(100vh - var(--header-height))",
          minHeight: "550px",
          overflow: "hidden",
          backgroundColor: "var(--color-obsidian)",
        }}
      >
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              inset: 0,
              opacity: index === currentSlide ? 1 : 0,
              visibility: index === currentSlide ? "visible" : "hidden",
              transition: "opacity 1.5s var(--ease-in-out), visibility 1.5s var(--ease-in-out)",
              zIndex: 1,
            }}
          >
            {/* Background image with luxury charcoal overlay */}
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                style={{ objectFit: "cover", opacity: 0.45 }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(26,26,26,0.9) 10%, rgba(26,26,26,0.3) 100%)",
                }}
              />
            </div>

            {/* Slider Content */}
            <div
              className="container"
              style={{
                position: "absolute",
                top: "50%",
                left: "0",
                right: "0",
                transform: "translateY(-50%)",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "var(--space-6)",
              }}
            >
              <span className="text-overline animate-fade-in-down">Premium Stonemasonry</span>
              <h1
                style={{
                  color: "var(--color-white)",
                  maxWidth: "800px",
                  lineHeight: "1.1",
                  fontFamily: "var(--font-display)",
                }}
                className="animate-fade-in-up"
              >
                {slide.title}
              </h1>
              <p
                style={{
                  color: "var(--color-sand)",
                  fontSize: "var(--text-lg)",
                  maxWidth: "600px",
                  lineHeight: "1.6",
                }}
                className="animate-fade-in-up delay-1"
              >
                {slide.subtitle}
              </p>
              <div
                style={{ display: "flex", gap: "var(--space-4)", marginTop: "var(--space-2)" }}
                className="animate-fade-in-up delay-2"
              >
                {/* <Link href="/catalogue" className="btn btn-primary btn-lg">
                  Browse Catalogue
                </Link> */}
                <Link href="/quote" className="btn btn-white btn-lg btn-secondary" style={{ border: "2px solid var(--color-white)" }}>
                  Request Quotation
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicator Dots */}
        {/* <div
          style={{
            position: "absolute",
            bottom: "var(--space-8)",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            display: "flex",
            gap: "var(--space-3)",
          }}
        >
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "var(--radius-full)",
                border: "none",
                backgroundColor: index === currentSlide ? "var(--color-gold)" : "rgba(255,255,255,0.3)",
                cursor: "pointer",
                transition: "background-color var(--duration-normal)",
              }}
            />
          ))}
        </div>*/}
      </section>

      {/* 2. VALUE PROPOSITION STATS */}
      {/*<section
        style={{
          backgroundColor: "var(--color-ivory)",
          borderBottom: "1px solid rgba(0,0,0,0.05)",
          padding: "var(--space-8) 0",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "var(--space-8)",
              textAlign: "center",
            }}
          >
            {[
              { label: "Years of Craftsmanship", val: "15+" },
              { label: "Memorials Installed", val: "5,000+" },
              { label: "Granite Structural Warranty", val: "Up to 30 Years" },
              { label: "Lay-by Available", val: "0% Interest" },
            ].map((stat, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-3xl)",
                    fontWeight: "var(--weight-bold)",
                    color: "var(--color-gold)",
                  }}
                >
                  {stat.val}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--weight-semibold)",
                    color: "var(--color-charcoal)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--tracking-wide)",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BUDGET RANGE PREVIEW */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="text-overline">Dignified & Affordable</span>
            <h2>Budget Monument Range</h2>
            <div className="divider-gold" />
            <p>Our Budget Range offers beautiful, robust grey and dark polished granite headstones, fully installed with premium lettering at prices designed to meet every family's budget.</p>
          </div>

          <div className="grid-3">
            {budgetProducts.map((product) => (
              <div key={product.id} className="card card-interactive">
                <div style={{ position: "relative", height: "240px", width: "100%" }}>
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "var(--space-3)",
                      right: "var(--space-3)",
                    }}
                  >
                    <span className="badge badge-budget">Budget Range</span>
                  </div>
                </div>
                <div className="card-body">
                  <span className="text-caption">{product.code}</span>
                  <h3 className="card-title" style={{ fontSize: "var(--text-lg)" }}>{product.name}</h3>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginBottom: "var(--space-4)" }}>
                    {product.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid var(--color-ivory)",
                      paddingTop: "var(--space-4)",
                    }}
                  >
                    <div>
                      <div className="card-price-from">Price fully installed</div>
                      <div className="card-price"><span className="currency-symbol">R</span> {product.price.toLocaleString("en-ZA")}</div>
                    </div>
                    <Link href={`/catalogue/${product.slug}`} className="btn btn-secondary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "var(--space-10)" }}>
            <Link href="/catalogue?range=budget" className="btn btn-secondary">
              View Entire Budget Catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM RANGE PREVIEW */}
      <section className="section bg-ivory granite-texture">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-header">
            <span className="text-overline">Artistic & Prestigious</span>
            <h2>Premium Monument Range</h2>
            <div className="divider-gold" />
            <p>Crafted from world-renowned deep Zimbabwe Black and Capricorn Gold granite, our Executive Range tombstones feature architectural columns, grand bases, and custom stonemason detail.</p>
          </div>

          <div className="grid-3">
            {premiumProducts.map((product) => (
              <div key={product.id} className="card card-interactive">
                <div style={{ position: "relative", height: "240px", width: "100%" }}>
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "var(--space-3)",
                      right: "var(--space-3)",
                    }}
                  >
                    <span className="badge badge-premium">Premium Range</span>
                  </div>
                </div>
                <div className="card-body">
                  <span className="text-caption">{product.code}</span>
                  <h3 className="card-title" style={{ fontSize: "var(--text-lg)" }}>{product.name}</h3>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginBottom: "var(--space-4)" }}>
                    {product.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid var(--color-ivory)",
                      paddingTop: "var(--space-4)",
                    }}
                  >
                    <div>
                      <div className="card-price-from">Price fully installed</div>
                      <div className="card-price"><span className="currency-symbol">R</span> {product.price.toLocaleString("en-ZA")}</div>
                    </div>
                    <Link href={`/catalogue/${product.slug}`} className="btn btn-secondary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "var(--space-10)" }}>
            <Link href="/catalogue?range=premium" className="btn btn-primary">
              Explore Executive Range
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE LE2 MEMORIALS */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="text-overline">Trust & Excellence</span>
            <h2>Why Choose LE2 Memorials</h2>
            <div className="divider-gold" />
            <p>We are a dedicated local stonemasonry firm combining luxury design standards with flexible client terms.</p>
          </div>

          <div className="grid-3" style={{ gap: "var(--space-10)" }}>
            {[
              {
                title: "100% Genuine Granite",
                desc: "We work strictly with premium grade Rustenburg Grey and Zimbabwe Black granite. No concrete mixes, artificial fills, or aggregate blends.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M21 9H3M21 15H3M12 3v18" />
                  </svg>
                ),
              },
              {
                title: "Professional Installation",
                desc: "Our trained municipal installation teams carry out standard cemetery leveling, concrete setting, and structural anchoring securely.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                ),
              },
              {
                title: "Interest-Free Lay-by",
                desc: "Purchase and lock in the material price today, then pay off the balance over 3 to 9 months with zero interest fees or hidden costs.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                ),
              },
              {
                title: "Structural Warranties",
                desc: "Every headstone structure carries a formal guarantee covering granite cracks, lettering degradation, and foundation alignment stability.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
              },
              {
                title: "Secure Payment Partners",
                desc: "We support major local South African merchant partners including PayFast, Ozow instant bank EFT, Yoco, and safe manual banking.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                  </svg>
                ),
              },
              {
                title: "Compassionate Support",
                desc: "Our bilingual consultants speak English, isiZulu, Afrikaans, Sesotho, Setswana, and isiXhosa to guide you through grave permits and layout designs.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                ),
              },
            ].map((prop, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "var(--space-4)",
                  padding: "var(--space-6)",
                  borderRadius: "var(--radius-lg)",
                  backgroundColor: "var(--color-ivory)",
                }}
              >
                {prop.icon}
                <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-semibold)" }}>{prop.title}</h3>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", lineHeight: "1.6" }}>{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS CAROUSEL */}
      <section className="section bg-charcoal">
        <div className="container">
          <div className="section-header">
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Client Testimonials</span>
            <h2 style={{ color: "var(--color-white)" }}>Words of Appreciation</h2>
            <div className="divider-gold" />
          </div>

          <div
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              textAlign: "center",
              position: "relative",
              padding: "0 var(--space-8)",
            }}
          >
            <span style={{ fontSize: "64px", fontFamily: "var(--font-display)", color: "var(--color-gold)", lineHeight: 0, display: "block", marginBottom: "var(--space-2)" }}>“</span>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-xl)",
                fontStyle: "italic",
                lineHeight: "1.6",
                color: "var(--color-white)",
                marginBottom: "var(--space-6)",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {testimonials[activeTestimonial].quote}
            </p>
            <h4 style={{ color: "var(--color-white)", fontSize: "var(--text-md)", fontWeight: "var(--weight-semibold)" }}>
              {testimonials[activeTestimonial].author}
            </h4>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-sand)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>
              {testimonials[activeTestimonial].location}
            </span>

            {/* Stars */}
            <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginTop: "var(--space-3)" }}>
              {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                <svg key={i} width="16" height="16" fill="var(--color-gold)" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>

            {/* Controls */}
            <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-3)", marginTop: "var(--space-8)" }}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  aria-label={`Testimonial ${index + 1}`}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "var(--radius-full)",
                    border: "none",
                    backgroundColor: index === activeTestimonial ? "var(--color-gold)" : "rgba(255,255,255,0.2)",
                    cursor: "pointer",
                    transition: "background-color var(--duration-normal)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="section bg-white">
        <div className="container container-narrow">
          <div className="section-header">
            <span className="text-overline">Information Center</span>
            <h2>Frequently Asked Questions</h2>
            <div className="divider-gold" />
            <p>Get answers to common queries regarding material selection, lay-by contracts, and grave permits.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  style={{
                    border: "1px solid var(--color-ivory)",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    backgroundColor: isOpen ? "var(--color-ivory)" : "var(--color-white)",
                    transition: "all var(--duration-normal) var(--ease-out)",
                  }}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    style={{
                      width: "100%",
                      padding: "var(--space-4) var(--space-6)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span style={{ fontSize: "var(--text-base)", fontWeight: "var(--weight-semibold)", color: "var(--color-obsidian)" }}>
                      {faq.q}
                    </span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-stone)"
                      strokeWidth="2"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform var(--duration-normal)",
                      }}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: "0 var(--space-6) var(--space-4) var(--space-6)",
                        fontSize: "var(--text-sm)",
                        color: "var(--color-granite)",
                        lineHeight: "1.6",
                        animation: "fadeIn var(--duration-normal) var(--ease-out) both",
                      }}
                    >
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CONTACT & LOCATION SECTION */}
      <section className="section bg-ivory" style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}>
        <div className="container">
          <div className="section-header">
            <span className="text-overline">Get In Touch</span>
            <h2>Request a Call Back</h2>
            <div className="divider-gold" />
            <p>Fill out our short form below and a stonemason consultant will contact you within 24 hours to discuss options and quotation estimates.</p>
          </div>

          <div className="grid-2" style={{ alignItems: "center" }}>
            {/* Contact Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your call-back request has been submitted. A consultant will contact you shortly.");
              }}
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-8)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-md)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <div className="form-group">
                <label className="form-label" htmlFor="client-name">Your Full Name</label>
                <input className="form-input" type="text" id="client-name" placeholder="e.g. Thabo Molefe" required />
              </div>
              <div className="grid-2" style={{ gap: "var(--space-4)" }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="client-phone">Phone Number</label>
                  <input className="form-input" type="tel" id="client-phone" placeholder="e.g. 062 733 6016" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="client-email">Email Address (Optional)</label>
                  <input className="form-input" type="email" id="client-email" placeholder="e.g. name@example.com" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="monument-interest">Tombstone Range Interest</label>
                <select className="form-select" id="monument-interest" required defaultValue="budget">
                  <option value="budget">Budget Monument Range (From R6,500)</option>
                  <option value="premium">Premium Monument Range (From R24,500)</option>
                  <option value="custom">Fully Bespoke Custom Design</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="client-message">Additional Notes or Cemetery Location</label>
                <textarea className="form-textarea" id="client-message" placeholder="Include any details such as preferred granite colour, or target budget..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: "var(--space-2)" }}>
                Submit Enquiry
              </button>
            </form>

            {/* Support info card */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)" }}>
                Start a Conversation on WhatsApp
              </h3>
              <p style={{ color: "var(--color-stone)", lineHeight: "1.6" }}>
                Need immediate help or want to send us layout drawings? Click the button below to connect with our WhatsApp support line instantly. You can speak to us in English, isiZulu, Afrikaans, Sesotho, Setswana, or isiXhosa.
              </p>
              <div>
                <a
                  href="https://wa.me/27627336016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                  style={{ gap: "var(--space-3)" }}
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style={{ verticalAlign: "middle" }}>
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.79-11.727c.121-.2.43-.321.833-.523.403-.201 2.383-1.176 2.748-1.309.363-.133.628-.201.896.201.268.403 1.04 1.309 1.275 1.579.235.269.47.299.873.099.403-.201 1.7-.627 3.238-1.999 1.196-1.067 2.004-2.385 2.239-2.787.236-.403.025-.62-.176-.821-.18-.18-.403-.47-.604-.705-.201-.235-.269-.403-.403-.672-.135-.269-.068-.503-.034-.705.034-.201.268-.974.369-1.21.097-.234.196-.203.268-.203h.206c.201 0 .528.074.805.378.277.301 1.057 1.033 1.157 1.233.1.201.1.378.05.503-.05.125-.378.301-.806.705-.428.403-.705.672-1.007.973.197.39.73 1.48 1.575 2.23 1.096.974 2.02 1.274 2.306 1.408.286.134.504.099.689-.101.185-.2.806-.939.991-1.26.185-.322.37-.269.622-.168.252.1.1.369.302.47 1.513.755 2.504 1.251 2.756 1.352.252.1.42.151.756.151s1.395-.067 1.831-.269c.437-.201 2.756-1.125 3.143-2.215.387-1.09.387-2.02.269-2.216z" />
                  </svg>
                  Chat with a Stonemason
                </a>
              </div>

              {/* Business highlights cards */}
              <div
                style={{
                  borderLeft: "4px solid var(--color-gold)",
                  paddingLeft: "var(--space-4)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                }}
              >
                <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--color-obsidian)" }}>Office Hours:</span>
                <span style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>Monday – Friday: 08:00 – 17:00 | Saturday: 08:00 – 13:00</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
