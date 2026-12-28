"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/SponsorsAndFooter";
import { WebsiteAlerts } from "./components/WebsiteAlerts";
import { ProductionGoogleTagManager } from "./components/ProductionGoogleTagManager";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div
      className="min-h-screen"
      style={{
        background: isHome ? "var(--background)" : "#f0ece0",
        fontFamily: "'Outfit', sans-serif",
        overflowX: "hidden",
      }}
    >
      <style>{`
        * { scrollbar-width: none; -ms-overflow-style: none; }
        *::-webkit-scrollbar { display: none; }
        ::selection { background: rgba(201,168,76,0.3); color: var(--cream); }
        html, body { overflow-anchor: none; }
      `}</style>
      <ProductionGoogleTagManager />
      <Navbar />
      <WebsiteAlerts />
      {children}
      <Footer />
    </div>
  );
}
