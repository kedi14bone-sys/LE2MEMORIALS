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
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    { name: "Catalogue", path: "/catalogue" },
    { name: "FAQ", path: "/faq" },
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
            href="/home"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              transform: isScrolled ? "scale(0.92)" : "scale(1)",
              transformOrigin: "left center",
              transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <Image
              src="/Logo/circle-icon.png"
              alt="LE2 Icon"
              width={34}
              height={34}
              priority
              style={{ objectFit: "contain", borderRadius: "50%" }}
            />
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
                pathname === link.path ||
                (link.path !== "/" && pathname.startsWith(link.path));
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
                href="https://facebook.com"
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
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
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
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://wa.me/27627336016"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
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
                  e.currentTarget.style.backgroundColor = "var(--color-whatsapp)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.05)";
                  e.currentTarget.style.color = "var(--color-obsidian)";
                }}
              >
                <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.79-11.727c.121-.2.43-.321.833-.523.403-.201 2.383-1.176 2.748-1.309.363-.133.628-.201.896.201.268.403 1.04 1.309 1.275 1.579.235.269.47.299.873.099.403-.201 1.7-.627 3.238-1.999 1.196-1.067 2.004-2.385 2.239-2.787.236-.403.025-.62-.176-.821-.18-.18-.403-.47-.604-.705-.201-.235-.269-.403-.403-.672-.135-.269-.068-.503-.034-.705.034-.201.268-.974.369-1.21.097-.234.196-.203.268-.203h.206c.201 0 .528.074.805.378.277.301 1.057 1.033 1.157 1.233.1.201.1.378.05.503-.05.125-.378.301-.806.705-.428.403-.705.672-1.007.973.197.39.73 1.48 1.575 2.23 1.096.974 2.02 1.274 2.306 1.408.286.134.504.099.689-.101.185-.2.806-.939.991-1.26.185-.322.37-.269.622-.168.252.1.1.369.302.47 1.513.755 2.504 1.251 2.756 1.352.252.1.42.151.756.151s1.395-.067 1.831-.269c.437-.201 2.756-1.125 3.143-2.215.387-1.09.387-2.02.269-2.216z" />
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
                pathname === link.path ||
                (link.path !== "/" && pathname.startsWith(link.path));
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
