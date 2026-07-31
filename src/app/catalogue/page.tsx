"use client";

import React, { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { products, Product } from "@/data/products";

const ITEMS_PER_PAGE = 12;

// ── Category Chips Config ───────────────────────────────────────────────────
const CATEGORIES = [
  { id: "all", label: "All Monuments", icon: "◈" },
  { id: "budget", label: "Budget Range", icon: "✦" },
  { id: "premium", label: "Executive Range", icon: "★" },
  { id: "single", label: "Single Headstones", icon: "▲" },
  { id: "double", label: "Double Memorials", icon: "◆" },
  { id: "custom", label: "Custom Designs", icon: "✿" },
];

// ── Quick View Modal ─────────────────────────────────────────────────────────
function QuickViewModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const laybyMin = Math.round(product.price * 0.3);
  const laybyMonthly = Math.round((product.price * 0.7) / 6);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.72)",
        backdropFilter: "blur(6px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-4)",
        animation: "fadeIn 200ms ease both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "var(--color-white)",
          borderRadius: "var(--radius-2xl)",
          maxWidth: "900px",
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "var(--shadow-2xl)",
          animation: "scaleIn 220ms var(--ease-out) both",
          position: "relative",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "var(--space-4)",
            right: "var(--space-4)",
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(0,0,0,0.08)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            fontSize: "18px",
            color: "var(--color-obsidian)",
          }}
        >
          ✕
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }} className="qv-grid">
          {/* Gallery */}
          <div style={{ padding: "var(--space-6)", backgroundColor: "var(--color-ivory)" }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "4/3",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                marginBottom: "var(--space-3)",
              }}
            >
              <Image
                src={product.images[activeImg]}
                alt={product.name}
                fill
                style={{ objectFit: "cover", transition: "opacity 300ms ease" }}
              />
            </div>
            {product.images.length > 1 && (
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                {product.images.slice(0, 6).map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "var(--radius-sm)",
                      overflow: "hidden",
                      border: i === activeImg ? "2px solid var(--color-gold)" : "2px solid transparent",
                      cursor: "pointer",
                      padding: 0,
                      position: "relative",
                    }}
                  >
                    <Image src={img} alt="" fill style={{ objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div style={{ padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div>
              <div style={{ display: "flex", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                <span className={`badge ${product.range === "premium" ? "badge-premium" : "badge-budget"}`}>
                  {product.range === "premium" ? "Executive" : "Budget"} Range
                </span>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", alignSelf: "center" }}>
                  {product.code}
                </span>
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", lineHeight: 1.2, color: "var(--color-obsidian)" }}>
                {product.name}
              </h2>
              <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-2)", lineHeight: 1.7 }}>
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div style={{ padding: "var(--space-4)", backgroundColor: "var(--color-gold-pale)", borderRadius: "var(--radius-md)", border: "1px solid rgba(244,160,26,0.25)" }}>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-1)" }}>
                Price Installed
              </div>
              <div style={{ fontSize: "var(--text-3xl)", fontWeight: 700, color: "var(--color-gold-dark)" }}>
                R {product.price.toLocaleString("en-ZA")}
              </div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "var(--space-2)" }}>
                Lay-by from <strong>R {laybyMin.toLocaleString()}</strong> deposit · then ~R {laybyMonthly.toLocaleString()}/month for 6 months
              </div>
            </div>

            {/* Specs */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
              {[
                { label: "Material", value: product.material },
                { label: "Warranty", value: `${product.warrantyYears} Years` },
                { label: "Shape", value: product.shape },
                { label: "Colours", value: product.graniteColours.slice(0, 2).join(", ") + (product.graniteColours.length > 2 ? "…" : "") },
              ].map(({ label, value }) => (
                <div key={label} style={{ padding: "var(--space-2) var(--space-3)", backgroundColor: "var(--color-ivory)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                  <div style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--color-obsidian)", marginTop: "2px" }}>{value}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", gap: "var(--space-3)", flexDirection: "column", marginTop: "auto" }}>
              <Link
                href={`/quote?product=${product.code}`}
                className="btn btn-primary"
                style={{ justifyContent: "center", borderRadius: "var(--radius-full)" }}
              >
                Request a Quote
              </Link>
              <Link
                href={`/catalogue/${product.slug}`}
                className="btn btn-secondary"
                style={{ justifyContent: "center" }}
              >
                View Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({
  product,
  onQuickView,
  isWishlisted,
  onWishlist,
}: {
  product: Product;
  onQuickView: (p: Product) => void;
  isWishlisted: boolean;
  onWishlist: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "var(--color-white)",
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        border: "1px solid rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "box-shadow 280ms var(--ease-out), transform 280ms var(--ease-out)",
        boxShadow: hovered ? "var(--shadow-xl)" : "var(--shadow-sm)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: "210px", overflow: "hidden", backgroundColor: "var(--color-ivory)" }}>
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          loading="lazy"
          sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
            transition: "transform 500ms var(--ease-out)",
            transform: hovered ? "scale(1.07)" : "scale(1)",
          }}
        />
        {/* Range badge */}
        <div style={{ position: "absolute", top: "var(--space-3)", right: "var(--space-3)" }}>
          <span className={`badge ${product.range === "premium" ? "badge-premium" : "badge-budget"}`}>
            {product.range === "premium" ? "Executive" : "Budget"}
          </span>
        </div>
        {/* Wishlist */}
        <button
          onClick={() => onWishlist(product.id)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          style={{
            position: "absolute",
            top: "var(--space-3)",
            left: "var(--space-3)",
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.92)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--shadow-sm)",
            color: isWishlisted ? "#e53e3e" : "var(--color-stone)",
            transition: "transform 200ms ease",
          }}
        >
          <svg width="17" height="17" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>

        {/* Quick View hover overlay */}
        <div
          onClick={() => onQuickView(product)}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(26,26,26,0.42)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 250ms ease",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              backgroundColor: "var(--color-white)",
              color: "var(--color-obsidian)",
              padding: "var(--space-2) var(--space-5)",
              borderRadius: "var(--radius-full)",
              fontSize: "var(--text-xs)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              boxShadow: "var(--shadow-md)",
              transform: hovered ? "translateY(0)" : "translateY(8px)",
              transition: "transform 250ms var(--ease-out)",
            }}
          >
            Quick View
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: "var(--space-4) var(--space-5)", display: "flex", flexDirection: "column", flexGrow: 1, gap: "var(--space-2)" }}>
        <div>
          <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {product.code}
          </span>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 600, color: "var(--color-obsidian)", lineHeight: 1.25, marginTop: "2px" }}>
            {product.name}
          </h3>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", lineHeight: 1.6, marginTop: "var(--space-1)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {product.description}
          </p>
        </div>

        {/* Colour chips */}
        <div style={{ display: "flex", gap: "var(--space-1)", flexWrap: "wrap", marginTop: "var(--space-1)" }}>
          {product.graniteColours.slice(0, 4).map((c) => (
            <span
              key={c}
              title={c}
              style={{
                fontSize: "var(--text-xs)",
                color: "var(--color-stone)",
                backgroundColor: "var(--color-ivory)",
                padding: "2px 8px",
                borderRadius: "var(--radius-full)",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              {c}
            </span>
          ))}
        </div>

        <div style={{ marginTop: "auto", paddingTop: "var(--space-3)", borderTop: "1px solid var(--color-ivory)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "var(--space-3)" }}>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Installed Price
            </span>
            <span style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-gold)" }}>
              <span style={{ fontSize: "0.7em", verticalAlign: "super" }}>R</span>
              {product.price.toLocaleString("en-ZA")}
            </span>
          </div>
          <div className="product-card-btn-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
            <Link
              href={`/catalogue/${product.slug}`}
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: "center", fontSize: "11px", letterSpacing: "0.08em", minHeight: "40px", alignItems: "center" }}
            >
              View Details
            </Link>
            <Link
              href={`/quote?product=${product.code}`}
              className="btn btn-primary btn-sm"
              style={{ justifyContent: "center", fontSize: "11px", letterSpacing: "0.08em", minHeight: "40px", alignItems: "center" }}
            >
              Quote
            </Link>
          </div>

        </div>
      </div>
    </article>
  );
}

// ── Main Catalogue Page ──────────────────────────────────────────────────────
function CatalogueContent() {
  const searchParams = useSearchParams();

  // ─ State ──────────────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(searchParams?.get("range") || "all");
  const [selectedColour, setSelectedColour] = useState("all");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceLabel, setPriceLabel] = useState(100000);

  const colours = useMemo(() => Array.from(new Set(products.flatMap((p) => p.graniteColours))), []);

  // ─ Filtering ──────────────────────────────────────────────────────────────
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);

      let matchesCategory = true;
      if (activeCategory === "budget") matchesCategory = p.range === "budget";
      else if (activeCategory === "premium") matchesCategory = p.range === "premium";
      else if (activeCategory === "single") matchesCategory = (p.type as string[]).includes("single");
      else if (activeCategory === "double") matchesCategory = (p.type as string[]).includes("double") || p.name.toLowerCase().includes("double");
      else if (activeCategory === "custom") matchesCategory = (p.style as string[]).includes("custom") || p.name.toLowerCase().includes("custom");

      const matchesColour = selectedColour === "all" || p.graniteColours.includes(selectedColour);
      const matchesPrice = p.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesColour && matchesPrice;
    });

    if (sortBy === "price-asc") list = list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list = list.sort((a, b) => b.price - a.price);
    else if (sortBy === "name") list = list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [searchQuery, activeCategory, selectedColour, maxPrice, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 whenever filters change
  useEffect(() => { setCurrentPage(1); }, [searchQuery, activeCategory, selectedColour, maxPrice, sortBy]);

  const handleCategoryChange = useCallback((cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  }, []);

  const toggleWishlist = (id: string) =>
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setSelectedColour("all");
    setMaxPrice(100000);
    setPriceLabel(100000);
    setSortBy("popular");
    setCurrentPage(1);
  };

  const activeFilterCount = [
    activeCategory !== "all" ? 1 : 0,
    selectedColour !== "all" ? 1 : 0,
    maxPrice < 100000 ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  // ─ Filter sidebar / drawer content ────────────────────────────────────────
  const FilterContent = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--color-obsidian)" }}>Filters</h3>
        {activeFilterCount > 0 && (
          <button onClick={resetFilters} style={{ background: "none", border: "none", fontSize: "var(--text-xs)", color: "var(--color-gold)", cursor: "pointer", fontWeight: 600 }}>
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Price slider */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-2)" }}>
          <label style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-obsidian)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Max Price</label>
          <span style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-gold)" }}>R {priceLabel.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="5000"
          max="100000"
          step="1000"
          value={priceLabel}
          onChange={(e) => setPriceLabel(Number(e.target.value))}
          onMouseUp={(e) => setMaxPrice(Number((e.target as HTMLInputElement).value))}
          onTouchEnd={(e) => setMaxPrice(Number((e.target as HTMLInputElement).value))}
          style={{ width: "100%", accentColor: "var(--color-gold)" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--color-stone)", marginTop: "4px" }}>
          <span>R 5,000</span>
          <span>R 100,000</span>
        </div>
      </div>

      {/* Granite Colour */}
      <div>
        <label style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-obsidian)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "var(--space-2)" }}>
          Granite Colour
        </label>
        <select
          className="form-select"
          value={selectedColour}
          onChange={(e) => setSelectedColour(e.target.value)}
          style={{ fontSize: "var(--text-sm)" }}
        >
          <option value="all">All Colours</option>
          {colours.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div>
        <label style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-obsidian)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "var(--space-2)" }}>
          Sort By
        </label>
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ fontSize: "var(--text-sm)" }}
        >
          <option value="popular">Popularity</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
    </div>
  );

  // ─ Pagination ─────────────────────────────────────────────────────────────
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const goToPage = (page: number) => { setCurrentPage(page); scrollToTop(); };

  return (
    <>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        
        .cat-products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-5);
        }
        @media (max-width: 639px) {
          .cat-layout { grid-template-columns: 1fr !important; }
          .cat-sidebar { display: none !important; }
          .qv-grid { grid-template-columns: 1fr !important; }
          .cat-products-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          .product-card-btn-row { grid-template-columns: 1fr 1fr !important; }
        }
        @media (min-width: 640px) and (max-width: 767px) {
          .cat-layout { grid-template-columns: 1fr !important; }
          .cat-sidebar { display: none !important; }
          .cat-products-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 16px !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .cat-layout { grid-template-columns: 1fr !important; }
          .cat-sidebar { display: none !important; }
          .cat-products-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 20px !important; }
        }
        @media (min-width: 1024px) and (max-width: 1399px) {
          .cat-products-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 24px !important; }
        }
        @media (min-width: 1400px) {
          .cat-products-grid { grid-template-columns: repeat(4, 1fr) !important; gap: 24px !important; }
        }

        .chip-scroll { scrollbar-width: none; }
        .chip-scroll::-webkit-scrollbar { display: none; }
        .cat-filter-drawer {
          position: fixed; inset: 0; z-index: 500;
          pointer-events: none; visibility: hidden; transition: visibility 300ms;
        }
        .cat-filter-drawer.open {
          pointer-events: auto; visibility: visible;
        }
        .cat-filter-drawer .backdrop {
          position: absolute; inset: 0; background: rgba(0,0,0,0.5);
          opacity: 0; transition: opacity 300ms ease;
        }
        .cat-filter-drawer.open .backdrop { opacity: 1; }
        .cat-filter-drawer .panel {
          position: absolute; left: 0; top: 0; bottom: 0; width: 300px;
          background: white; overflow-y: auto; padding: 24px;
          transform: translateX(-100%); transition: transform 320ms cubic-bezier(0.16,1,0.3,1);
          box-shadow: 8px 0 32px rgba(0,0,0,0.15);
        }
        .cat-filter-drawer.open .panel { transform: translateX(0); }
        .pagination-btn {
          width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--color-sand);
          background: white; cursor: pointer; font-size: 14px; font-weight: 600;
          display: flex; align-items: center; justify-content: center;
          transition: all 150ms ease; color: var(--color-obsidian);
        }
        .pagination-btn:hover { border-color: var(--color-gold); color: var(--color-gold); }
        .pagination-btn.active {
          background: var(--color-gold); border-color: var(--color-gold);
          color: white; box-shadow: var(--shadow-gold);
        }
        .category-chip {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 8px 16px; border-radius: 999px; border: 1.5px solid transparent;
          font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap;
          transition: all 180ms ease; background: white; color: var(--color-obsidian);
          border-color: rgba(0,0,0,0.1); box-shadow: var(--shadow-xs);
        }
        .category-chip:hover { border-color: var(--color-gold); color: var(--color-gold); }
        .category-chip.active {
          background: var(--color-gold); border-color: var(--color-gold);
          color: white; box-shadow: var(--shadow-gold);
        }
        /* ── Category chip bar: mobile responsive ───────────────────────── */
        .chip-bar-inner {
          display: flex;
          gap: 8px;
          padding: 12px 0;
          overflow-x: auto;
          align-items: center;
          flex-wrap: nowrap;
        }
        @media (max-width: 639px) {
          .chip-bar-inner {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            overflow-x: visible;
            gap: 8px;
            padding: 10px 0;
          }
          .category-chip {
            padding: 7px 8px;
            font-size: 11px;
            gap: 4px;
            justify-content: center;
            white-space: normal;
            text-align: center;
            line-height: 1.2;
          }
          .category-chip .chip-count { display: none; }
        }
        @media (min-width: 640px) and (max-width: 900px) {
          .chip-bar-inner {
            flex-wrap: wrap;
            overflow-x: visible;
          }
          .category-chip {
            padding: 7px 12px;
            font-size: 12px;
          }
        }
      `}</style>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}

      {/* Mobile Filter Drawer */}
      <div className={`cat-filter-drawer ${isFilterOpen ? "open" : ""}`}>
        <div className="backdrop" onClick={() => setIsFilterOpen(false)} />
        <div className="panel">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-6)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)" }}>Filters</h3>
            <button onClick={() => setIsFilterOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px" }}>✕</button>
          </div>
          <FilterContent />
          <button
            onClick={() => setIsFilterOpen(false)}
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "var(--space-6)", justifyContent: "center" }}
          >
            Show {filteredProducts.length} Results
          </button>
        </div>
      </div>

      {/* ── Page ──────────────────────────────────────────────────────── */}
      <div style={{ backgroundColor: "#F7F6F3", minHeight: "100vh" }}>
        {/* Page Header */}
        <div style={{ backgroundColor: "var(--color-obsidian)", paddingTop: "var(--space-16)", paddingBottom: "var(--space-10)" }}>
          <div className="container" style={{ maxWidth: "1280px" }}>
            <span className="text-overline" style={{ color: "var(--color-gold)" }}>Stonemason Showroom</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3.5rem)", color: "var(--color-white)", marginTop: "var(--space-2)", marginBottom: "var(--space-3)" }}>
              Our Monument Catalogue
            </h1>
            <p style={{ color: "var(--color-sand)", fontSize: "var(--text-lg)", maxWidth: "600px" }}>
              Browse {products.length}+ handcrafted granite memorials. Filter by range, colour, or price — and request an instant quote.
            </p>

            {/* Search bar in header */}
            <div style={{ marginTop: "var(--space-6)", position: "relative", maxWidth: "480px" }}>
              <input
                type="search"
                placeholder="Search by name or code (e.g. BM-01)…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 48px 14px 48px",
                  borderRadius: "999px",
                  border: "none",
                  fontSize: "var(--text-sm)",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  color: "var(--color-white)",
                  outline: "none",
                  transition: "background 200ms",
                }}
                onFocus={(e) => { e.target.style.backgroundColor = "rgba(255,255,255,0.18)"; }}
                onBlur={(e) => { e.target.style.backgroundColor = "rgba(255,255,255,0.1)"; }}
              />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)" }}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: "18px" }}>
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Chips Bar */}
        <div style={{ backgroundColor: "var(--color-white)", borderBottom: "1px solid rgba(0,0,0,0.07)", position: "sticky", top: "var(--header-height)", zIndex: 100, boxShadow: "var(--shadow-xs)" }}>
          <div className="container" style={{ maxWidth: "1280px" }}>
            <div className="chip-bar-inner chip-scroll">
              {CATEGORIES.map((cat) => {
                const count = cat.id === "all"
                  ? products.length
                  : products.filter((p) => {
                      if (cat.id === "budget") return p.range === "budget";
                      if (cat.id === "premium") return p.range === "premium";
                      if (cat.id === "single") return (p.type as string[]).includes("single");
                      if (cat.id === "double") return (p.type as string[]).includes("double") || p.name.toLowerCase().includes("double");
                      if (cat.id === "custom") return (p.style as string[]).includes("custom") || p.name.toLowerCase().includes("custom");
                      return false;
                    }).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`category-chip ${activeCategory === cat.id ? "active" : ""}`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span className="chip-count" style={{ fontSize: "11px", opacity: 0.7, fontWeight: 400 }}>({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container" style={{ maxWidth: "1280px", padding: "var(--space-8) var(--container-padding)" }}>
          <div className="cat-layout" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "var(--space-8)", alignItems: "start" }}>

            {/* ── Desktop Sidebar ── */}
            <aside className="cat-sidebar" style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-sm)", position: "sticky", top: "calc(var(--header-height) + 64px)" }}>
              <FilterContent />
            </aside>

            {/* ── Products Area ── */}
            <div>
              {/* Toolbar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-5)", flexWrap: "wrap", gap: "var(--space-3)" }}>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>
                  Showing <strong style={{ color: "var(--color-obsidian)" }}>{filteredProducts.length}</strong> monuments
                  {currentPage > 1 && <span> · Page {currentPage} of {totalPages}</span>}
                </div>
                <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
                  {/* Mobile filter button */}
                  <button
                    onClick={() => setIsFilterOpen(true)}
                    className="show-mobile"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "8px 14px",
                      borderRadius: "var(--radius-full)",
                      border: "1.5px solid var(--color-sand)",
                      background: "var(--color-white)",
                      fontSize: "var(--text-xs)",
                      fontWeight: 600,
                      cursor: "pointer",
                      color: "var(--color-obsidian)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" /></svg>
                    Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              {paginatedProducts.length === 0 ? (
                <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", padding: "var(--space-16)", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
                  <div style={{ fontSize: "48px", marginBottom: "var(--space-4)" }}>🔍</div>
                  <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "var(--space-2)" }}>No Monuments Found</h3>
                  <p style={{ color: "var(--color-stone)", marginBottom: "var(--space-6)" }}>Try adjusting your search or widening your filters.</p>
                  <button onClick={resetFilters} className="btn btn-primary">Clear All Filters</button>
                </div>
              ) : (
                <div
                  className="cat-products-grid"
                  style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-5)" }}
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={setQuickViewProduct}
                      isWishlisted={wishlist.includes(product.id)}
                      onWishlist={toggleWishlist}
                    />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "var(--space-2)", marginTop: "var(--space-10)", flexWrap: "wrap" }}>
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                    style={{ opacity: currentPage === 1 ? 0.4 : 1 }}
                    aria-label="Previous page"
                  >
                    ‹
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                    .reduce<(number | "…")[]>((acc, p, i, arr) => {
                      if (i > 0 && (arr[i - 1] as number) < p - 1) acc.push("…");
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((item, i) =>
                      item === "…" ? (
                        <span key={`dots-${i}`} style={{ color: "var(--color-stone)", fontSize: "14px" }}>…</span>
                      ) : (
                        <button
                          key={item}
                          onClick={() => goToPage(item as number)}
                          className={`pagination-btn ${currentPage === item ? "active" : ""}`}
                        >
                          {item}
                        </button>
                      )
                    )}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="pagination-btn"
                    style={{ opacity: currentPage === totalPages ? 0.4 : 1 }}
                    aria-label="Next page"
                  >
                    ›
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--color-ivory)" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: "40px", height: "40px", border: "3px solid var(--color-gold)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} />
          <p style={{ color: "var(--color-stone)", marginTop: "var(--space-4)", fontSize: "var(--text-sm)" }}>Loading catalogue…</p>
        </div>
      </div>
    }>
      <CatalogueContent />
    </Suspense>
  );
}
