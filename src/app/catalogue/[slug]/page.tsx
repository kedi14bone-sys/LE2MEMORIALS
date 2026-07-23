"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { products, Product } from "@/data/products";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  // Find target product
  const product = useMemo(() => {
    return products.find((p) => p.slug === slug);
  }, [slug]);

  // Gallery Active Image state
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Tabs state
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "delivery">("desc");

  // Selection states (swatches)
  const [selectedColour, setSelectedColour] = useState("");
  const [selectedFinish, setSelectedFinish] = useState("");

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "var(--space-16) 0" }}>
        <h2>Product Not Found</h2>
        <p style={{ margin: "var(--space-4) 0", color: "var(--color-stone)" }}>
          The monument you are looking for does not exist or has been catalogued under a different code.
        </p>
        <Link href="/catalogue" className="btn btn-primary">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  // Pre-fill selection swatches on load/change
  if (!selectedColour && product.graniteColours.length > 0) {
    setSelectedColour(product.graniteColours[0]);
  }
  if (!selectedFinish && product.finish.length > 0) {
    setSelectedFinish(product.finish[0]);
  }

  // Get related products
  const relatedProducts = products
    .filter((p) => p.range === product.range && p.id !== product.id)
    .slice(0, 3);

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container">
        
        {/* Breadcrumbs */}
        <nav style={{ marginBottom: "var(--space-8)", fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>
          <Link href="/home">Home</Link>
          <span style={{ margin: "0 var(--space-2)" }}>/</span>
          <Link href="/catalogue">Catalogue</Link>
          <span style={{ margin: "0 var(--space-2)" }}>/</span>
          <Link href={`/catalogue?range=${product.range}`}>
            {product.range === "premium" ? "Executive" : "Budget"} Range
          </Link>
          <span style={{ margin: "0 var(--space-2)" }}>/</span>
          <span style={{ color: "var(--color-obsidian)" }}>{product.name}</span>
        </nav>

        {/* Top Product Showcase (Gallery + Details Panel) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-12)", marginBottom: "var(--space-16)" }}>
          
          {/* Gallery Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div
              onClick={() => setIsLightboxOpen(true)}
              style={{
                position: "relative",
                aspectRatio: "4 / 3",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                border: "1px solid var(--color-ivory)",
                cursor: "zoom-in",
              }}
            >
              <Image
                src={product.images[activeImageIdx]}
                alt={product.name}
                fill
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "var(--space-3)",
                  right: "var(--space-3)",
                  backgroundColor: "rgba(0, 0, 0, 0.6)",
                  color: "white",
                  padding: "6px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>
            </div>

            {/* Thumbnails Row */}
            {product.images.length > 1 && (
              <div style={{ display: "flex", gap: "var(--space-3)" }}>
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    style={{
                      position: "relative",
                      width: "80px",
                      height: "60px",
                      borderRadius: "var(--radius-md)",
                      overflow: "hidden",
                      border: idx === activeImageIdx ? "2px solid var(--color-gold)" : "2.5px solid transparent",
                      cursor: "pointer",
                    }}
                  >
                    <Image src={img} alt={`Thumbnail ${idx + 1}`} fill style={{ objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details / Specifications Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div>
              <span className="text-caption">{product.code}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginTop: "var(--space-1)" }}>
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)" }}>{product.name}</h1>
                <span className={`badge ${product.range === "premium" ? "badge-premium" : "badge-budget"}`}>
                  {product.range === "premium" ? "Executive Range" : "Budget Range"}
                </span>
              </div>
            </div>

            {/* Price section */}
            <div style={{ backgroundColor: "var(--color-ivory)", padding: "var(--space-4) var(--space-6)", borderRadius: "var(--radius-md)" }}>
              <span className="text-caption" style={{ textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>
                Price fully installed:
              </span>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-3xl)",
                  fontWeight: "var(--weight-bold)",
                  color: "var(--color-gold)",
                  marginTop: "var(--space-1)",
                }}
              >
                <span className="currency-symbol">R</span> {product.price.toLocaleString("en-ZA")}
              </div>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-2)" }}>
                * Price includes professional site leveling, standard concrete foundation anchoring, and up to 100 engraved headstone characters.
              </p>
            </div>

            {/* Color swatches selector */}
            <div>
              <span className="form-label" style={{ display: "block", marginBottom: "var(--space-2)" }}>
                Granite Colour: <strong style={{ color: "var(--color-gold)" }}>{selectedColour}</strong>
              </span>
              <div style={{ display: "flex", gap: "var(--space-3)" }}>
                {product.graniteColours.map((colour) => (
                  <button
                    key={colour}
                    onClick={() => setSelectedColour(colour)}
                    style={{
                      padding: "var(--space-2) var(--space-4)",
                      fontSize: "var(--text-xs)",
                      fontWeight: "var(--weight-semibold)",
                      border: colour === selectedColour ? "2px solid var(--color-gold)" : "1px solid var(--color-sand)",
                      backgroundColor: colour === selectedColour ? "var(--color-gold-pale)" : "var(--color-white)",
                      borderRadius: "var(--radius-sm)",
                      cursor: "pointer",
                      transition: "all var(--duration-fast)",
                    }}
                  >
                    {colour}
                  </button>
                ))}
              </div>
            </div>

            {/* Finish selection */}
            <div>
              <span className="form-label" style={{ display: "block", marginBottom: "var(--space-2)" }}>
                Surface Finish: <strong style={{ color: "var(--color-gold)" }}>{selectedFinish}</strong>
              </span>
              <div style={{ display: "flex", gap: "var(--space-3)" }}>
                {product.finish.map((f) => (
                  <button
                    key={f}
                    onClick={() => setSelectedFinish(f)}
                    style={{
                      padding: "var(--space-2) var(--space-4)",
                      fontSize: "var(--text-xs)",
                      textTransform: "uppercase",
                      border: f === selectedFinish ? "2px solid var(--color-gold)" : "1px solid var(--color-sand)",
                      backgroundColor: f === selectedFinish ? "var(--color-gold-pale)" : "var(--color-white)",
                      borderRadius: "var(--radius-sm)",
                      cursor: "pointer",
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Indicators checklist */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "var(--space-3)",
                borderTop: "1px solid var(--color-ivory)",
                borderBottom: "1px solid var(--color-ivory)",
                padding: "var(--space-4) 0",
                fontSize: "var(--text-sm)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <svg width="18" height="18" fill="none" stroke="var(--color-success)" strokeWidth="3" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Professional Installation</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <svg width="18" height="18" fill="none" stroke="var(--color-success)" strokeWidth="3" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Interest-Free Lay-by</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <svg width="18" height="18" fill="none" stroke="var(--color-success)" strokeWidth="3" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{product.warrantyYears} Year Structural Warranty</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <svg width="18" height="18" fill="none" stroke="var(--color-success)" strokeWidth="3" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>~{product.estimatedInstallationDays} Days Setup Time</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div style={{ display: "flex", gap: "var(--space-4)", marginTop: "var(--space-2)" }}>
              <button
                onClick={() => router.push(`/quote?product=${product.code}&colour=${selectedColour}&finish=${selectedFinish}`)}
                className="btn btn-primary btn-lg"
                style={{ flexGrow: 1 }}
              >
                Request Quotation
              </button>
              <a
                href={`https://wa.me/27627336016?text=I%20am%20interested%20in%20monument%20model%20${product.code}%20(${product.name})`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

        </div>

        {/* Tabs section (Detailed specification lists) */}
        <div style={{ marginBottom: "var(--space-16)" }}>
          <div style={{ borderBottom: "2px solid var(--color-ivory)", display: "flex", gap: "var(--space-6)", marginBottom: "var(--space-6)" }}>
            {[
              { id: "desc", label: "Description & Stone Details" },
              { id: "specs", label: "Structural Specs" },
              { id: "delivery", label: "Delivery & Areas Covered" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  padding: "var(--space-3) 0",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-sm)",
                  fontWeight: activeTab === tab.id ? "var(--weight-semibold)" : "var(--weight-medium)",
                  color: activeTab === tab.id ? "var(--color-gold)" : "var(--color-stone)",
                  border: "none",
                  borderBottom: activeTab === tab.id ? "2px solid var(--color-gold)" : "2px solid transparent",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                  marginBottom: "-2px",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ padding: "var(--space-2) 0", lineHeight: "1.7" }}>
            {activeTab === "desc" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                <p>{product.description}</p>
                <p>
                  We source only the finest blocks of <strong>{product.material}</strong> directly from specialized Southern African quarries. 
                  This stone is cut using computer-controlled diamond wire saws and polished over 7 cycles to achieve a deep glass-like reflective finish 
                  which will withstand the harsh South African sun, rain, and hail without degrading.
                </p>
              </div>
            )}

            {activeTab === "specs" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Product Code:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.code}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Height:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.dimensions.height}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Width:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.dimensions.width}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Thickness:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.dimensions.thickness}</td>
                    </tr>
                  </tbody>
                </table>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Material Type:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.material}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Accessories:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.accessories.join(", ") || "None"}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid var(--color-ivory)" }}>
                      <td style={{ padding: "var(--space-3) 0", fontWeight: "bold" }}>Lettering:</td>
                      <td style={{ padding: "var(--space-3) 0" }}>{product.engravingOptions.join(", ")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "delivery" && (
              <div>
                <p style={{ marginBottom: "var(--space-3)" }}>
                  Our professional, insured delivery and stonemasonry installation crews regularly service the following areas:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "var(--space-2)" }}>
                  {product.deliveryAreas.map((area) => (
                    <div key={area} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--color-gold)" }} />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>
                  * If your target cemetery lies outside these listed areas, please contact our support team. Special arrangements and regional transport permits can be organized.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Showcase */}
        {relatedProducts.length > 0 && (
          <section style={{ borderTop: "1px solid var(--color-ivory)", paddingTop: "var(--space-12)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-8)" }}>
              Similar Monuments of Interest
            </h2>
            <div className="grid-3">
              {relatedProducts.map((p) => (
                <div key={p.id} className="card">
                  <div style={{ position: "relative", height: "200px", width: "100%" }}>
                    <Image src={p.images[0]} alt={p.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div className="card-body">
                    <span className="text-caption">{p.code}</span>
                    <h3 className="card-title" style={{ fontSize: "var(--text-md)" }}>{p.name}</h3>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "var(--space-4)" }}>
                      <span className="card-price"><span className="currency-symbol">R</span> {p.price.toLocaleString("en-ZA")}</span>
                      <Link href={`/catalogue/${p.slug}`} className="btn btn-secondary btn-sm">
                        View Specs
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
          }}
        >
          {/* Close button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            style={{
              position: "absolute",
              top: "var(--space-6)",
              right: "var(--space-6)",
              background: "none",
              border: "none",
              color: "white",
              fontSize: "2.5rem",
              cursor: "pointer",
              zIndex: 1001,
            }}
          >
            &times;
          </button>
          
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "90vw",
              height: "80vh",
              maxWidth: "1000px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              src={product.images[activeImageIdx]}
              alt={product.name}
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
