"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PortalProvider, usePortal } from "@/context/PortalContext";

// ── Nav Items Config ─────────────────────────────────────────
const NAV_ITEMS = [
  { href: "/portal/dashboard",    label: "Dashboard",         icon: HomeIcon },
  { href: "/portal/journey",      label: "My Journey",        icon: TimelineIcon },
  { href: "/portal/production",   label: "Production",        icon: CameraIcon },
  { href: "/portal/designer",     label: "Designer",          icon: DesignIcon },
  { href: "/portal/quotes",       label: "Quotes",            icon: QuoteIcon },
  { href: "/portal/payments",     label: "Payments",          icon: PayIcon },
  { href: "/portal/documents",    label: "Documents",         icon: DocIcon },
  { href: "/portal/messages",     label: "Messages",          icon: ChatIcon, isMessage: true },
  { href: "/portal/appointments", label: "Appointments",      icon: CalIcon },
  { href: "/portal/memorial",     label: "Digital Memorial",  icon: HeartIcon },
  { href: "/portal/warranty",     label: "Warranty",          icon: ShieldIcon },
  { href: "/portal/settings",     label: "Settings",          icon: SettingsIcon },
];

// ── SVG Icons ────────────────────────────────────────────────
function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}
function TimelineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
    </svg>
  );
}
function CameraIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" />
    </svg>
  );
}
function DesignIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}
function QuoteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
function PayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}
function DocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function CalIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ── Inner Shell ──────────────────────────────────────────────
function PortalLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const {
    customer,
    notifications,
    unreadMessageCount,
    unreadNotificationCount,
    markNotificationsRead,
  } = usePortal();

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#0F1117", fontFamily: "var(--font-body)" }}>
      <style>{`
        .portal-sidebar {
          width: 260px;
          background: #12151E;
          border-right: 1px solid rgba(255,255,255,0.06);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          z-index: 200;
          overflow-y: auto;
          scrollbar-width: none;
          transition: transform 300ms cubic-bezier(0.16,1,0.3,1);
        }
        .portal-sidebar::-webkit-scrollbar { display: none; }
        .portal-main {
          margin-left: 260px;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          background: #F7F6F3;
        }
        .portal-topbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(247,246,243,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,0,0,0.07);
          padding: 14px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .portal-content {
          flex: 1;
          padding: 28px;
        }
        .portal-nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          border-radius: 10px;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 180ms ease;
          position: relative;
          cursor: pointer;
          margin: 2px 10px;
        }
        .portal-nav-link:hover {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.9);
        }
        .portal-nav-link.active {
          background: rgba(244,160,26,0.14);
          color: #f4a01a;
          font-weight: 600;
        }
        .portal-nav-link.active::before {
          content: '';
          position: absolute;
          left: -10px;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 70%;
          background: #f4a01a;
          border-radius: 0 3px 3px 0;
        }
        .portal-sidebar-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 190;
        }
        .portal-mobile-tabs {
          display: none;
        }
        @media (max-width: 1023px) {
          .portal-sidebar {
            transform: translateX(-100%);
          }
          .portal-sidebar.open {
            transform: translateX(0);
            box-shadow: 8px 0 40px rgba(0,0,0,0.4);
          }
          .portal-sidebar-overlay.visible {
            display: block;
          }
          .portal-main {
            margin-left: 0;
          }
          .portal-content {
            padding: 16px;
            padding-bottom: 80px;
          }
          .portal-mobile-tabs {
            display: flex;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: #12151E;
            border-top: 1px solid rgba(255,255,255,0.08);
            z-index: 200;
            padding: 6px 0 8px;
          }
          .portal-mobile-tab {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 3px;
            color: rgba(255,255,255,0.4);
            font-size: 10px;
            font-weight: 500;
            cursor: pointer;
            text-decoration: none;
            padding: 4px 2px;
            transition: color 150ms;
          }
          .portal-mobile-tab.active { color: #f4a01a; }
        }
        @media (max-width: 600px) {
          .portal-topbar { padding: 12px 16px; }
        }
      `}</style>

      {/* Mobile overlay backdrop */}
      <div
        className={`portal-sidebar-overlay ${sidebarOpen ? "visible" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ── Sidebar ── */}
      <nav className={`portal-sidebar ${sidebarOpen ? "open" : ""}`} aria-label="Portal navigation">
        {/* Logo / Brand */}
        <div style={{ padding: "22px 20px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <Link href="/home" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, #f4a01a, #cc7d00)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "16px", fontWeight: 700, color: "white",
            }}>
              LE
            </div>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: "14px", lineHeight: 1.2 }}>LE2 Memorials</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>Customer Portal</div>
            </div>
          </Link>
        </div>

        {/* Customer mini-profile */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "38px", height: "38px", borderRadius: "50%",
              background: "linear-gradient(135deg, #f4a01a, #cc7d00)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "14px", fontWeight: 700, color: "white", flexShrink: 0,
            }}>
              {customer.avatarInitials || "SN"}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ color: "white", fontSize: "13px", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {customer.name}
              </div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {customer.email}
              </div>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <div style={{ flex: 1, paddingTop: "10px", paddingBottom: "16px" }}>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            const badgeCount = item.isMessage ? unreadMessageCount : 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`portal-nav-link ${isActive ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon />
                <span style={{ flex: 1 }}>{item.label}</span>
                {badgeCount > 0 && (
                  <span style={{
                    backgroundColor: "#f4a01a", color: "white",
                    borderRadius: "999px", padding: "1px 7px",
                    fontSize: "11px", fontWeight: 700,
                  }}>
                    {badgeCount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Back to site */}
        <div style={{ padding: "14px 10px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Link href="/home" style={{
            display: "flex", alignItems: "center", gap: "10px",
            padding: "9px 16px", borderRadius: "10px",
            color: "rgba(255,255,255,0.35)", textDecoration: "none",
            fontSize: "12px", fontWeight: 500, transition: "color 150ms",
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Website
          </Link>
        </div>
      </nav>

      {/* ── Main content area ── */}
      <div className="portal-main">
        {/* Top bar */}
        <header className="portal-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {/* Hamburger for mobile */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation"
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "var(--color-obsidian)", display: "none",
                padding: "4px",
              }}
              className="portal-hamburger"
            >
              {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
            <div>
              <h1 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-obsidian)", lineHeight: 1.2 }}>
                {NAV_ITEMS.find((n) => n.href === pathname)?.label ?? "Portal"}
              </h1>
              <p style={{ fontSize: "12px", color: "var(--color-stone)", marginTop: "1px" }}>
                {new Date().toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", position: "relative" }}>
            {/* Notifications bell */}
            <button
              style={{
                position: "relative", background: "none", border: "none",
                cursor: "pointer", color: "var(--color-obsidian)", padding: "6px",
                borderRadius: "8px", transition: "background 150ms",
              }}
              onClick={() => {
                setNotifDropdownOpen(!notifDropdownOpen);
                markNotificationsRead();
              }}
              aria-label="Notifications"
            >
              <BellIcon />
              {unreadNotificationCount > 0 && (
                <span style={{
                  position: "absolute", top: "4px", right: "4px",
                  width: "9px", height: "9px", borderRadius: "50%",
                  backgroundColor: "#f4a01a", border: "2px solid #F7F6F3",
                }} />
              )}
            </button>

            {/* Notifications Dropdown */}
            {notifDropdownOpen && (
              <div style={{
                position: "absolute",
                top: "48px",
                right: 0,
                width: "320px",
                backgroundColor: "white",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-xl)",
                border: "1px solid rgba(0,0,0,0.08)",
                zIndex: 300,
                overflow: "hidden",
                animation: "fadeIn 150ms ease",
              }}>
                <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--color-ivory)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, fontSize: "var(--text-xs)", color: "var(--color-obsidian)" }}>Notifications</span>
                  <span style={{ fontSize: "10px", color: "var(--color-stone)" }}>Real-Time Updates</span>
                </div>
                <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: "16px", fontSize: "var(--text-xs)", color: "var(--color-stone)", textAlign: "center" }}>No notifications</div>
                  ) : (
                    notifications.map((n) => (
                      <Link
                        key={n.id}
                        href={n.link || "/portal/dashboard"}
                        onClick={() => setNotifDropdownOpen(false)}
                        style={{
                          display: "block",
                          padding: "10px 16px",
                          borderBottom: "1px solid var(--color-ivory)",
                          textDecoration: "none",
                          backgroundColor: n.read ? "white" : "var(--color-gold-pale)",
                        }}
                      >
                        <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-obsidian)" }}>{n.title}</div>
                        <div style={{ fontSize: "11px", color: "var(--color-stone)", marginTop: "2px", lineHeight: 1.4 }}>{n.message}</div>
                        <div style={{ fontSize: "9px", color: "var(--color-stone)", opacity: 0.7, marginTop: "4px" }}>
                          {new Date(n.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Avatar */}
            <Link href="/portal/settings" style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "linear-gradient(135deg, #f4a01a, #cc7d00)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "13px", fontWeight: 700, color: "white",
              textDecoration: "none", flexShrink: 0,
            }}>
              {customer.avatarInitials || "SN"}
            </Link>
          </div>
        </header>

        {/* Page content */}
        <div className="portal-content">
          {children}
        </div>
      </div>

      {/* ── Mobile bottom tabs (5 primary) ── */}
      <nav className="portal-mobile-tabs" aria-label="Mobile navigation">
        {[
          { href: "/portal/dashboard", label: "Home",    Icon: HomeIcon },
          { href: "/portal/journey",   label: "Journey", Icon: TimelineIcon },
          { href: "/portal/payments",  label: "Pay",     Icon: PayIcon },
          { href: "/portal/messages",  label: "Chat",    Icon: ChatIcon },
          { href: "/portal/settings",  label: "Profile", Icon: SettingsIcon },
        ].map(({ href, label, Icon }) => (
          <Link key={href} href={href} className={`portal-mobile-tab ${pathname === href ? "active" : ""}`}>
            <Icon />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {/* Show hamburger on mobile */}
      <style>{`
        @media (max-width: 1023px) {
          .portal-hamburger { display: flex !important; }
        }
      `}</style>
    </div>
  );
}

// ── Root Wrapper with Auth Guard & Provider ──────────────────
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function PortalAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  const isPublicPortalPage = pathname === "/portal/login" || pathname === "/portal/register";

  useEffect(() => {
    if (!isLoading && !isPublicPortalPage) {
      if (!isAuthenticated || user?.role !== "customer") {
        router.push(`/portal/login?redirectTo=${encodeURIComponent(pathname)}`);
      }
    }
  }, [isLoading, isAuthenticated, user, isPublicPortalPage, pathname, router]);

  if (isPublicPortalPage) {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#FAF8F5", display: "flex", alignItems: "center", justifyContent: "center", color: "#1A2530" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: "40px", height: "40px", border: "3px solid #D4AF37", borderTopColor: "transparent", borderRadius: "50%", margin: "0 auto 1rem auto", animation: "spin 0.8s linear infinite" }} />
          <p style={{ fontFamily: "serif", fontSize: "1.1rem" }}>Loading Customer Portal...</p>
        </div>
        <style jsx>{`
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "customer") {
    return null;
  }

  return (
    <PortalProvider>
      <PortalLayoutInner>{children}</PortalLayoutInner>
    </PortalProvider>
  );
}

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <PortalAuthGuard>{children}</PortalAuthGuard>;
}

