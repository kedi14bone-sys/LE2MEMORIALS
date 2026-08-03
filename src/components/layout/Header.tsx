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
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Catalogue", path: "/catalogue" },
    { name: "Portal", path: "/portal/dashboard" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`site-header ${isScrolled ? "header-scrolled" : "header-transparent"}`}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "var(--header-height)",
          backgroundColor: isScrolled
            ? "rgba(255, 255, 255, 0.65)"
            : isMobileMenuOpen
              ? "var(--color-white)"
              : "transparent",
          backdropFilter: isScrolled ? "blur(20px) saturate(180%)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(20px) saturate(180%)" : "none",
          boxShadow: isScrolled ? "0 10px 30px rgba(0, 0, 0, 0.08)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(0, 0, 0, 0.08)"
            : "1px solid rgba(255, 255, 255, 0.1)",
          transition: "all 300ms cubic-bezier(0.16, 1, 0.3, 1)",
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
            width: "100%",
          }}
        >
          {/* Logo with circle icon */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              transform: isScrolled ? "scale(0.92)" : "scale(1)",
              transformOrigin: "left center",
              transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* <Image 
              src="/Logo/circle-icon.png"
              alt="LE2 Icon"
              width={34}
              height={34}
              priority
              style={{ objectFit: "contain", borderRadius: "50%" }}
            /> */}
            <Image
              src="/Logo/Le2 Logo.png"
              alt="LE2 Memorials Logo"
              width={100}
              height={20}
              priority
              style={{ objectFit: "contain", height: "auto" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hide-mobile"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(0.875rem, 1.5vw, 1.5rem)",
            }}
          >
            {navLinks.map((link) => {
              const isActive =
                link.path === "/"
                  ? pathname === "/"
                  : pathname === link.path || pathname.startsWith(link.path);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`desktop-nav-link ${isActive ? "active" : ""}`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Social Media Icons in Menu Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginLeft: "0.25rem",
                marginRight: "0.25rem",
                paddingLeft: "0.75rem",
                borderLeft: "1px solid rgba(0, 0, 0, 0.12)",
              }}
            >
              <a
                href="https://www.facebook.com/profile.php?id=100065134593243"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(0, 0, 0, 0.05)",
                  color: "var(--color-obsidian)",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-gold)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.05)";
                  e.currentTarget.style.color = "var(--color-obsidian)";
                }}
              >
                <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@le2memorials"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(0, 0, 0, 0.05)",
                  color: "var(--color-obsidian)",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-gold)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.05)";
                  e.currentTarget.style.color = "var(--color-obsidian)";
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.24V2h-3.1v13.09a2.75 2.75 0 1 1-2.75-2.75c.24 0 .48.03.71.09V9.28a5.84 5.84 0 0 0-.71-.04A5.85 5.85 0 1 0 15.82 15V8.93a7.9 7.9 0 0 0 4.61 1.47V7.34c-.29 0-.57-.22-.84-.65z" />
                </svg>
              </a>
            </div>

            <Link
              href="/quote"
              className="btn btn-primary btn-sm"
              style={{
                borderRadius: "var(--radius-full)",
                paddingLeft: "1.25rem",
                paddingRight: "1.25rem",
              }}
            >
              Request Quote
            </Link>
          </nav>

          {/* Mobile Menu Hamburger Button */}
          <button
            className="show-mobile"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "var(--space-2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: "calc(var(--z-fixed) + 1)",
            }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-obsidian)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: "transform 250ms ease" }}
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

      {/* Mobile Fullscreen Slide-in Drawer Navigation */}
      <div
        className="show-mobile"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: "var(--z-fixed)",
          pointerEvents: isMobileMenuOpen ? "auto" : "none",
          visibility: isMobileMenuOpen ? "visible" : "hidden",
          transition: "visibility 350ms ease",
        }}
      >
        {/* Dark Backdrop Overlay */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(4px)",
            opacity: isMobileMenuOpen ? 1 : 0,
            transition: "opacity 350ms ease",
          }}
        />

        {/* Slide-in Drawer Content */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "85vw",
            maxWidth: "380px",
            backgroundColor: "var(--color-white)",
            boxShadow: "-10px 0 40px rgba(0, 0, 0, 0.2)",
            padding: "var(--header-height) var(--container-padding) var(--space-8)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: isMobileMenuOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 350ms cubic-bezier(0.16, 1, 0.3, 1)",
            overflowY: "auto",
          }}
        >
          {/* Navigation Links */}
          <nav
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-2)",
              marginTop: "var(--space-6)",
            }}
          >
            {navLinks.map((link) => {
              const isActive =
                link.path === "/"
                  ? pathname === "/"
                  : pathname === link.path || pathname.startsWith(link.path);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-xl)",
                    fontWeight: isActive ? "var(--weight-semibold)" : "var(--weight-medium)",
                    color: isActive ? "var(--color-gold)" : "var(--color-obsidian)",
                    padding: "var(--space-3) 0",
                    borderBottom: "1px solid var(--color-ivory)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    textDecoration: "none",
                    minHeight: "48px",
                  }}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: "var(--color-gold)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs in Mobile Drawer */}
          <div
            style={{
              marginTop: "var(--space-8)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-3)",
            }}
          >
            <Link
              href="/quote"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn btn-primary btn-lg"
              style={{ width: "100%", justifyContent: "center", borderRadius: "var(--radius-md)" }}
            >
              Request Quote
            </Link>
            <a
              href="https://wa.me/27627336016"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              style={{ width: "100%", justifyContent: "center", borderRadius: "var(--radius-md)" }}
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
