"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePortal } from "@/context/PortalContext";

export default function CustomMemorialDesignerPage() {
  const { saveCustomDesignQuote } = usePortal();
  const router = useRouter();

  // Config selections state
  const [style, setStyle] = useState("Single Upright Headstone");
  const [graniteColour, setGraniteColour] = useState("Rustenburg Grey Granite");
  const [finish, setFinish] = useState("Full Mirror Polish");
  const [kerbing, setKerbing] = useState("Standard Granite Border");
  const [fullCover, setFullCover] = useState("Full Granite Chip Slab");
  const [headstoneSize, setHeadstoneSize] = useState("Standard (800mm x 550mm x 80mm)");
  const [engravingFont, setEngravingFont] = useState("Classic Roman Serif");
  const [letteringColour, setLetteringColour] = useState("24k Gold Leaf Inlay");
  const [crossSymbol, setCrossSymbol] = useState("Traditional Latin Cross");
  const [vasesCount, setVasesCount] = useState(2);
  const [portraitOption, setPortraitOption] = useState("A4 Ceramic Photo Plaque");
  const [inscriptionText, setInscriptionText] = useState("In Loving Memory of\nBongani Sipho Nkosi\n14 March 1958 - 28 April 2026\nForever in Our Hearts");

  // Instant pricing estimate logic
  const totalPrice = useMemo(() => {
    let price = 12000;
    if (style.includes("Double")) price += 8000;
    if (graniteColour.includes("Zimbabwe Black")) price += 3500;
    if (graniteColour.includes("African Red")) price += 2500;
    if (fullCover.includes("Granite Slab")) price += 4500;
    if (letteringColour.includes("24k Gold Leaf")) price += 1500;
    if (portraitOption.includes("Ceramic")) price += 2800;
    if (vasesCount === 2) price += 1200;
    return price;
  }, [style, graniteColour, fullCover, letteringColour, portraitOption, vasesCount]);

  const handleSaveQuote = () => {
    const createdQuote = saveCustomDesignQuote({
      style,
      graniteColour,
      finish,
      kerbing,
      fullCover,
      headstoneSize,
      engravingFont,
      letteringColour,
      crossSymbol,
      vasesCount,
      portraitOption,
      inscriptionText,
      totalPrice,
    });

    alert(`Custom Quotation Created!\n\nReference: ${createdQuote.id}\nItem: ${createdQuote.product}\nEstimated Total: R${createdQuote.amount.toLocaleString()}\n\nRedirecting to your Quotations Queue...`);
    router.push("/portal/quotes");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {/* HEADER CARD */}
      <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <div>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Customization Studio</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", color: "var(--color-obsidian)" }}>
              Interactive Memorial Designer
            </h1>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "4px" }}>
              Configure every detail of your family monument online — from granite selection to custom lettering and ceramic portraits.
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Estimated Total</span>
            <div style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--color-gold)" }}>
              R {totalPrice.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* DESIGNER SPLIT LAYOUT (OPTIONS LEFT, PREVIEW RIGHT) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: "var(--space-6)" }} className="designer-layout">
        {/* LEFT COLUMN: CUSTOMIZATION OPTIONS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          {/* Section 1: Monument Style & Material */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              1. Monument Structure & Granite
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }} className="grid-2">
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Monument Style</label>
                <select className="form-select" value={style} onChange={(e) => setStyle(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Single Upright Headstone</option>
                  <option>Double Memorial (Full Base)</option>
                  <option>Executive Book & Scroll</option>
                  <option>Heart Shape Memorial</option>
                  <option>Children's Angel Memorial</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Granite Type & Colour</label>
                <select className="form-select" value={graniteColour} onChange={(e) => setGraniteColour(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Rustenburg Grey Granite</option>
                  <option>Executive Zimbabwe Black</option>
                  <option>African Red Granite</option>
                  <option>Belfast Black Granite</option>
                  <option>Multi-Colour Red & Black</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Surface Finish</label>
                <select className="form-select" value={finish} onChange={(e) => setFinish(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Full Mirror Polish</option>
                  <option>Honed Matte Finish</option>
                  <option>Natural Rock Pitched Edges</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Headstone Dimensions</label>
                <select className="form-select" value={headstoneSize} onChange={(e) => setHeadstoneSize(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Standard (800mm x 550mm x 80mm)</option>
                  <option>Large Executive (950mm x 650mm x 100mm)</option>
                  <option>Compact (600mm x 450mm x 70mm)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Kerbing & Full Body Cover */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              2. Kerbing & Grave Coverage
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }} className="grid-2">
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Kerbing Surround</label>
                <select className="form-select" value={kerbing} onChange={(e) => setKerbing(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Standard Granite Border</option>
                  <option>Raised Executive Ledge Kerbing</option>
                  <option>Facebrick & Granite Combination</option>
                  <option>None (Headstone Only)</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Grave Cover</label>
                <select className="form-select" value={fullCover} onChange={(e) => setFullCover(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Full Granite Chip Slab (+R4,500)</option>
                  <option>White Marble Chips Fill</option>
                  <option>Black Granite Pebbles</option>
                  <option>Open Garden Bed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Inscription & Typography */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              3. Inscription & Lettering Style
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", marginBottom: "var(--space-4)" }} className="grid-2">
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Engraving Font</label>
                <select className="form-select" value={engravingFont} onChange={(e) => setEngravingFont(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Classic Roman Serif</option>
                  <option>Calligraphy Script</option>
                  <option>Clean Modern Sans-Serif</option>
                  <option>Traditional Gothic</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Lettering Inlay Colour</label>
                <select className="form-select" value={letteringColour} onChange={(e) => setLetteringColour(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>24k Gold Leaf Inlay (+R1,500)</option>
                  <option>Silver Metallic Inlay</option>
                  <option>Classic White Lettering</option>
                  <option>Deep Carved Natural (Unpainted)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Inscription Text Preview</label>
              <textarea
                className="form-textarea"
                rows={4}
                value={inscriptionText}
                onChange={(e) => setInscriptionText(e.target.value)}
                style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-display)" }}
              />
            </div>
          </div>

          {/* Section 4: Accessories & Artwork */}
          <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-xs)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--color-obsidian)" }}>
              4. Decorative Accessories & Artwork
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "var(--space-4)" }}>
              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Cross / Symbol</label>
                <select className="form-select" value={crossSymbol} onChange={(e) => setCrossSymbol(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>Traditional Latin Cross</option>
                  <option>Engraved Angel Wings</option>
                  <option>Praying Hands Emblem</option>
                  <option>Dove of Peace</option>
                  <option>None</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Granite Vases</label>
                <select className="form-select" value={vasesCount} onChange={(e) => setVasesCount(Number(e.target.value))} style={{ fontSize: "var(--text-xs)" }}>
                  <option value={2}>Pair of Vases (Left & Right)</option>
                  <option value={1}>Single Centre Vase</option>
                  <option value={0}>No Vases</option>
                </select>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: "var(--text-xs)", fontWeight: 700 }}>Photo Portrait Plaque</label>
                <select className="form-select" value={portraitOption} onChange={(e) => setPortraitOption(e.target.value)} style={{ fontSize: "var(--text-xs)" }}>
                  <option>A4 Ceramic Photo Plaque (+R2,800)</option>
                  <option>A3 Ceramic Photo Plaque</option>
                  <option>Laser Engraved Portrait on Granite</option>
                  <option>No Portrait Plaque</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REAL-TIME PREVIEW CARD & CTAs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          <div style={{ backgroundColor: "var(--color-obsidian)", color: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-lg)", position: "sticky", top: "calc(var(--header-height) + 20px)" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Live Design Render</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", marginTop: "4px", marginBottom: "var(--space-4)" }}>
              {style}
            </h3>

            {/* Visual Preview Box */}
            <div
              style={{
                backgroundColor: graniteColour.includes("Black") ? "#111" : graniteColour.includes("Red") ? "#4A1A1A" : "#3A3D40",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-6)",
                minHeight: "280px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                border: "2px solid rgba(244,160,26,0.3)",
                boxShadow: "inset 0 0 30px rgba(0,0,0,0.8)",
                marginBottom: "var(--space-5)",
                color: letteringColour.includes("Gold") ? "#F4A01A" : letteringColour.includes("Silver") ? "#E2E8F0" : "#FFFFFF",
              }}
            >
              {crossSymbol !== "None" && (
                <div style={{ fontSize: "28px", marginBottom: "8px", opacity: 0.9 }}>✝</div>
              )}
              <div style={{ fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, whiteSpace: "pre-line", lineHeight: 1.6, fontFamily: engravingFont.includes("Serif") ? "serif" : "sans-serif" }}>
                {inscriptionText}
              </div>
              {portraitOption !== "No Portrait Plaque" && (
                <div style={{ marginTop: "12px", padding: "4px 8px", borderRadius: "4px", backgroundColor: "rgba(255,255,255,0.15)", fontSize: "10px", color: "white" }}>
                  🖼️ {portraitOption}
                </div>
              )}
            </div>

            {/* Specification Specs List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "var(--text-xs)", color: "var(--color-sand)", marginBottom: "var(--space-5)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Granite:</span> <strong style={{ color: "white" }}>{graniteColour}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Finish:</span> <strong style={{ color: "white" }}>{finish}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Kerbing:</span> <strong style={{ color: "white" }}>{kerbing}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Lettering Inlay:</span> <strong style={{ color: "white" }}>{letteringColour}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Vases:</span> <strong style={{ color: "white" }}>{vasesCount} Granite Vases</strong>
              </div>
            </div>

            {/* Total Price & Action buttons */}
            <div style={{ padding: "var(--space-4)", backgroundColor: "rgba(255,255,255,0.06)", borderRadius: "var(--radius-md)", marginBottom: "var(--space-5)" }}>
              <div style={{ fontSize: "11px", color: "var(--color-sand)", textTransform: "uppercase" }}>Estimated Total Price</div>
              <div style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--color-gold)" }}>
                R {totalPrice.toLocaleString()}
              </div>
              <div style={{ fontSize: "10px", color: "var(--color-sand)", marginTop: "2px" }}>
                Includes quarry granite, custom engraving, delivery & installation.
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <button
                onClick={handleSaveQuote}
                className="btn btn-primary btn-sm"
                style={{ width: "100%", justifyContent: "center" }}
              >
                💾 Save & Request Official Quote
              </button>
              <Link href="/portal/messages" className="btn btn-secondary btn-sm" style={{ width: "100%", justifyContent: "center", color: "white", borderColor: "rgba(255,255,255,0.3)" }}>
                💬 Consult Stonemason
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .designer-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
