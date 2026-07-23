import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const provinces = [
    "Gauteng (Johannesburg, Pretoria, East Rand)",
    "KwaZulu-Natal (Durban, Pietermaritzburg)",
    "Limpopo (Polokwane, Tzaneen)",
    "Mpumalanga (Nelspruit, Witbank)",
    "North West (Rustenburg, Klerksdorp)",
    "Free State (Bloemfontein, Welkom)"
  ];

  return (
    <footer
      style={{
        backgroundColor: "var(--color-obsidian)",
        color: "var(--color-sand)",
        paddingTop: "var(--space-16)",
        paddingBottom: "var(--space-8)",
        borderTop: "3px solid var(--color-gold)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div className="container">
        {/* Footer Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "var(--space-12)",
            marginBottom: "var(--space-16)",
          }}
        >
          {/* Column 1: Brand Info */}
          <div>
            <div style={{ marginBottom: "var(--space-4)" }}>
              <Image
                src="/Logo/Logo Web Icon1.jpg"
                alt="LE2 Memorials Logo"
                width={150}
                height={45}
                style={{ objectFit: "contain", height: "auto" }}
              />
            </div>
            <p style={{ fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)", marginBottom: "var(--space-6)" }}>
              Crafting premium, dignified granite tombstones and monuments to honor and remember your loved ones for generations. Crafted with precision in South Africa.
            </p>
            <div style={{ display: "flex", gap: "var(--space-4)" }}>
              {/* WhatsApp Business Link */}
              <a
                href="https://wa.me/27627336016"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Business"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-white)",
                  transition: "all var(--duration-fast) var(--ease-out)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-whatsapp)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
                }}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.79-11.727c.121-.2.43-.321.833-.523.403-.201 2.383-1.176 2.748-1.309.363-.133.628-.201.896.201.268.403 1.04 1.309 1.275 1.579.235.269.47.299.873.099.403-.201 1.7-.627 3.238-1.999 1.196-1.067 2.004-2.385 2.239-2.787.236-.403.025-.62-.176-.821-.18-.18-.403-.47-.604-.705-.201-.235-.269-.403-.403-.672-.135-.269-.068-.503-.034-.705.034-.201.268-.974.369-1.21.097-.234.196-.203.268-.203h.206c.201 0 .528.074.805.378.277.301 1.057 1.033 1.157 1.233.1.201.1.378.05.503-.05.125-.378.301-.806.705-.428.403-.705.672-1.007.973.197.39.73 1.48 1.575 2.23 1.096.974 2.02 1.274 2.306 1.408.286.134.504.099.689-.101.185-.2.806-.939.991-1.26.185-.322.37-.269.622-.168.252.1.1.369.302.47 1.513.755 2.504 1.251 2.756 1.352.252.1.42.151.756.151s1.395-.067 1.831-.269c.437-.201 2.756-1.125 3.143-2.215.387-1.09.387-2.02.269-2.216z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ color: "var(--color-white)", fontSize: "var(--text-lg)", marginBottom: "var(--space-6)" }}>Quick Links</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", fontSize: "var(--text-sm)" }}>
              <li>
                <Link href="/catalogue" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
                  Browse Catalogue
                </Link>
              </li>
              <li>
                <Link href="/catalogue?range=budget" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
                  Budget Monument Range
                </Link>
              </li>
              <li>
                <Link href="/catalogue?range=premium" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
                  Premium Monument Range
                </Link>
              </li>
              <li>
                <Link href="/quote" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
                  Online Quote Builder
                </Link>
              </li>
              <li>
                <Link href="/portal/dashboard" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
                  Customer Portal & Order Tracking
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h4 style={{ color: "var(--color-white)", fontSize: "var(--text-lg)", marginBottom: "var(--space-6)" }}>Areas We Serve</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", fontSize: "var(--text-sm)" }}>
              {provinces.map((area) => (
                <li key={area} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info & Support */}
          <div>
            <h4 style={{ color: "var(--color-white)", fontSize: "var(--text-lg)", marginBottom: "var(--space-6)" }}>Contact Us</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", fontSize: "var(--text-sm)", lineHeight: "1.5" }}>
              <li style={{ display: "flex", gap: "var(--space-2)", alignItems: "flex-start" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  123 Monument Way,
                  <br />
                  Johannesburg, South Africa
                </span>
              </li>
              <li style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span><a href="mailto:info@le2memorials.co.za" style={{ color: "inherit", textDecoration: "none" }}>info@le2memorials.co.za</a></span>
              </li>
              <li style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span><a href="tel:0627336016" style={{ color: "inherit", textDecoration: "none" }}>062 733 6016</a></span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "var(--space-8)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", flex: "1 1 auto", display: "flex", flexDirection: "column", gap: "2px" }}>
            <div>© {new Date().getFullYear()} LE2 Memorials (Pty) Ltd. All Rights Reserved.</div>
            <div style={{ marginTop: "4px" }}>
              Website designed and developed by <a href="https://www.awaitsi.co.za" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold)", textDecoration: "none" }}>Awaitsi</a>
            </div>
            <div>
              Contact: <a href="tel:0655443979" style={{ color: "inherit", textDecoration: "none" }}>065 544 3979</a>
            </div>
          </div>

          {/* Payment Partner Logos */}
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)", textTransform: "uppercase" }}>Secured by:</span>
            <div style={{ display: "flex", gap: "var(--space-3)", opacity: 0.7 }}>
              {/* Simple stylized SVG text blocks for local SA Payment Methods to look clean and premium */}
              <span style={{ fontStyle: "italic", fontWeight: "bold", fontSize: "11px", color: "var(--color-white)", letterSpacing: "1px" }}>PayFast</span>
              <span style={{ fontWeight: "bold", fontSize: "11px", color: "var(--color-white)", border: "1px solid var(--color-white)", padding: "1px 4px", borderRadius: "2px" }}>Ozow</span>
              <span style={{ fontWeight: "bold", fontSize: "11px", color: "var(--color-white)", letterSpacing: "1px" }}>Yoco</span>
              <span style={{ fontSize: "10px", color: "var(--color-white)" }}>EFT Secure</span>
            </div>
          </div>

          {/* Legal Links */}
          <div style={{ display: "flex", gap: "var(--space-4)", fontSize: "var(--text-xs)" }}>
            <Link href="/terms" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-white)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
              Terms & Conditions
            </Link>
            <Link href="/privacy" style={{ transition: "color var(--duration-fast)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-white)"} onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
