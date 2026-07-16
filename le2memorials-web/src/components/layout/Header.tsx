"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    { name: "Catalogue", path: "/catalogue" },
    { name: "Gallery", path: "/gallery" },
    { name: "FAQ", path: "/faq" },
    { name: "Portal", path: "/portal/dashboard" },
    { name: "Contact", path: "/contact" },
  ];

  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header
        className={`site-header ${isScrolled ? "header-scrolled" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "var(--header-height)",
          backgroundColor: isScrolled || isMobileMenuOpen ? "var(--color-white)" : "transparent",
          boxShadow: isScrolled ? "var(--shadow-md)" : "none",
          borderBottom: isScrolled ? "1px solid rgba(0,0,0,0.05)" : "1px solid rgba(255,255,255,0.1)",
          transition: "all var(--duration-normal) var(--ease-out)",
          zIndex: "var(--z-sticky)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/home" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/Logo/Le2 Logo.png"
              alt="LE2 Memorials Logo"
              width={140}
              height={40}
              style={{ objectFit: "contain", height: "auto" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "var(--space-6)" }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path || (link.path !== "/" && pathname.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)",
                    fontWeight: isActive ? "var(--weight-semibold)" : "var(--weight-medium)",
                    color: isActive ? "var(--color-gold)" : "var(--color-charcoal)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--tracking-wide)",
                    transition: "color var(--duration-fast) var(--ease-out)",
                    padding: "var(--space-2) 0",
                    borderBottom: isActive ? "2px solid var(--color-gold)" : "2px solid transparent",
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link href="/quote" className="btn btn-primary btn-sm">
              Request Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="show-mobile"
            onClick={handleToggleMobileMenu}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "var(--space-2)",
              zIndex: "var(--z-fixed)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-obsidian)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isMobileMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 12h16M4 6h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "var(--color-white)",
            zIndex: "var(--z-fixed)",
            paddingTop: "calc(var(--header-height) + var(--space-6))",
            paddingLeft: "var(--container-padding)",
            paddingRight: "var(--container-padding)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-6)",
            animation: "fadeIn var(--duration-normal) var(--ease-out) both",
          }}
        >
          <nav style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path || (link.path !== "/" && pathname.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-2xl)",
                    fontWeight: "var(--weight-medium)",
                    color: isActive ? "var(--color-gold)" : "var(--color-obsidian)",
                    borderBottom: "1px solid var(--color-ivory)",
                    paddingBottom: "var(--space-3)",
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div style={{ marginTop: "auto", marginBottom: "var(--space-8)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <Link href="/quote" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-primary btn-lg" style={{ width: "100%" }}>
              Get a Quote
            </Link>
            <a
              href="https://wa.me/27627336016"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              style={{ width: "100%" }}
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </>
  );
}
