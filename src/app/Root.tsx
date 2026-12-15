import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/SponsorsAndFooter";
import { SiteHead } from "./components/SiteHead";
import { WebsiteAlerts } from "./components/WebsiteAlerts";
import { ProductionGoogleTagManager } from "./components/ProductionGoogleTagManager";

export function Root() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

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
      <SiteHead />
      <Navbar />
      <WebsiteAlerts />
      <Outlet />
      <Footer />
    </div>
  );
}
