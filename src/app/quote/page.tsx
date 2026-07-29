"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products, Product } from "@/data/products";

function QuoteBuilderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL query pre-fills
  const queryProductCode = searchParams?.get("product") || "";
  const queryColour = searchParams?.get("colour") || "";
  const queryFinish = searchParams?.get("finish") || "";

  // Step state
  const [step, setStep] = useState(1);

  // Form selections state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedColour, setSelectedColour] = useState("");
  const [selectedFinish, setSelectedFinish] = useState("");
  const [engravingText, setEngravingText] = useState("");
  const [engravingFont, setEngravingFont] = useState("classic");
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [cemeteryLocation, setCemeteryLocation] = useState("");
  const [installationProvince, setInstallationProvince] = useState("Gauteng");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactWhatsApp, setContactWhatsApp] = useState(true);
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [expectedUnveilingDate, setExpectedUnveilingDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [generatedQuoteRef, setGeneratedQuoteRef] = useState("");

  // Pre-fill fields from URL queries on mount
  useEffect(() => {
    if (queryProductCode) {
      const match = products.find((p) => p.code === queryProductCode);
      if (match) {
        setSelectedProduct(match);
        setSelectedColour(queryColour || match.graniteColours[0] || "");
        setSelectedFinish(queryFinish || match.finish[0] || "");
        setStep(2); // Skip Step 1 and go directly to Step 2
      }
    }
  }, [queryProductCode, queryColour, queryFinish]);

  // List of accessories available
  const availableAccessories = [
    { id: "vase", name: "Premium Granite Flower Vase (R1,200)", price: 1200 },
    { id: "pebble", name: "White Marble Pebble Infill (R1,800)", price: 1800 },
    { id: "chips", name: "Grey Granite Chips Ledger Surround (R1,500)", price: 1500 },
    { id: "fence", name: "Forged Galvanized Steel Perimeter Fence (R3,500)", price: 3500 },
    { id: "book", name: "Engraved Granite Bible Ornament (R2,000)", price: 2000 },
  ];

  // AI Epitaph Suggester (Offline mockup powered by custom list of dignified suggestions)
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [deceasedRelation, setDeceasedRelation] = useState("father");

  const generateSuggestions = () => {
    const suggestions: Record<string, string[]> = {
      father: [
        "A loving father, tender and kind, what a beautiful memory he left behind.",
        "In God's care he rests above, in our hearts he rests with love.",
        "A life well-lived, a memory beautiful, a guide forever in our lives.",
        "Rest in peace, dear father. Your legacy of strength and love guides us always.",
      ],
      mother: [
        "A mother's love is a blessing that lives on in our hearts forever.",
        "Her gentle smile and warm embrace will never be replaced.",
        "An angel on earth, now a guardian angel in heaven.",
        "She clothed herself with strength and dignity, and she laughed without fear of the future.",
      ],
      spouse: [
        "Loving companion, eternal partner, forever united in God's love.",
        "The best part of my life was spent walking beside you.",
        "Love is eternal, a bond that death cannot sever.",
      ],
      child: [
        "Too pure for this earth, a beautiful flower blooming in God's garden.",
        "An angel whispered: 'Your place is ready in heaven above.'",
        "Held in our arms for a little while, held in our hearts forever.",
      ],
    };

    setAiSuggestions(suggestions[deceasedRelation] || suggestions.father);
  };

  // Additional options state
  const [selectedFoundation, setSelectedFoundation] = useState("");
  const [selectedPictureEngraving, setSelectedPictureEngraving] = useState("");
  const [selectedFullBody, setSelectedFullBody] = useState("");

  const foundationOptions = [
    { id: "facebrick_sandstone", name: "Facebrick & Sandstone Foundation", price: 6000 },
    { id: "sandstone", name: "Sandstone Foundation", price: 9600 },
    { id: "facebrick", name: "Facebrick Foundation", price: 2500 },
    { id: "cement_brick", name: "Cement Brick Foundation", price: 1500 },
  ];

  const pictureEngravingOptions = [
    { id: "engraving_a4", name: "A4 Picture Engraving", price: 2700 },
    { id: "engraving_combo", name: "Combo Picture Engraving (Each)", price: 2200 },
  ];

  const fullBodyOptions = [
    { id: "fullbody_chips", name: "Caps with Chips", price: 4500 },
    { id: "fullbody_ledger", name: "Ledger With Caps", price: 6500 },
  ];

  // Auto-calculate running total price
  const totalPrice = useMemo(() => {
    if (!selectedProduct) return 0;
    let total = selectedProduct.price;
    selectedAccessories.forEach((accId) => {
      const match = availableAccessories.find((a) => a.id === accId);
      if (match) total += match.price;
    });

    const foundationMatch = foundationOptions.find((f) => f.id === selectedFoundation);
    if (foundationMatch) total += foundationMatch.price;

    const engravingMatch = pictureEngravingOptions.find((e) => e.id === selectedPictureEngraving);
    if (engravingMatch) total += engravingMatch.price;

    const fullBodyMatch = fullBodyOptions.find((b) => b.id === selectedFullBody);
    if (fullBodyMatch) total += fullBodyMatch.price;

    return total;
  }, [selectedProduct, selectedAccessories, selectedFoundation, selectedPictureEngraving, selectedFullBody]);

  const handleAccessoryToggle = (id: string) => {
    setSelectedAccessories((prev) =>
      prev.includes(id) ? prev.filter((acc) => acc !== id) : [...prev, id]
    );
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contactName,
          contactPhone,
          contactEmail,
          productCode: selectedProduct?.code || "Custom",
          productName: selectedProduct?.name || "Custom Monument Layout",
          cemeteryLocation,
          installationProvince,
          expectedUnveilingDate,
          amount: totalPrice,
          additionalNotes,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setGeneratedQuoteRef(result.data.id);
        setStep(5);
      } else {
        setSubmitError(result.error || "Failed to submit booking. Please try again.");
      }
    } catch (error) {
      setSubmitError("Failed to submit request. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: "var(--color-ivory)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container container-narrow">
        
        {/* Step Progress Tracker */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-8)", position: "relative" }}>
          {/* Progress line */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "40px",
              right: "40px",
              height: "2px",
              backgroundColor: "var(--color-sand)",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "40px",
              width: `${(step - 1) * 25}%`,
              height: "2px",
              backgroundColor: "var(--color-gold)",
              zIndex: 2,
              transition: "width var(--duration-normal)",
            }}
          />

          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              style={{
                position: "relative",
                zIndex: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  backgroundColor: step >= i ? "var(--color-gold)" : "var(--color-white)",
                  color: step >= i ? "var(--color-white)" : "var(--color-stone)",
                  border: "2px solid var(--color-gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  transition: "all var(--duration-normal)",
                }}
              >
                {i === 5 && step === 5 ? "✓" : i}
              </div>
              <span style={{ fontSize: "10px", textTransform: "uppercase", fontWeight: "var(--weight-semibold)" }}>
                {i === 1 && "Select"}
                {i === 2 && "Configure"}
                {i === 3 && "Options"}
                {i === 4 && "Contact"}
                {i === 5 && "Finished"}
              </span>
            </div>
          ))}
        </div>

        {/* Step Content Wrapper */}
        <div
          style={{
            backgroundColor: "var(--color-white)",
            padding: "var(--space-8)",
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-md)",
            minHeight: "400px",
          }}
        >
          {/* STEP 1: SELECT MONUMENT */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <div>
                <h2 style={{ fontSize: "var(--text-xl)", fontWeight: "bold" }}>Select Monument Base Design</h2>
                <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                  Choose from our primary ranges to customize details.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                {products.map((p) => {
                  const isSelected = selectedProduct?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p);
                        setSelectedColour(p.graniteColours[0]);
                        setSelectedFinish(p.finish[0]);
                      }}
                      style={{
                        display: "flex",
                        gap: "var(--space-4)",
                        padding: "var(--space-4)",
                        border: isSelected ? "2px solid var(--color-gold)" : "1px solid var(--color-sand)",
                        borderRadius: "var(--radius-md)",
                        cursor: "pointer",
                        backgroundColor: isSelected ? "var(--color-gold-pale)" : "transparent",
                        transition: "all var(--duration-fast)",
                      }}
                    >
                      <div style={{ position: "relative", width: "100px", height: "75px", flexShrink: 0, borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
                        <Image src={p.images[0]} alt={p.name} fill style={{ objectFit: "cover" }} />
                      </div>
                      <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                          <h4 style={{ fontSize: "var(--text-md)", fontWeight: "bold" }}>{p.name} ({p.code})</h4>
                          <span style={{ fontWeight: "bold", color: "var(--color-gold)", fontSize: "var(--text-sm)" }}>
                            <span className="currency-symbol">R</span> {p.price.toLocaleString("en-ZA")}
                          </span>
                        </div>
                        <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-1)" }}>
                          {p.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "var(--space-4)" }}>
                <button
                  disabled={!selectedProduct}
                  onClick={() => setStep(2)}
                  className="btn btn-primary"
                  style={{ opacity: selectedProduct ? 1 : 0.5 }}
                >
                  Continue to Configure
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CONFIGURE (Granite, Finish, Engraving) */}
          {step === 2 && selectedProduct && (
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <div>
                <h2 style={{ fontSize: "var(--text-xl)", fontWeight: "bold" }}>Configure Inscriptions & Stone Options</h2>
                <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                  Choose stone color, surface finishes, and layout engraving options.
                </p>
              </div>

              {/* Color Swatches */}
              <div className="form-group">
                <label className="form-label">Selected Granite Colour</label>
                <div style={{ display: "flex", gap: "var(--space-3)" }}>
                  {selectedProduct.graniteColours.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColour(c)}
                      className={`btn btn-sm ${selectedColour === c ? "btn-primary" : "btn-secondary"}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Finishes */}
              <div className="form-group">
                <label className="form-label">Surface Finish</label>
                <div style={{ display: "flex", gap: "var(--space-3)" }}>
                  {selectedProduct.finish.map((f) => (
                    <button
                      key={f}
                      onClick={() => setSelectedFinish(f)}
                      className={`btn btn-sm ${selectedFinish === f ? "btn-primary" : "btn-secondary"}`}
                      style={{ textTransform: "uppercase" }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inscription text */}
              <div className="form-group">
                <label className="form-label">Headstone Engraving Text (Names, Dates, Epitaph)</label>
                <textarea
                  className="form-textarea"
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="e.g. In Loving Memory of Our Mother... Beloved Wife, Sister, and Guide..."
                />
              </div>

              {/* AI Epitaph Generator Helper */}
              <div
                style={{
                  backgroundColor: "var(--color-ivory)",
                  padding: "var(--space-4)",
                  borderRadius: "var(--radius-md)",
                  borderLeft: "4px solid var(--color-gold)",
                }}
              >
                <h4 style={{ fontSize: "var(--text-sm)", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2.5">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                  Need Suggestion? AI Wording Helper
                </h4>
                <div style={{ display: "flex", gap: "var(--space-2)", margin: "var(--space-3) 0" }}>
                  <select
                    className="form-select"
                    style={{ minWidth: "120px" }}
                    value={deceasedRelation}
                    onChange={(e) => setDeceasedRelation(e.target.value)}
                  >
                    <option value="father">For Father</option>
                    <option value="mother">For Mother</option>
                    <option value="spouse">For Spouse</option>
                    <option value="child">For Child</option>
                  </select>
                  <button onClick={generateSuggestions} className="btn btn-secondary btn-sm">
                    Generate
                  </button>
                </div>

                {aiSuggestions.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", fontSize: "var(--text-xs)" }}>
                    {aiSuggestions.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => setEngravingText((prev) => (prev ? prev + "\n" + s : s))}
                        style={{
                          textAlign: "left",
                          padding: "var(--space-2)",
                          backgroundColor: "var(--color-white)",
                          border: "1px dashed var(--color-sand)",
                          borderRadius: "var(--radius-sm)",
                          cursor: "pointer",
                        }}
                      >
                        {s} (Click to insert)
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--space-4)" }}>
                <button onClick={() => setStep(1)} className="btn btn-secondary">
                  Back
                </button>
                <button onClick={() => setStep(3)} className="btn btn-primary">
                  Continue to Accessories
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: OPTIONS & ACCESSORIES */}
          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <div>
                <h2 style={{ fontSize: "var(--text-xl)", fontWeight: "bold" }}>Optional Memorial Accessories & Foundations</h2>
                <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                  Complement the monument setup with foundation bases, picture engravings, and matching stone elements.
                </p>
              </div>

              {/* 5. FOUNDATIONS */}
              <div style={{ padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", border: "1px solid var(--color-sand)" }}>
                <h3 style={{ fontSize: "var(--text-md)", fontWeight: "600", marginBottom: "var(--space-3)", color: "var(--color-obsidian)" }}>
                  5. Foundations Selection
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-3)" }}>
                  {foundationOptions.map((f) => {
                    const isSelected = selectedFoundation === f.id;
                    return (
                      <label
                        key={f.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "var(--space-3)",
                          padding: "var(--space-3) var(--space-4)",
                          border: isSelected ? "2px solid var(--color-gold)" : "1px solid var(--color-sand)",
                          borderRadius: "var(--radius-md)",
                          cursor: "pointer",
                          backgroundColor: isSelected ? "var(--color-gold-pale)" : "transparent",
                          transition: "all 150ms ease",
                        }}
                      >
                        <input
                          type="radio"
                          name="foundation"
                          checked={isSelected}
                          onChange={() => setSelectedFoundation(isSelected ? "" : f.id)}
                          style={{ accentColor: "var(--color-gold)", width: "18px", height: "18px" }}
                        />
                        <div>
                          <div style={{ fontSize: "var(--text-sm)", fontWeight: "600" }}>{f.name}</div>
                          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-gold-dark)", fontWeight: "bold" }}>
                            +R{f.price.toLocaleString()}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 6. PICTURE ENGRAVING */}
              <div style={{ padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", border: "1px solid var(--color-sand)" }}>
                <h3 style={{ fontSize: "var(--text-md)", fontWeight: "600", marginBottom: "var(--space-3)", color: "var(--color-obsidian)" }}>
                  6. Picture Engraving Options
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-3)" }}>
                  {pictureEngravingOptions.map((e) => {
                    const isSelected = selectedPictureEngraving === e.id;
                    return (
                      <label
                        key={e.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "var(--space-3)",
                          padding: "var(--space-3) var(--space-4)",
                          border: isSelected ? "2px solid var(--color-gold)" : "1px solid var(--color-sand)",
                          borderRadius: "var(--radius-md)",
                          cursor: "pointer",
                          backgroundColor: isSelected ? "var(--color-gold-pale)" : "transparent",
                          transition: "all 150ms ease",
                        }}
                      >
                        <input
                          type="radio"
                          name="pictureEngraving"
                          checked={isSelected}
                          onChange={() => setSelectedPictureEngraving(isSelected ? "" : e.id)}
                          style={{ accentColor: "var(--color-gold)", width: "18px", height: "18px" }}
                        />
                        <div>
                          <div style={{ fontSize: "var(--text-sm)", fontWeight: "600" }}>{e.name}</div>
                          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-gold-dark)", fontWeight: "bold" }}>
                            +R{e.price.toLocaleString()}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 7. FULL BODY OPTION */}
              <div style={{ padding: "var(--space-4)", backgroundColor: "var(--color-white)", borderRadius: "var(--radius-md)", border: "1px solid var(--color-sand)" }}>
                <h3 style={{ fontSize: "var(--text-md)", fontWeight: "600", marginBottom: "var(--space-3)", color: "var(--color-obsidian)" }}>
                  7. Full Body Options
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-3)" }}>
                  {fullBodyOptions.map((b) => {
                    const isSelected = selectedFullBody === b.id;
                    return (
                      <label
                        key={b.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "var(--space-3)",
                          padding: "var(--space-3) var(--space-4)",
                          border: isSelected ? "2px solid var(--color-gold)" : "1px solid var(--color-sand)",
                          borderRadius: "var(--radius-md)",
                          cursor: "pointer",
                          backgroundColor: isSelected ? "var(--color-gold-pale)" : "transparent",
                          transition: "all 150ms ease",
                        }}
                      >
                        <input
                          type="radio"
                          name="fullBody"
                          checked={isSelected}
                          onChange={() => setSelectedFullBody(isSelected ? "" : b.id)}
                          style={{ accentColor: "var(--color-gold)", width: "18px", height: "18px" }}
                        />
                        <div>
                          <div style={{ fontSize: "var(--text-sm)", fontWeight: "600" }}>{b.name}</div>
                          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-gold-dark)", fontWeight: "bold" }}>
                            +R{b.price.toLocaleString()}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 8. VASES & STATUES NOTICE */}
              <div
                style={{
                  padding: "var(--space-4)",
                  backgroundColor: "rgba(244, 160, 26, 0.08)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-gold)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-3)",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-dark)" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--color-obsidian)" }}>
                  <strong>8. Vases & Statues:</strong> Pricing depends on custom size and design requirements. Specify your preferences in the notes section below for a custom sizing quote.
                </div>
              </div>

              {/* ACCESSORIES CHECKBOX LIST */}
              <div>
                <h3 style={{ fontSize: "var(--text-md)", fontWeight: "600", marginBottom: "var(--space-3)", color: "var(--color-obsidian)" }}>
                  Additional Accessories
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                  {availableAccessories.map((acc) => {
                    const isChecked = selectedAccessories.includes(acc.id);
                    return (
                      <label
                        key={acc.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "var(--space-4)",
                          padding: "var(--space-4)",
                          border: "1px solid var(--color-sand)",
                          borderRadius: "var(--radius-md)",
                          cursor: "pointer",
                          backgroundColor: isChecked ? "var(--color-gold-pale)" : "var(--color-white)",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleAccessoryToggle(acc.id)}
                          style={{ width: "20px", height: "20px", accentColor: "var(--color-gold)" }}
                        />
                        <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)" }}>{acc.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="installation-province">Target Cemetery Province</label>
                <select
                  className="form-select"
                  id="installation-province"
                  value={installationProvince}
                  onChange={(e) => setInstallationProvince(e.target.value)}
                >
                  <option value="Gauteng">Gauteng</option>
                  <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                  <option value="Limpopo">Limpopo</option>
                  <option value="Mpumalanga">Mpumalanga</option>
                  <option value="North West">North West</option>
                  <option value="Free State">Free State</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cemetery-name">Cemetery Name & Area / Town</label>
                <input
                  type="text"
                  className="form-input"
                  id="cemetery-name"
                  placeholder="e.g. Westpark Cemetery, Johannesburg"
                  value={cemeteryLocation}
                  onChange={(e) => setCemeteryLocation(e.target.value)}
                  required
                />
              </div>

              {/* Actions */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--space-4)" }}>
                <button onClick={() => setStep(2)} className="btn btn-secondary">
                  Back
                </button>
                <button onClick={() => setStep(4)} className="btn btn-primary">
                  Continue to Contact
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CONTACT INFO */}
          {step === 4 && (
            <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <div>
                <h2 style={{ fontSize: "var(--text-xl)", fontWeight: "bold" }}>Contact Information</h2>
                <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                  Provide contact details to receive your formal PDF invoice quote.
                </p>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cust-name">Your Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  id="cust-name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                  placeholder="e.g. Sipho Nkosi"
                />
              </div>

              <div className="grid-2" style={{ gap: "var(--space-4)" }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="cust-phone">WhatsApp/Phone Number</label>
                  <input
                    type="tel"
                    className="form-input"
                    id="cust-phone"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    required
                    placeholder="e.g. 082 123 4567"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="cust-email">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    id="cust-email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    required
                    placeholder="e.g. sipho@example.co.za"
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                <input
                  type="checkbox"
                  id="cust-whatsapp"
                  checked={contactWhatsApp}
                  onChange={(e) => setContactWhatsApp(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "var(--color-gold)" }}
                />
                <label htmlFor="cust-whatsapp" style={{ fontSize: "var(--text-sm)" }}>
                  I prefer to receive notifications and design drafts on WhatsApp.
                </label>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="unveiling-date">Expected Unveiling Ceremony Date</label>
                <input
                  type="date"
                  className="form-input"
                  id="unveiling-date"
                  value={expectedUnveilingDate}
                  onChange={(e) => setExpectedUnveilingDate(e.target.value)}
                  required
                />
                <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-1)" }}>
                  If you have an unveiling date planned, this helps us prioritize construction and installation to meet your deadline.
                </span>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="notes">Additional Family Requirements or Notes</label>
                <textarea
                  className="form-textarea"
                  id="notes"
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Any layout preferences, special religious carvings, etc."
                />
              </div>

              {submitError && (
                <div style={{ color: "var(--color-error)", fontSize: "var(--text-sm)", padding: "var(--space-3)", backgroundColor: "#FFF5F5", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-error-light)" }}>
                  {submitError}
                </div>
              )}

              {/* Actions */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--space-4)" }}>
                <button type="button" onClick={() => setStep(3)} className="btn btn-secondary">
                  Back
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting Request..." : "Submit Booking & Installation Request"}
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: CONFIRMATION SUCCESS */}
          {step === 5 && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-6)", padding: "var(--space-6) 0", textAlign: "center" }}>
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
                }}
              >
                <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>

              <div>
                <h2 style={{ fontSize: "var(--text-2xl)", fontWeight: "bold" }}>Installation Booking Received</h2>
                <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)", maxWidth: "500px" }}>
                  Thank you for your booking, our team will contact you within 24 hours to finalize your installation and payment.
                </p>
              </div>

              {/* Details Summary Card */}
              <div
                style={{
                  backgroundColor: "var(--color-white)",
                  padding: "var(--space-6)",
                  borderRadius: "var(--radius-lg)",
                  width: "100%",
                  maxWidth: "500px",
                  textAlign: "left",
                  fontSize: "var(--text-sm)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-2)",
                  boxShadow: "var(--shadow-sm)"
                }}
              >
                <div><strong>Booking Ref:</strong> {generatedQuoteRef || "LE2-Pending"}</div>
                <div><strong>Base Monument:</strong> {selectedProduct?.name} ({selectedProduct?.code})</div>
                <div><strong>Stone Spec:</strong> {selectedColour} ({selectedFinish} finish)</div>
                <div><strong>Target Cemetery:</strong> {cemeteryLocation} ({installationProvince})</div>
                <div style={{ borderTop: "1px solid var(--color-sand)", marginTop: "var(--space-2)", paddingTop: "var(--space-2)" }}>
                  <strong>Indicative Total:</strong> <strong style={{ color: "var(--color-gold)", fontSize: "var(--text-md)" }}><span className="currency-symbol">R</span> {totalPrice.toLocaleString("en-ZA")}</strong>
                </div>
              </div>

              <div style={{ display: "flex", gap: "var(--space-4)" }}>
                <Link href="/home" className="btn btn-secondary">
                  Back to Home
                </Link>
                <Link href="/portal/dashboard" className="btn btn-primary">
                  Track in Customer Portal
                </Link>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default function QuoteBuilder() {
  return (
    <Suspense fallback={<div>Loading Quote Builder...</div>}>
      <QuoteBuilderContent />
    </Suspense>
  );
}
