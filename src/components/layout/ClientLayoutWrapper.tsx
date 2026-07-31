"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import AiChatbot from "../ui/AiChatbot";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Welcome/splash page — no chrome
  const isWelcomePage = pathname === "/" || pathname === "/index.html";
  // Portal and admin have their own full-screen shell layout
  const isPortalOrAdmin = pathname?.startsWith("/portal") || pathname?.startsWith("/admin");

  // Fully custom layout for portal/admin — render children only
  if (isPortalOrAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Skip Link for accessibility */}
      {!isWelcomePage && (
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
      )}

      {/* Global Header */}
      {!isWelcomePage && <Header />}

      {/* Main Content Wrapper */}
      <main
        id="main-content"
        style={{
          paddingTop: isWelcomePage ? 0 : "var(--header-height)",
          minHeight: isWelcomePage ? "100vh" : "80vh",
        }}
      >
        {children}
      </main>

      {/* AI Chatbot Widget */}
      {!isWelcomePage && <AiChatbot />}

      {/* Floating WhatsApp FAB */}
      {!isWelcomePage && (
        <a
          href="https://wa.me/27627336016?text=Hello%20LE2%20Memorials%2C%20I%20would%20like%20to%20enquire%20about%20your%20monuments."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-fab"
          aria-label="Enquire via WhatsApp"
        >
          <svg fill="currentColor" viewBox="0 0 24 24" width="32" height="32">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.79-11.727c.121-.2.43-.321.833-.523.403-.201 2.383-1.176 2.748-1.309.363-.133.628-.201.896.201.268.403 1.04 1.309 1.275 1.579.235.269.47.299.873.099.403-.201 1.7-.627 3.238-1.999 1.196-1.067 2.004-2.385 2.239-2.787.236-.403.025-.62-.176-.821-.18-.18-.403-.47-.604-.705-.201-.235-.269-.403-.403-.672-.135-.269-.068-.503-.034-.705.034-.201.268-.974.369-1.21.097-.234.196-.203.268-.203h.206c.201 0 .528.074.805.378.277.301 1.057 1.033 1.157 1.233.1.201.1.378.05.503-.05.125-.378.301-.806.705-.428.403-.705.672-1.007.973.197.39.73 1.48 1.575 2.23 1.096.974 2.02 1.274 2.306 1.408.286.134.504.099.689-.101.185-.2.806-.939.991-1.26.185-.322.37-.269.622-.168.252.1.1.369.302.47 1.513.755 2.504 1.251 2.756 1.352.252.1.42.151.756.151s1.395-.067 1.831-.269c.437-.201 2.756-1.125 3.143-2.215.387-1.09.387-2.02.269-2.216z" />
          </svg>
        </a>
      )}

      {/* Global Footer */}
      {!isWelcomePage && <Footer />}
    </>
  );
}
