"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | "install" | "craft" | "before-after">("all");

  const galleryItems = [
    {
      id: 1,
      title: "Zimbabwe Black Executive Installation",
      category: "install",
      image: "/images/premium_monument.png",
      description: "A polished Zimbabwean Black double monument with gold-leaf inscriptions in Westpark Cemetery.",
    },
    {
      id: 2,
      title: "Rustenburg Grey Single Setting",
      category: "install",
      image: "/images/budget_monument.png",
      description: "A classic single headstone installation with standard flower vase attachment.",
    },
    {
      id: 3,
      title: "Raw Granite Block Slicing",
      category: "craft",
      image: "/images/hero_monument.png",
      description: "Computerized wire slicing of raw stone blocks at our local manufacturing plant.",
    },
    {
      id: 4,
      title: "Double Interlocking Heart Carving",
      category: "craft",
      image: "/images/premium_monument.png",
      description: "Meticulous hand carving of interlocking premium hearts before polishing.",
    },
    {
      id: 5,
      title: "Cemetery Foundation Concrete Anchoring",
      category: "install",
      image: "/images/budget_monument.png",
      description: "Our installers executing foundation leveling to prevent soil shifting.",
    },
  ];

  const filteredItems = galleryItems.filter((item) => filter === "all" || item.category === filter);

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh", padding: "var(--space-12) 0" }}>
      <div className="container">
        
        {/* Title */}
        <div style={{ marginBottom: "var(--space-8)" }}>
          <span className="text-overline">Stonemason Portfolio</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-4xl)" }}>Craftsmanship & Installation Gallery</h1>
          <div className="divider-gold" style={{ margin: "var(--space-2) 0" }} />
          <p style={{ color: "var(--color-stone)" }}>
            Explore real photographs of our completed monument works, manufacturing workshops, and on-site graveyard settings.
          </p>
        </div>

        {/* Categories Tabs */}
        <div
          style={{
            display: "flex",
            gap: "var(--space-4)",
            marginBottom: "var(--space-8)",
            borderBottom: "1px solid var(--color-ivory)",
            paddingBottom: "var(--space-4)",
            flexWrap: "wrap",
          }}
        >
          {[
            { id: "all", label: "Show All Portfolio" },
            { id: "install", label: "Completed Installations" },
            { id: "craft", label: "Craftsmanship & Workshop" },
            { id: "before-after", label: "Before & After Settings" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`btn btn-sm ${filter === cat.id ? "btn-primary" : "btn-secondary"}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Items Grid */}
        {filteredItems.length === 0 ? (
          <div style={{ padding: "var(--space-12)", textAlign: "center", color: "var(--color-stone)" }}>
            No gallery items match the selected category.
          </div>
        ) : (
          <div className="grid-3" style={{ gap: "var(--space-6)" }}>
            {filteredItems.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid var(--color-ivory)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div style={{ position: "relative", height: "240px", width: "100%" }}>
                  <Image src={item.image} alt={item.title} fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: "var(--space-4)" }}>
                  <span
                    className="text-caption"
                    style={{ textTransform: "uppercase", fontSize: "10px", fontWeight: "bold", color: "var(--color-gold)" }}
                  >
                    {item.category === "install" ? "On-Site Installation" : "Workshop Craft"}
                  </span>
                  <h3 style={{ fontSize: "var(--text-md)", fontWeight: "bold", margin: "var(--space-1) 0" }}>{item.title}</h3>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
