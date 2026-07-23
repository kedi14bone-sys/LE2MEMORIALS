"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { products, Product } from "@/data/products";

export default function CataloguePage() {
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRange, setSelectedRange] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedStyle, setSelectedStyle] = useState<string>("all");
  const [selectedColour, setSelectedColour] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<string>("popular");

  // Comparison State
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Favourites/Wishlist State (localStorage key or local memory)
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Unique filter values derived from data
  const shapes = useMemo(() => Array.from(new Set(products.map((p) => p.shape))), []);
  const colours = useMemo(() => Array.from(new Set(products.flatMap((p) => p.graniteColours))), []);
  const styles = useMemo(() => Array.from(new Set(products.flatMap((p) => p.style))), []);
  const types = useMemo(() => Array.from(new Set(products.flatMap((p) => p.type))), []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search filter
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Range filter
        const matchesRange = selectedRange === "all" || p.range === selectedRange;
        
        // Type filter
        const matchesType = selectedType === "all" || p.type.includes(selectedType as any);
        
        // Style filter
        const matchesStyle = selectedStyle === "all" || p.style.includes(selectedStyle as any);
        
        // Color filter
        const matchesColour = selectedColour === "all" || p.graniteColours.includes(selectedColour);
        
        // Price filter
        const matchesPrice = p.price <= maxPrice;

        return matchesSearch && matchesRange && matchesType && matchesStyle && matchesColour && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "code") return a.code.localeCompare(b.code);
        return 0; // Default popularity / layout order
      });
  }, [searchQuery, selectedRange, selectedType, selectedStyle, selectedColour, maxPrice, sortBy]);

  // Wishlist toggle
  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compare toggle
  const toggleCompare = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert("You can compare a maximum of 3 products.");
        return prev;
      }
      return [...prev, product];
    });
  };

  return (
    <div style={{ backgroundColor: "var(--color-ivory)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container">
        {/* Page Title Header */}
        <div style={{ marginBottom: "var(--space-8)" }}>
          <span className="text-overline">Stonemason Showroom</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)" }}>Our Monument Catalogue</h1>
          <div className="divider-gold" style={{ margin: "var(--space-2) 0" }} />
          <p style={{ color: "var(--color-stone)" }}>
            Explore our curated ranges of beautiful memorials. Filter by style, configuration, stone color, or pricing brackets.
          </p>
        </div>

        {/* Outer Grid (Sidebar + Main Catalogue Grid) */}
        <div className="catalogue-grid-wrapper" style={{ display: "grid", gap: "var(--space-8)" }}>
          
          {/* 1. FILTER SIDEBAR (Responsive) */}
          <aside
            style={{
              backgroundColor: "var(--color-white)",
              padding: "var(--space-6)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-sm)",
              height: "fit-content",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-6)",
            }}
          >
            <h3 style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-semibold)" }}>Filters</h3>

            {/* Range */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <label className="form-label">Monument Range</label>
              <select className="form-select" value={selectedRange} onChange={(e) => setSelectedRange(e.target.value)}>
                <option value="all">All Ranges</option>
                <option value="budget">Budget Range (From R6,500)</option>
                <option value="premium">Premium Range (From R19,000)</option>
              </select>
            </div>

            {/* Pricing Bracket */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <label className="form-label" style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Max Price</span>
                <span style={{ color: "var(--color-gold)", fontWeight: "bold" }}>R {maxPrice.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min="5000"
                max="100000"
                step="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ accentColor: "var(--color-gold)" }}
              />
            </div>

            {/* Monument Type */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <label className="form-label">Configuration</label>
              <select className="form-select" value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                <option value="all">All Configurations</option>
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Granite Colour */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <label className="form-label">Granite Colour</label>
              <select className="form-select" value={selectedColour} onChange={(e) => setSelectedColour(e.target.value)}>
                <option value="all">All Colours</option>
                {colours.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Style */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              <label className="form-label">Design Style</label>
              <select className="form-select" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)}>
                <option value="all">All Styles</option>
                {styles.map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedRange("all");
                setSelectedType("all");
                setSelectedStyle("all");
                setSelectedColour("all");
                setMaxPrice(100000);
              }}
              className="btn btn-secondary btn-sm"
              style={{ width: "100%" }}
            >
              Reset Filters
            </button>
          </aside>

          {/* 2. CATALOGUE MAIN AREA */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
            
            {/* Search & Sort Panel */}
            <div
              style={{
                backgroundColor: "var(--color-white)",
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <div style={{ position: "relative", minWidth: "260px", flexGrow: 1 }}>
                <input
                  type="text"
                  placeholder="Search products or codes (e.g. BM-01)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: "var(--space-8)" }}
                />
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-stone)"
                  strokeWidth="2"
                  style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                <span style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", whiteSpace: "nowrap" }}>Sort By:</span>
                <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ minWidth: "160px" }}>
                  <option value="popular">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="code">Product Code</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--color-white)",
                  padding: "var(--space-16)",
                  borderRadius: "var(--radius-lg)",
                  textAlign: "center",
                }}
              >
                <h3>No Monuments Found</h3>
                <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>
                  Try widening your filters or checking your search query spelling.
                </p>
              </div>
            ) : (
              <div className="grid-3" style={{ gap: "var(--space-6)" }}>
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlist.includes(product.id);
                  const isCompared = compareList.some((p) => p.id === product.id);

                  return (
                    <div key={product.id} className="card card-interactive" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                      <div style={{ position: "relative", height: "220px", width: "100%" }}>
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                        {/* Badges */}
                        <div style={{ position: "absolute", top: "var(--space-3)", right: "var(--space-3)" }}>
                          <span className={`badge ${product.range === "premium" ? "badge-premium" : "badge-budget"}`}>
                            {product.range === "premium" ? "Executive" : "Budget"}
                          </span>
                        </div>
                        {/* Favourites Button */}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={isWishlisted ? "Remove from favourites" : "Add to favourites"}
                          style={{
                            position: "absolute",
                            top: "var(--space-3)",
                            left: "var(--space-3)",
                            width: "36px",
                            height: "36px",
                            borderRadius: "var(--radius-full)",
                            backgroundColor: "var(--color-white)",
                            border: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            boxShadow: "var(--shadow-sm)",
                            color: isWishlisted ? "var(--color-error)" : "var(--color-stone)",
                          }}
                        >
                          <svg width="20" height="20" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                          </svg>
                        </button>
                      </div>

                      {/* Card Content */}
                      <div className="card-body" style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <span className="text-caption">{product.code}</span>
                        <h3 className="card-title" style={{ fontSize: "var(--text-lg)" }}>{product.name}</h3>
                        <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginBottom: "var(--space-4)", flexGrow: 1 }}>
                          {product.description}
                        </p>
                        
                        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", marginTop: "auto" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                            <span className="card-price-from">Price installed:</span>
                            <span className="card-price"><span className="currency-symbol">R</span> {product.price.toLocaleString("en-ZA")}</span>
                          </div>

                          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "var(--space-2)" }}>
                            <Link href={`/catalogue/${product.slug}`} className="btn btn-secondary btn-sm" style={{ width: "100%" }}>
                              View details
                            </Link>
                            <button
                              onClick={() => toggleCompare(product)}
                              title={isCompared ? "Remove from comparison" : "Add to comparison"}
                              style={{
                                width: "32px",
                                height: "32px",
                                border: "1px solid var(--color-sand)",
                                borderRadius: "var(--radius-sm)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                backgroundColor: isCompared ? "var(--color-gold-pale)" : "transparent",
                                color: isCompared ? "var(--color-gold)" : "var(--color-stone)",
                              }}
                            >
                              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M16 3h5v5M8 21H3v-5M12 12h.01M21 3 14 10M3 21l7-7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. COMPARE DRAWER */}
      {compareList.length > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "var(--color-white)",
            boxShadow: "0 -8px 24px rgba(0,0,0,0.12)",
            borderTop: "2px solid var(--color-gold)",
            zIndex: "var(--z-fixed)",
            padding: "var(--space-4) 0",
            animation: "fadeInUp var(--duration-normal) var(--ease-out) both",
          }}
        >
          <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-6)" }}>
              <div>
                <h4 style={{ fontSize: "var(--text-base)", fontWeight: "bold" }}>Compare Monuments</h4>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>
                  Comparing {compareList.length} of 3 items
                </p>
              </div>
              <div style={{ display: "flex", gap: "var(--space-3)" }}>
                {compareList.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-2)",
                      backgroundColor: "var(--color-ivory)",
                      padding: "var(--space-2) var(--space-3)",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "var(--text-xs)",
                    }}
                  >
                    <span>{p.name}</span>
                    <button
                      onClick={() => toggleCompare(p)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-stone)" }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <button
                onClick={() => setCompareList([])}
                className="btn btn-ghost btn-sm"
              >
                Clear All
              </button>
              {/* Redirecting to comparison modal or specific layout */}
              <button
                onClick={() => {
                  alert(`Comparison Details:\n\n${compareList.map(c => `[${c.code}] ${c.name} - Price: R${c.price} - Materials: ${c.material} - Warranty: ${c.warrantyYears} Years`).join("\n\n")}`);
                }}
                className="btn btn-primary btn-sm"
              >
                Compare Specs
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
